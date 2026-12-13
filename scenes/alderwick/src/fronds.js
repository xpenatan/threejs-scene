import { V, M } from './mesh.js'

const greens = [0x6b843b, 0x50622e, 0x727b33, 0x506430, 0x455d28, 0x98a456]

// A rosette of arched fronds. The pairs of pinnae narrow toward both
// ends of each frond, with a slight roll around the central rib.
export function fern(g, root, size, R) {
  const phase = R(0, 6.28)
  for (let j = 0; j < 8; j++) {
    const a = phase + j * 2.4 + R(-0.3, 0.3)
    const out = V(Math.cos(a), 0, Math.sin(a)),
      across = V(-out.z, 0, out.x)
    const reach = size * R(0.49, 0.86) * (1 - 0.084 * j)
    const height = size * R(0.9, 1.37)
    const sag = R(0.66, 1.06) - 0.069 * j
    const roll = R(-0.45, 0.45)
    const green = greens[Math.floor(R(0, greens.length))]
    const point = (t) =>
      root
        .clone()
        .addScaledVector(out, reach * (0.4 * t + 0.6 * t * t))
        .add(V(0, height * t * (1 - sag * t), 0))
    let base = root
    for (let k = 1; k <= 12; k++) {
      const t = k / 12
      const tip = point(t)
      const dir = tip.clone().sub(base).normalize()
      const normal = across
        .clone()
        .cross(dir)
        .normalize()
        .applyAxisAngle(dir, roll * t)
      const u = dir.clone().cross(normal)
      const w = size * (0.012 - 0.009 * t)
      const offset = (p, d) => p.clone().addScaledVector(u, d * w)
      g.face([offset(base, -1), offset(base, 1), offset(tip, 1), offset(tip, -1)], normal, 0x8a993f, M.LEAF)
      if (k >= 3) {
        for (const d of [-1, 1]) {
          const length = size * R(0.104, 0.164) * Math.sin((t - 0.096) * Math.PI)
          const offset = base.clone().lerp(tip, d < 0 ? 0.06 : 0.21)
          const p = offset
            .clone()
            .addScaledVector(u, length * d * 0.76)
            .addScaledVector(dir, length * 0.39)
          const q = p
            .clone()
            .addScaledVector(dir, length * 0.34)
            .addScaledVector(u, length * d * 0.24)
          q.y -= length * 0.33
          const m = offset.clone().lerp(tip, 0.75)
          const n = normal.clone().applyAxisAngle(dir, d * R(0.09, 0.47))
          g.face([offset, p, q, m], n, green, M.LEAF)
        }
      }
      base = tip
    }
  }
}
