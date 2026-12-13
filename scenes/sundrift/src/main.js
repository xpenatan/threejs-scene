import { launch } from '../../../engine/controls.js'
import { club } from './club.js'
import { floats } from './toys.js'
import { Visitor } from './visitor.js'
import { sun, mirrorX, bake, charts } from './layout.js'
import { materials } from './materials.js'
import geometryCode from './geometry.wgsl?raw'
import surface from './surface.frag?wgsl'
import lightCode from './light.wgsl?raw'

launch('Enter club', async () => {
  const { solids, cells } = club()
  const player = new Visitor(solids)
  const toys = floats()
  const config = {
    sun,
    bake,
    charts,
    geometryCode,
    surface,
    lightCode,
    materials,
    motion: toys.motion,
    center: [2.4, 1.9, 0],
    extent: [17.5, 16.5],
    probes: [
      [0, 1.65, 2.5],
      [10.8, 1.62, 0]
    ],
    mirrorX,
    reflectionScale: 0.68
  }
  return {
    config,
    player,
    cells: cells.concat(toys.cells),
    studio: () => ({ toys }),
    update: (t, dt) => {
      player.fov = innerWidth / innerHeight < 0.75 ? 72 : 57
      toys.update(t, dt, player)
    },
    action: (x = innerWidth / 2, y = innerHeight / 2) => {
      const spread = Math.tan((player.fov * Math.PI) / 360)
      toys.push(
        player,
        (2 * (x - innerWidth * 0.5) * spread) / innerHeight,
        (1 - (2 * y) / innerHeight) * spread
      )
    }
  }
})
