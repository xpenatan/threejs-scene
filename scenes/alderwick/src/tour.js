import { MathUtils } from 'three'
import { Walker } from './player.js'

// Five continuous, walkable eye-height takes. Focal lengths only change at cuts.
export const shots = [
  [[-1.28, 14.09, -0.006, 0.053], [-1.42, 10.81, 0.153, -0.019], 57],
  [[-1.15, 8.17, 0.812, 0.076], [-1.2, 3.78, 0.235, 0.121], 61],
  [[-1.41, 4.23, -0.79, 0.137], [-1.77, 7.14, -1.29, 0.569], 57],
  [[-5.46, 17.366, 3.56, 0.073], [-1.72, 17.21, 3.21, 0.158], 63],
  [[-0.82, -11.15, -0.19, 0.186], [-0.81, -16.31, -0.04, 0.017], 59]
]
export function replay(solids) {
  const frames = [],
    steps = []
  const tick = 1 / 120
  for (const [index, [a, b, fov]] of shots.entries()) {
    const actor = new Walker(solids)
    actor.position.set(a[0], 1.61, a[1])
    actor.lookY = actor.yaw = a[2]
    actor.lookX = actor.pitch = a[3]
    const vx = (b[0] - a[0]) / 4,
      vz = (b[1] - a[1]) / 4
    actor.velocity.set(vx, 0, vz)
    for (let i = 0; i < 480; i++) {
      const u = i / 480,
        t = index * 4 + i * tick
      const turn = u * 0.62 + 0.38 * u * u * (3 - 2 * u)
      actor.lookY = MathUtils.lerp(a[2], b[2], turn)
      actor.lookX = MathUtils.lerp(a[3], b[3], turn)
      const s = Math.sin(actor.yaw),
        c = Math.cos(actor.yaw)
      const before = Math.floor(actor.stride / Math.PI)
      actor.step(tick, { x: (vx * c - vz * s) / 1.87, z: (vx * s + vz * c) / 1.87 })
      if (before !== Math.floor(actor.stride / Math.PI)) steps.push(t)
      frames.push({ ...actor.pose(t), fov, index })
    }
  }
  return { shot: (t) => frames[Math.min(2399, Math.round(t * 120))], steps }
}
