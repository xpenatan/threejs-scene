import { createHash } from 'node:crypto'
import { bake, seed, sun } from '../src/layout.js'

export const hash = (data) => createHash('sha256').update(data).digest('hex')

// The static hull includes the submerged mosaic but excludes glazing,
// moving toys and the water interface, which transmit daylight.
export function exportClub(cells) {
  const statics = cells.filter((c) => c.kind === 'static')
  const reflectance = [
    0.69, 0.57, 0.29, 0.12, 0.22, 0.31, 0.17, 0.62, 0.5, 0.5, 0.77, 0.6, 0.58, 0.51, 0.58, 0.78, 0.59, 0.58
  ]
  const { maps, volume } = bake
  const triangles = statics.reduce((n, c) => n + c.indices.length / 3, 0)
  const header = [
    seed,
    ...sun,
    maps.length,
    ...maps.flatMap((m) => [m.w, m.h, ...m.origin, ...m.u, ...m.v, ...m.n]),
    ...volume.dims,
    ...volume.min,
    ...volume.max,
    triangles
  ]
  const stream = new Float32Array(header.length + 19 * triangles + (512 * 512) / 4)
  stream.set(header)
  let p = header.length
  for (const { vertices: v, indices } of statics)
    for (let i = 0; i < indices.length; i += 3) {
      const offset = indices[i] * 12,
        id = v[offset + 11]
      if (reflectance[id] == null) throw Error('Missing static material ' + id)
      for (let j = 0; j < 3; j++) {
        const a = indices[i + j] * 12
        stream[p++] = v[a]
        stream[p++] = v[a + 1]
        stream[p++] = v[a + 2]
        // Solid geometry uses the opaque tracer material and no cutout UVs.
        p += 2
      }
      for (let j = 0; j < 3; j++) stream[p++] = reflectance[id] * v[offset + 8 + j] ** 2.2
      stream[p++] = 0
    }
  return { scene: Buffer.from(stream.buffer), triangles }
}
