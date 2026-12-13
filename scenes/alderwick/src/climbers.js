import { V, M, random } from './mesh.js'
import { seed } from './layout.js'

const colors = [0x52662c, 0x698034, 0x46602e, 0x89a13d, 0x647835, 0x9da74f]
const pick = (R) => colors[Math.floor(R(0, colors.length))]

// Two folded halves, each with a lateral lobe. A short petiole joins
// the leaf to the runner so the silhouettes still read edge-on.
function ivyLeaf(g, p, horizontal, outward, direction, size, R) {
  const slope = R(0.13, 1.21) * direction
  const axis = V(0, -1, 0)
    .addScaledVector(horizontal, slope)
    .addScaledVector(outward, R(0.17, 1.07))
    .normalize()
  const side = axis.clone().cross(outward).normalize().applyAxisAngle(axis, R(-0.83, 0.83))
  const facing = side.clone().cross(axis).normalize()
  const point = (u, v, w) =>
    p
      .clone()
      .addScaledVector(axis, v * size)
      .addScaledVector(side, u * size)
      .addScaledVector(facing, w * size)
  const base = point(0, 0.16, 0),
    tip = point(0, 1, -0.05),
    middle = point(0, 0.51, 0.08)
  const tint = pick(R)
  g.face([p, point(-0.024, 0.19, 0), point(0.024, 0.19, 0)], facing, 0x928747, M.LEAF)
  for (const d of [-1, 1]) {
    const normal = facing
      .clone()
      .addScaledVector(side, d * 0.29)
      .normalize()
    const shoulder = point(0.284 * d, 0.086, -0.02),
      wing = point(0.45 * d, 0.392, -0.04),
      edge = point(0.217 * d, 0.443, -0.016)
    g.face([base, shoulder, wing, middle], normal, tint, M.LEAF)
    g.face([middle, wing, edge], normal, tint, M.LEAF)
    g.face([middle, edge, tip], normal, tint, M.LEAF)
  }
}

export function carriageIvy(g) {
  const R = random(seed + 290)
  function trail(x, z, y, h, w, axis, normal, front = false) {
    const phase = R(0, 6.28)
    const bulge = R(0.021, 0.117)
    // Drape over the barrel roof, then clear the lips of the windows.
    const at = (d) => {
      const curve = Math.max(0, 1 - d / (front ? 0.49 : 0.68))
      const offset = bulge + 0.048 * Math.sin(d * 3 + phase) - curve * curve * (front ? 0.58 : 0.681)
      const drift = 0.071 * Math.sin(d * 4.1 + phase) + 0.052 * Math.sin(d * 2.2 - phase)
      return V(x, y - d, z)
        .addScaledVector(normal, offset)
        .addScaledVector(axis, drift)
    }
    const steps = Math.ceil(h / 0.145)
    let prev = at(0)
    const focus = front || x < 0
    for (let i = 1; i <= steps; i++) {
      const next = at((h * i) / steps)
      g.rod(prev, next, 0.0094, 0x746438, M.BARK, 0.006, 4, false)
      if (focus) {
        for (const d of [-1, 1]) {
          const p = prev.clone().lerp(next, R(0.1, 0.89))
          ivyLeaf(g, p, axis, normal, d, R(0.091, 0.197), R)
        }
      }
      prev = next
    }
    const count = Math.max(1, Math.round(h / (1.64 * w)))
    for (let k = 0; k < count; k++) {
      const length = h / count
      const start = k * length - (k ? length * 0.17 : 0)
      const span = length * R(1.05, 1.29)
      const width = w * R(0.76, 1.14) * (1 - (0.36 * k) / count)
      const tint = R() < 0.38 ? 0xcad891 : 0x95ba92
      const curl = R(-0.59, 0.59)
      const segs = k === 0 ? 8 : 4
      let prior
      for (let i = 0; i <= segs; i++) {
        const t = i / segs,
          d = start + t * span,
          p = at(d)
        const row = []
        for (const u of [-0.5, 0, 0.5]) {
          const f = u * width
          const point = p
            .clone()
            .addScaledVector(axis, f)
            .addScaledVector(normal, Math.abs(f) * 0.24 + f * curl * Math.sin(d * 1.7))
          point.y += f * Math.cos(phase + d) * 0.34
          const n = normal.clone().addScaledVector(axis, -u * 0.74)
          n.y = 0.36 + Math.max(0, 1 - d / 0.68)
          row.push({ point, n: n.normalize() })
        }
        if (prior)
          for (let j = 0; j < 2; j++) {
            const corners = [prior[j], prior[j + 1], row[j + 1], row[j]]
            const a = j / 2,
              b = a + 0.5,
              top = (i - 1) / segs
            g.face(
              corners.map((v) => v.point),
              corners.map((v) => v.n),
              tint,
              M.IVY,
              [a, top, b, top, b, t, a, t]
            )
          }
        prior = row
      }
    }
  }
  for (const s of [-1, 1]) {
    const x = s < 0 ? -3.104 : 7.42
    for (let j = 0; j < 27; j++) {
      const anchor = R(-34, s < 0 ? 7.34 : 11.59)
      const h = R(1.31, 3.4)
      for (let k = 0; k < 2; k++) {
        const z = anchor + R(-0.47, 0.47)
        trail(x, z, 3.085, h * R(0.57, 1.14), R(0.32, 0.86), V(0, 0, 1), V(-s, 0, 0))
        g.card(x + s * 0.57, 3.132, z, 0.53, 0.49, R(0.7, 2.47), M.GRASS, 0xc2bc81)
      }
    }
  }
  for (const [x, h, w] of [
    [-6.07, 3.46, 0.71],
    [-5.81, 1.18, 0.51],
    [-4.53, 2.11, 0.36],
    [-3.62, 1.29, 0.56]
  ]) {
    const y = 2.58 + 0.76 * Math.sqrt(1 - Math.pow((x + 4.83) / 1.63, 2))
    trail(x, 8.534, y, h, w, V(1, 0, 0), V(0, 0, 1), true)
  }
}
