import { Model, V, M, random } from './mesh.js'
import { seed } from './layout.js'

export function scatter(count = 3600) {
  const R = random(seed + 3),
    g = new Model()
  g.detail = true
  const colors = [0xe1ab3c, 0x84421e, 0xae812b, 0xba923b, 0x6c6722, 0xbbb18d, 0x454537]
  for (let j = 0; j < count; j++) {
    const a = R(-Math.PI, Math.PI)
    const z = R(-37.3, 23)
    const w = z > 16.5 ? 11.55 : 2.96
    const x = (R() < 0.5 ? -1 : 1) * w * (1 - Math.pow(R(), 2.64))
    const y = Math.abs(x) > 2.72 ? 0.033 : 0.009
    const r = R(0.017, 0.083),
      u = V(Math.cos(a) * r, 0, Math.sin(a) * r),
      v = V(-u.z * 0.39, 0, u.x * 0.39)
    const p = V(x, y, z)
    const c = colors[Math.floor(R(0, colors.length))]
    if (j % 13 === 0) g.box(x, y, z, r * 1.37, r * 0.62, r * 0.79, 0xb5b4a6, M.GRAVEL, a, 0.56)
    else if (j % 83 === 0) {
      const t = V(Math.cos(a) * 0.101, 0, Math.sin(a) * 0.101)
      const b = V(-t.z * 1.41, 0.002, t.x * 1.41)
      const point = (i, k) => p.clone().addScaledVector(t, i).addScaledVector(b, k)
      g.face([point(-1, -1), point(1, -1), point(1, 1), point(-1, 1)], V(0, 1, 0), 0xc3b285, M.PAPER)
    } else {
      for (const side of [-1, 1]) {
        const m = p.clone().addScaledVector(v, side)
        m.y += r * 0.19
        g.face([p.clone().sub(u), m, p.clone().add(u)], V(0, 1, 0), c, M.LEAF)
      }
    }
  }
  return g.finish()
}
