import {
  Matrix4,
  OrthographicCamera,
  PerspectiveCamera,
  Frustum,
  Vector3,
  WebGPUCoordinateSystem
} from 'three'
import { geometryLayout, geometry, materials, radianceData, begin, quad, bind } from './gpu.js'
import common from './shaders/common.wgsl?raw'
import lightingLibrary from './shaders/lighting.wgsl?raw'
import postCode from './shaders/post.wgsl?raw'
import dustCode from './shaders/dust.wgsl?raw'

const hdr = 'rgba16float',
  rgba = 'rgba8unorm',
  depth = 'depth32float'
const jitter = [
  [0, -0.1667],
  [-0.25, 0.1667],
  [0.25, -0.3889],
  [-0.375, -0.0556],
  [0.125, 0.2778],
  [-0.125, -0.2778],
  [0.375, 0.0556],
  [-0.4375, 0.3889]
]
const reflect = new Matrix4().makeScale(1, -1, 1)

export async function createEngine(canvas, cells, options, onError, config) {
  const { sun, center, extent, geometryCode, surface, lightCode, mirrorX, motion } = config
  const light = new Vector3(...sun).normalize()
  const skyCamera = new OrthographicCamera(-extent[0], extent[0], extent[1], -extent[1], 1, 145)
  skyCamera.coordinateSystem = WebGPUCoordinateSystem
  skyCamera.position
    .copy(light)
    .multiplyScalar(73)
    .add(new Vector3(...center))
  skyCamera.lookAt(...center)
  skyCamera.updateMatrixWorld()
  skyCamera.updateProjectionMatrix()
  const sunMatrix = new Matrix4().multiplyMatrices(skyCamera.projectionMatrix, skyCamera.matrixWorldInverse)

  if (!navigator.gpu) throw Error('WebGPU requires HTTPS or localhost and a compatible browser.')
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' })
  if (!adapter)
    throw Error('No WebGPU graphics adapter is available. Enable hardware acceleration and reload.')
  const device = await adapter.requestDevice()
  device.addEventListener('uncapturederror', (e) => onError(e.error))
  device.lost.then((info) => onError(Error('Graphics device lost. ' + info.message)))
  const ctx = canvas.getContext('webgpu')
  let extended = options.has('hdr') && matchMedia('(dynamic-range: high)').matches
  const configure = () =>
    ctx.configure({
      device,
      format: extended ? hdr : navigator.gpu.getPreferredCanvasFormat(),
      alphaMode: 'opaque',
      toneMapping: { mode: extended ? 'extended' : 'standard' }
    })
  try {
    configure()
  } catch {
    extended = false
    configure()
  }
  const format = extended ? hdr : navigator.gpu.getPreferredCanvasFormat()
  const draw = geometry(device, cells)
  const sampler = device.createSampler({ minFilter: 'linear', magFilter: 'linear', mipmapFilter: 'linear' })
  const repeat = device.createSampler({
    addressModeU: 'repeat',
    addressModeV: 'repeat',
    minFilter: 'linear',
    magFilter: 'linear',
    mipmapFilter: 'linear',
    maxAnisotropy: 4
  })
  const compare = device.createSampler({ compare: 'less-equal', magFilter: 'linear', minFilter: 'linear' })
  const group = (pipeline, entries) => bind(device, pipeline, entries)
  const code = (label, body, prefix = common) =>
    device.createShaderModule({ label, code: prefix + '\n' + body })
  const geom = code('geometry', geometryCode),
    mat = code('weathering', surface, '')
  const lighting = code('radiance', lightingLibrary + '\n' + lightCode),
    post = code('film', postCode),
    dust = code('dust', dustCode)
  for (const module of [geom, mat, lighting, post, dust]) {
    const info = await module.getCompilationInfo()
    const errors = info.messages.filter((m) => m.type === 'error')
    if (errors.length)
      throw Error(module.label + ' ' + errors.map((e) => 'line ' + e.lineNum + ' ' + e.message).join('\n'))
  }
  function pipeline(
    module,
    entry,
    targets = [hdr],
    vs = 'fullscreen',
    withDepth = false,
    vertexModule = module,
    buffers = []
  ) {
    return device.createRenderPipelineAsync({
      label: entry,
      layout: 'auto',
      vertex: { module: vertexModule, entryPoint: vs, buffers },
      fragment: {
        module,
        entryPoint: entry,
        targets: targets.map((t) => (typeof t === 'string' ? { format: t } : t))
      },
      depthStencil: withDepth
        ? { format: depth, depthWriteEnabled: vs !== 'pollen', depthCompare: 'less' }
        : undefined
    })
  }
  const blend = { srcFactor: 'one', dstFactor: 'one', operation: 'add' }
  const [shadow, opaque, shafts, shade, motes, temporal, bloom, down8, down16, meter, film] =
    await Promise.all([
      pipeline(geom, 'shadow', [], 'caster', true, geom, geometryLayout),
      pipeline(mat, 'main', [rgba, rgba], 'vertex', true, geom, geometryLayout),
      pipeline(lighting, 'shafts'),
      pipeline(lighting, 'shade'),
      pipeline(dust, 'dust', [{ format: hdr, blend: { color: blend, alpha: blend } }], 'pollen', true),
      pipeline(post, 'temporal'),
      pipeline(post, 'bloom'),
      pipeline(post, 'mip', [rgba]),
      pipeline(post, 'mip'),
      pipeline(post, 'meter'),
      pipeline(post, 'printFilm', [format])
    ])
  const [images, bake] = await Promise.all([
    materials(device, config.materials, (enc, source, target) =>
      quad(enc, target, down8, group(down8, { 1: sampler, 2: source }))
    ),
    radianceData(device, config)
  ])
  const shadowSize = options.has('ultra') ? 8192 : 4096
  function texture(w, h, format, levels = 1) {
    return device.createTexture({
      size: [w, h],
      format,
      mipLevelCount: levels,
      usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
    })
  }
  const sunMap = texture(shadowSize, shadowSize, depth).createView()
  const transforms = motion
    ? {
        buffer: device.createBuffer({
          size: motion.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
    : null
  const movers = motion ? { 6: transforms } : {}
  const dynamicDepth = motion ? texture(2048, 2048, depth).createView() : null
  const reflectWall = new Matrix4().makeScale(-1, 1, 1).setPosition(2 * (mirrorX || 0), 0, 0)
  const extra = (wall) => ({
    ...(mirrorX != null ? { 13: wall } : {}),
    ...(motion ? { 14: transforms, 15: dynamicDepth } : {})
  })
  // Render the gym wall before the water. Neither reflection samples itself.
  const layers = mirrorX != null ? [0, 1, 2] : [0, 1]
  const order = layers.slice().reverse()
  const views = layers.map(() => {
    const uniform = {
      buffer: device.createBuffer({ size: 320, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
    }
    return {
      uniform,
      frustum: new Frustum(),
      vp: new Matrix4(),
      eye: new Vector3(),
      surface: group(opaque, {
        0: uniform,
        1: repeat,
        2: images[0],
        3: images[1],
        4: images[2],
        5: images[3],
        ...movers
      })
    }
  })
  const uniform = views[0].uniform
  const probeSize = 384
  const probes = device.createTexture({
    label: 'Local specular probes',
    size: [probeSize, probeSize, 12],
    format: hdr,
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.RENDER_ATTACHMENT
  })
  const panorama = probes.createView({ dimension: '2d-array' })
  function captureProbes(enc) {
    const blank = texture(1, 1, hdr)
    const dummy = blank.createView()
    const dt = texture(probeSize, probeSize, depth).createView()
    const albedo = texture(probeSize, probeSize, rgba).createView()
    const normal = texture(probeSize, probeSize, rgba).createView()
    const cam = new PerspectiveCamera(90, 1, 0.055, 145)
    cam.coordinateSystem = WebGPUCoordinateSystem
    cam.updateProjectionMatrix()
    const directions = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ]
    for (let i = 0; i < 12; i++) {
      const dir = new Vector3(...directions[i % 6])
      cam.position.set(...config.probes[i < 6 ? 0 : 1])
      cam.up.set(0, dir.y === 0 ? 1 : 0, dir.y)
      cam.lookAt(cam.position.clone().add(dir))
      cam.updateMatrixWorld()
      const vp = new Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
      const data = new Float32Array([
        ...vp.elements,
        ...vp.clone().invert().elements,
        ...vp.elements,
        ...sunMatrix.elements,
        ...cam.position.toArray(),
        0,
        ...light.toArray(),
        0,
        probeSize,
        probeSize,
        0.055,
        145,
        2,
        0,
        0,
        0
      ])
      const u = {
        buffer: device.createBuffer({ size: 320, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
      }
      device.queue.writeBuffer(u.buffer, 0, data)
      const pass = begin(enc, [albedo, normal], dt)
      pass.setPipeline(opaque)
      pass.setBindGroup(
        0,
        group(opaque, { 0: u, 1: repeat, 2: images[0], 3: images[1], 4: images[2], 5: images[3], ...movers })
      )
      draw(pass, new Frustum().setFromProjectionMatrix(vp, WebGPUCoordinateSystem), cam.position)
      pass.end()
      const face = probes.createView({ dimension: '2d', baseArrayLayer: i, arrayLayerCount: 1 })
      quad(
        enc,
        face,
        shade,
        group(shade, {
          0: u,
          1: sampler,
          2: dt,
          3: sunMap,
          4: compare,
          5: bake[0],
          6: bake[1],
          7: bake[2],
          8: albedo,
          9: normal,
          10: dummy,
          11: dummy,
          12: blank.createView({ dimension: '2d-array' }),
          ...extra(dummy)
        })
      )
    }
  }
  const shadowGroup = group(shadow, { 0: uniform, ...(motion ? movers : { 1: repeat, 2: images[0] }) })
  const dustGroup = group(motes, { 0: uniform, 1: sunMap, 2: compare })
  const camera = new PerspectiveCamera(57, 1, 0.046, 173)
  camera.coordinateSystem = WebGPUCoordinateSystem
  const last = new Matrix4()
  let frame = 0,
    shadowReady = false,
    resources = [],
    targets
  function resize(w, h) {
    for (const tex of resources) tex.destroy()
    resources = []
    frame = 0
    canvas.width = w
    canvas.height = h
    function make(w, h, format = hdr, levels = 1) {
      const tex = texture(w, h, format, levels)
      resources.push(tex)
      return tex
    }
    const view = (w, h, fmt) => make(w, h, fmt).createView()
    const haze = view(Math.ceil(w / 3), Math.ceil(h / 3))
    const black = view(1, 1)
    for (const i of order) {
      const r = views[i]
      const scale = i === 2 ? 0.58 : i ? (options.has('ultra') ? 0.6 : config.reflectionScale || 0.4) : 1
      r.w = Math.ceil(w * scale)
      r.h = Math.ceil(h * scale)
      r.color = view(r.w, r.h, rgba)
      r.normal = view(r.w, r.h, rgba)
      r.depth = view(r.w, r.h, depth)
      r.result = view(r.w, r.h)
      const input = { 0: r.uniform, 1: sampler, 2: r.depth, 3: sunMap, 4: compare, 5: bake[0] }
      if (!i) r.shafts = group(shafts, input)
      r.lighting = group(shade, {
        ...input,
        6: bake[1],
        7: bake[2],
        8: r.color,
        9: r.normal,
        10: i ? black : views[1].result,
        11: haze,
        12: panorama,
        ...extra(i === 2 ? black : views[2]?.result)
      })
    }
    const history = [view(w, h), view(w, h)]
    const gains = [view(1, 1), view(1, 1)]
    const levels = 1 + Math.floor(Math.log2(Math.max(w >> 2, h >> 2)))
    const glow = make(w >> 2, h >> 2, hdr, levels)
    const fullGlow = glow.createView()
    const mip = Array.from({ length: levels }, (_, k) =>
      glow.createView({ baseMipLevel: k, mipLevelCount: 1 })
    )
    const down = mip.slice(1).map((_, i) => group(down16, { 1: sampler, 2: mip[i] }))
    const passes = [0, 1].map((i) => ({
      history: history[i],
      gain: gains[i],
      accumulation: group(temporal, { 0: uniform, 1: sampler, 2: views[0].result, 3: history[1 - i] }),
      bright: group(bloom, { 0: uniform, 1: sampler, 2: history[i] }),
      adapt: group(meter, { 0: uniform, 1: sampler, 4: fullGlow, 5: gains[1 - i] }),
      output: group(film, { 0: uniform, 1: sampler, 2: history[i], 4: fullGlow, 5: gains[i] })
    }))
    targets = { passes, haze, mip, down }
  }
  function render(pose, time, dt, cut = false) {
    if (cut) frame = 0
    const { width: w, height: h } = canvas
    camera.fov = pose.fov || 57
    camera.aspect = w / h
    camera.position.copy(pose.position)
    camera.rotation.set(pose.pitch, pose.yaw, pose.roll || 0, 'YXZ')
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    const shift = jitter[frame % jitter.length]
    camera.projectionMatrix.elements[8] += (shift[0] * 2) / w
    camera.projectionMatrix.elements[9] += (shift[1] * 2) / h
    const enc = device.createCommandEncoder()
    for (const [i, r] of views.entries()) {
      r.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      r.eye.copy(camera.position)
      if (i === 2) {
        r.vp.multiply(reflectWall)
        r.eye.x = 2 * mirrorX - r.eye.x
      } else if (i) {
        r.vp.multiply(reflect)
        r.eye.y *= -1
      }
      r.frustum.setFromProjectionMatrix(r.vp, WebGPUCoordinateSystem)
      const data = new Float32Array([
        ...r.vp.elements,
        ...r.vp.clone().invert().elements,
        ...last.elements,
        ...sunMatrix.elements,
        ...r.eye.toArray(),
        time,
        ...light.toArray(),
        frame % 64,
        r.w,
        r.h,
        camera.near,
        camera.far,
        i === 2 ? 3 : i,
        frame ? 1 : 0,
        dt,
        extended ? 1 : 0
      ])
      device.queue.writeBuffer(r.uniform.buffer, 0, data)
    }
    if (motion) {
      device.queue.writeBuffer(transforms.buffer, 0, motion)
      const p = begin(enc, [], dynamicDepth)
      p.setPipeline(shadow)
      p.setBindGroup(0, shadowGroup)
      draw(p, null, null, 'moving')
      p.end()
    }
    if (!shadowReady) {
      const p = begin(enc, [], sunMap)
      p.setPipeline(shadow)
      p.setBindGroup(0, shadowGroup)
      draw(p, null, null, 'static')
      p.end()
      captureProbes(enc)
      shadowReady = true
    }
    let triangles = 0
    for (const i of order) {
      const r = views[i]
      const p = begin(enc, [r.color, r.normal], r.depth)
      p.setPipeline(opaque)
      p.setBindGroup(0, r.surface)
      triangles = draw(p, r.frustum, r.eye)
      p.end()
      if (!i) quad(enc, targets.haze, shafts, r.shafts)
      quad(enc, r.result, shade, r.lighting)
    }
    if (config.particles) {
      const particles = begin(enc, [views[0].result], views[0].depth, true)
      particles.setPipeline(motes)
      particles.setBindGroup(0, dustGroup)
      particles.draw(3, 8300)
      particles.end()
    }
    const { passes, mip, down } = targets
    const chain = passes[frame % 2]
    quad(enc, chain.history, temporal, chain.accumulation)
    quad(enc, mip[0], bloom, chain.bright)
    for (let i = 0; i < down.length; i++) quad(enc, mip[i + 1], down16, down[i])
    quad(enc, chain.gain, meter, chain.adapt)
    quad(enc, ctx.getCurrentTexture().createView(), film, chain.output)
    device.queue.submit([enc.finish()])
    last.copy(views[0].vp)
    frame++
    return triangles
  }
  return {
    render,
    resize,
    ready: () => device.queue.onSubmittedWorkDone(),
    extended,
    gpu: [adapter.info.vendor, adapter.info.architecture, adapter.info.description].filter(Boolean).join(' ')
  }
}
