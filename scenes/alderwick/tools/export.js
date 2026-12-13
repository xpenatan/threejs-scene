import sharp from 'sharp'
import { sun, bake, seed } from '../src/layout.js'
import { STRIDE } from '../src/mesh.js'

export async function exportScene(cells) {
  const v = bake.volume
  const header = [
    seed,
    ...sun,
    bake.maps.length,
    ...bake.maps.flatMap((m) => [m.w, m.h, ...m.origin, ...m.u, ...m.v, ...m.n]),
    ...v.dims,
    ...v.min,
    ...v.max
  ]
  const triangles = cells.reduce((sum, c) => sum + c.indices.length / 3, 0)
  const data = new Float32Array(header.length + 1 + triangles * 19)
  data.set([...header, triangles])
  let offset = header.length + 1
  const base = [
    0.26, 0.48, 0.18, 0.21, 0.124, 0.144, 0.24, 0.19, 0.27, 0.24, 0.24, 0.086, 0.48, 0.55, 0.35, 0.67, 0.3
  ]
  for (const { vertices: a, indices } of cells) {
    for (let i = 0; i < indices.length; i += 3) {
      const first = indices[i] * STRIDE,
        id = a[first + 11]
      for (let j = i; j < i + 3; j++) {
        const p = indices[j] * STRIDE
        for (const k of [0, 1, 2, 6, 7]) data[offset++] = a[p + k]
      }
      for (let k = 0; k < 3; k++) data[offset++] = base[id] * Math.pow(a[first + 8 + k], 2.2)
      data[offset++] = id
    }
  }
  const alpha = await sharp('art/leaf.png').resize(512, 512).extractChannel(3).raw().toBuffer()
  const scene = Buffer.concat([Buffer.from(data.buffer), alpha])

  return { scene, triangles }
}
