// Produce square GPU array layers from the source scans.
// Height gradients wrap at the border to avoid a light seam in the normal map.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { artDir, mediaDir } from '../../../tools/paths.js'
import { prepare, record } from '../../../tools/assets.js'
import { random } from '../src/mesh.js'

const size = 1024
await prepare('alderwick', 'art')
const dir = join(mediaDir('alderwick'), 'maps')
mkdirSync(dir, { recursive: true })
const maps = []
function output(name) {
  maps.push('media/maps/' + name)
  return join(dir, name)
}
const sources = [
  'stone',
  'metal',
  'brick',
  'brick',
  'brick',
  'brick',
  'birch',
  'leaf',
  'leaf',
  'leaf',
  'bark'
]
for (const [i, name] of sources.entries()) {
  const src = sharp(join(artDir('alderwick'), name + '.png'))
  const { width, height } = await src.metadata()
  if (name === 'brick' || name === 'leaf') {
    const k = (i - 2) % 4,
      edge = i >= 6 ? 0 : 4
    const w = width >> 1,
      h = height >> 1
    src.extract({
      left: (k % 2) * w + edge,
      top: (k >> 1) * h + edge,
      width: w - 2 * edge,
      height: h - 2 * edge
    })
  }
  const pixels = await src.resize(size, size, { fit: 'fill' }).ensureAlpha().raw().toBuffer()
  const save = (name, data, n, q) =>
    sharp(data, { raw: { width: size, height: size, channels: n } })
      .webp({ quality: q, alphaQuality: 92, effort: 5 })
      .toFile(output(name + '.webp'))
  const foliage = name === 'birch' || name === 'leaf'
  await save(i, pixels, 4, foliage ? 90 : 94)
  if (foliage) continue
  const normalIndex = name === 'bark' ? 6 : i
  const h = new Float32Array(size * size)
  const normal = Buffer.alloc(h.length * 3)
  for (let j = 0; j < h.length; j++) {
    const k = 4 * j
    h[j] = (pixels[k] * 0.23 + pixels[k + 1] * 0.66 + pixels[k + 2] * 0.11) / 255
  }
  const f = (x, y) => h[(y & 1023) * size + (x & 1023)]
  const gain = [1.31, 0.69, 1.17, 0.66, 1.64, 0.87, 1.26][normalIndex]
  const pack = (x) => Math.max(0, Math.min(255, Math.round(127.5 + x * 127.5)))
  for (let j = 0; j < h.length; j++) {
    const x = j % size,
      y = j >> 10
    const du = gain * (f(x - 1, y) - f(x + 1, y) + 0.55 * (f(x - 3, y) - f(x + 3, y)))
    const dv = gain * (f(x, y - 1) - f(x, y + 1) + 0.55 * (f(x, y - 3) - f(x, y + 3)))
    const len = Math.hypot(du, dv, 1)
    normal[j * 3] = pack(du / len)
    normal[j * 3 + 1] = pack(dv / len)
    normal[j * 3 + 2] = Math.round(255 * h[j])
  }
  await save('n' + normalIndex, normal, 3, 91)
}
const R = random(509),
  noise = Buffer.alloc(size * size * 3)
for (let k = 0; k < 3; k++) {
  const values = new Float32Array(size * size)
  let sum = 0
  for (let step = 0; step < 8; step++) {
    const n = 8 << step,
      a = Math.pow(0.61, step)
    const grid = Float32Array.from({ length: n * n }, () => R())
    const at = (i, j) => grid[(j % n) * n + (i % n)]
    const ease = (x) => x * x * (3 - 2 * x)
    sum += a
    for (let j = 0; j < size; j++) {
      const y = (j * n) / size,
        iy = Math.floor(y),
        v = ease(y - iy)
      for (let i = 0; i < size; i++) {
        const x = (i * n) / size,
          ix = Math.floor(x),
          u = ease(x - ix)
        values[j * size + i] +=
          a *
          ((at(ix, iy) * (1 - u) + at(ix + 1, iy) * u) * (1 - v) +
            (at(ix, iy + 1) * (1 - u) + at(ix + 1, iy + 1) * u) * v)
      }
    }
  }
  values.forEach((v, i) => {
    noise[3 * i + k] = Math.round(Math.min(1, Math.max(0, (v / sum - 0.5) * 1.62 + 0.5)) * 255)
  })
}
await sharp(noise, { raw: { width: size, height: size, channels: 3 } })
  .png()
  .toFile(output('noise.png'))
record('alderwick', maps)
console.log('Wrote ' + dir)
