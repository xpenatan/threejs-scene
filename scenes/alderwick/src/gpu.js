import { Box3, DataUtils, Sphere, Vector3 } from 'three'
import { bake } from './layout.js'
import { decals } from './decals.js'
import { STRIDE } from './mesh.js'

export const geometryLayout = [
  {
    arrayStride: STRIDE * 4,
    attributes: [
      { shaderLocation: 0, offset: 0, format: 'float32x3' },
      { shaderLocation: 1, offset: 12, format: 'float32x3' },
      { shaderLocation: 2, offset: 24, format: 'float32x2' },
      { shaderLocation: 3, offset: 32, format: 'float32x4' }
    ]
  }
]
export function geometry(device, cells) {
  // A single pair of buffers with per-cell ranges for camera/frustum culling.
  function stream(field, usage) {
    const size = cells.reduce((n, c) => n + c[field].byteLength, 0)
    return device.createBuffer({ label: field, size, usage, mappedAtCreation: true })
  }
  const vb = stream('vertices', GPUBufferUsage.VERTEX)
  const ib = stream('indices', GPUBufferUsage.INDEX)
  const vertices = new Float32Array(vb.getMappedRange()),
    indices = new Uint32Array(ib.getMappedRange())
  let i = 0,
    j = 0
  const ranges = cells.map((c) => {
    vertices.set(c.vertices, i)
    indices.set(c.indices, j)
    const { min, max } = c.bounds
    const box = new Box3(new Vector3().copy(min), new Vector3().copy(max)).expandByScalar(0.08)
    const rec = {
      box,
      sphere: box.getBoundingSphere(new Sphere()),
      base: i / STRIDE,
      start: j,
      count: c.indices.length,
      kind: c.kind
    }
    i += c.vertices.length
    j += c.indices.length
    return rec
  })
  vb.unmap()
  ib.unmap()
  return (pass, frustum, eye) => {
    pass.setVertexBuffer(0, vb)
    pass.setIndexBuffer(ib, 'uint32')
    let triangles = 0
    for (const r of ranges) {
      if (frustum && !frustum.intersectsBox(r.box)) continue
      if (eye && r.kind === 'detail' && r.sphere.distanceToPoint(eye) > 46) continue
      pass.drawIndexed(r.count, 1, r.start, r.base)
      triangles += r.count / 3
    }
    return triangles
  }
}

export async function radianceData(device) {
  const req = await fetch('./media/indirect.bin')
  if (!req.ok) throw Error('Could not load the station lighting')
  const raw = new Float32Array(await req.arrayBuffer())
  const data = Uint16Array.from(raw, DataUtils.toHalfFloat)
  function create(size, dimension = '2d') {
    return device.createTexture({
      size,
      dimension,
      format: 'rgba16float',
      usage: GPUTextureUsage.COPY_DST | GPUTextureUsage.TEXTURE_BINDING
    })
  }
  const atlas = create([256, 256])
  let offset = 0
  const where = [
    [0, 0],
    [96, 0],
    [96, 20],
    [96, 40]
  ]
  for (const [i, { w, h }] of bake.maps.entries()) {
    device.queue.writeTexture(
      { texture: atlas, origin: where[i] },
      data,
      { offset: offset * 2, bytesPerRow: w * 8 },
      [w, h]
    )
    offset += w * h * 4
  }
  const [x, y, z] = bake.volume.dims
  if (offset + x * y * z * 8 !== raw.length) throw Error('The light bake has the wrong layout')
  const probes = [0, 4].map((k) => {
    const field = new Uint16Array(x * y * z * 4)
    for (let i = 0; i < field.length; i += 4)
      field.set(data.subarray(offset + i * 2 + k, offset + i * 2 + k + 4), i)
    const volume = create([x, y, z], '3d')
    device.queue.writeTexture({ texture: volume }, field, { bytesPerRow: x * 8, rowsPerImage: y }, [x, y, z])
    return volume.createView()
  })
  return [...probes, atlas.createView()]
}

export async function materials(device, downsample) {
  const load = async (name) => {
    const response = await fetch('./media/maps/' + name)
    if (!response.ok) throw Error('Missing surface scan ' + name)
    return createImageBitmap(await response.blob(), {
      colorSpaceConversion: 'none',
      premultiplyAlpha: 'none'
    })
  }
  const layers = (n, prefix = '') => Array.from({ length: n }, (_, i) => load(prefix + i + '.webp'))
  const maps = await Promise.all([...layers(10), ...layers(6, 'n'), load('noise.png')])
  const encoder = device.createCommandEncoder()
  function pack(images) {
    const { width, height } = images[0]
    const mipLevelCount = Math.floor(Math.log2(width)) + 1
    const texture = device.createTexture({
      size: [width, height, images.length],
      format: 'rgba8unorm',
      mipLevelCount,
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
    })
    images.forEach((source, z) => {
      device.queue.copyExternalImageToTexture({ source }, { texture, origin: [0, 0, z] }, [width, height])
      source.close?.()
      const layer = (level) =>
        texture.createView({
          baseMipLevel: level,
          mipLevelCount: 1,
          dimension: '2d',
          baseArrayLayer: z,
          arrayLayerCount: 1
        })
      for (let k = 1; k < mipLevelCount; k++) downsample(encoder, layer(k - 1), layer(k))
    })
    return texture.createView()
  }
  const result = [pack(maps.slice(0, 10)), pack(maps.slice(10, 16)), pack([decals()]), pack(maps.slice(16))]
  device.queue.submit([encoder.finish()])
  return result
}

export function bind(device, pipeline, entries) {
  return device.createBindGroup({
    layout: pipeline.getBindGroupLayout(0),
    entries: Object.entries(entries).map(([binding, resource]) => ({ binding: Number(binding), resource }))
  })
}
export function begin(encoder, views, depth, load = false) {
  return encoder.beginRenderPass({
    colorAttachments: views.map((view) => ({ view, loadOp: load ? 'load' : 'clear', storeOp: 'store' })),
    depthStencilAttachment: depth
      ? { view: depth, depthLoadOp: load ? 'load' : 'clear', depthClearValue: 1, depthStoreOp: 'store' }
      : undefined
  })
}
export function quad(encoder, view, pipeline, group) {
  const pass = begin(encoder, [view])
  pass.setPipeline(pipeline)
  pass.setBindGroup(0, group)
  pass.draw(3)
  pass.end()
}
