import { sun, bake } from './layout.js'
import { decals } from './decals.js'
import geometryCode from './shaders/geometry.wgsl?raw'
import surface from './surface.frag?wgsl'
import lightCode from './shaders/radiance.wgsl?raw'

export const station = {
  sun,
  bake,
  geometryCode,
  surface,
  lightCode,
  particles: true,
  center: [0, 3, -7],
  extent: [34, 32],
  probes: [
    [-1.8, 1.63, 7.65],
    [-1.8, 1.63, -15]
  ],
  charts: [
    [0, 0],
    [96, 0],
    [96, 20],
    [96, 40]
  ],
  async materials(load) {
    const layers = (n, prefix = '') =>
      Array.from({ length: n }, (_, i) => load('maps/' + prefix + i + '.webp'))
    const maps = await Promise.all([...layers(11), ...layers(7, 'n'), load('maps/noise.png')])
    return [maps.slice(0, 11), maps.slice(11, 18), [decals()], maps.slice(18)]
  }
}
