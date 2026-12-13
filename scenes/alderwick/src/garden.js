import { V, M, random } from './mesh.js'
import { seed } from './layout.js'
import { bays } from './hall.js'
const { CROWN, IVY, FERN, GRASS, MOSS, WOOD } = M
const pi = Math.PI
const hues = [0xe7dfa0, 0xc3d5a5, 0xa3be91, 0xf9ebb4, 0xabbe77, 0xf4d591]
export function garden(g) {
  const R = random(seed + 56),
    pick = (a) => a[Math.floor(R(0, a.length))]
  const P = (x, y, z) => V(x, y, z)
  function tuft(x, y, z, h, id) {
    const angle = R(0, pi)
    const c = pick(hues)
    for (let i = 0; i < 3; i++) {
      const a = angle + i * 1.047
      const l = h * R(0.74, 1.14)
      g.card(x, y + l * 0.46, z, l * R(0.86, 1.39), l, a, id, c, l * R(-0.32, 0.32), R(-0.12, 0.12))
    }
  }
  function tendril(x, y, z, h, w, angle) {
    const count = Math.ceil(h / (w * 1.24))
    let d = 0
    for (let j = 0; j < count; j++) {
      const dh = h / count
      const a = angle + R(-0.13, 0.13),
        width = w * R(0.72, 1.19)
      g.card(
        x + d,
        y - dh * (j + 0.47),
        z,
        width,
        dh * 1.47,
        a,
        IVY,
        pick(hues),
        R(-0.071, 0.071),
        R(-0.15, 0.15)
      )
      if (Math.abs(x) > 2.96 && y < 3.45) {
        g.rod(V(x + d, y - dh * j, z), V(x + d, y - dh * (j + 1), z), 0.009, 0x59482a, WOOD, 0.005, 4, false)
      }
      if (Math.abs(angle) < 1.1) d += R(-0.06, 0.06)
    }
  }
  function tree(x, y, z, h, far = false) {
    const base = P(x, y, z),
      fork = P(x + R(-0.071, 0.07) * h, y + h * 0.52, z + R(-0.073, 0.07) * h)
    const wood = pick([0x735844, 0x5a4b3a, 0x847562])
    g.rod(base, fork, h * 0.017, wood, WOOD, h * 0.009, 8)
    g.detail = true
    for (let j = 0; j < (far ? 6 : 13); j++) {
      const a = j * 2.4,
        r = h * R(0.17, 0.34),
        t = R(0.56, 0.99)
      const root = base.clone().lerp(fork, R(0.54, 1.0))
      const tip = P(fork.x + Math.cos(a) * r * (1.53 - t), y + h * t, fork.z + Math.sin(a) * r * (1.53 - t))
      const mid = root.clone().lerp(tip, 0.61)
      mid.y -= h * 0.041
      g.rod(root, mid, 0.006 * h, wood, WOOD, 0.0038 * h, 5, false)
      g.rod(mid, tip, 0.0038 * h, wood, WOOD, 0.001 * h, 5, false)
      for (let k = 0; k < (far ? 5 : 9); k++) {
        const sz = h * R(0.135, 0.277) * (far ? 1.55 : 0.91)
        const leaf = tip.clone().lerp(mid, R(-0.26, 0.59))
        leaf.x += R(-0.31, 0.31) * sz
        leaf.z += R(-0.31, 0.31) * sz
        if (!far && k % 2 === 0) g.rod(mid, leaf, h * 0.0019, wood, WOOD, h * 0.0006, 4, false)
        g.card(
          leaf.x,
          leaf.y,
          leaf.z,
          sz,
          sz * R(0.54, 1),
          R(0, pi * 2),
          CROWN,
          pick(hues),
          R(-0.66, 0.66) * sz,
          R(-0.42, 0.42)
        )
      }
    }
    g.detail = false
    if (y === 0) g.block(x, z, 0.256, 0.25)
  }
  function patch(x, z, r) {
    const points = 13
    const center = P(x, 0.026, z)
    let last
    for (let i = 0; i <= points; i++) {
      const a = (pi * 2 * i) / points
      const edge = P(x + r * Math.cos(a) * R(0.48, 1.19), 0.007, z + r * Math.sin(a) * R(0.65, 1.52))
      if (last)
        g.face([center, last, edge], V(0, 1, 0), 0xb3bc90, MOSS, [x, z, last.x, last.z, edge.x, edge.z])
      last = edge
    }
    for (let j = 0; j < r * 28; j++) {
      const a = R(0, pi * 2),
        d = R(0.05, 1.25)
      const u = x + r * Math.cos(a) * d,
        v = z + r * Math.sin(a) * d
      tuft(u, 0.006, v, r * R(0.13, 0.79) * (1.16 - 0.61 * d), R() < 0.26 ? FERN : GRASS)
    }
  }
  for (const [x, z, h] of [
    [0.64, 1.3, 5.98],
    [-1.43, -9.2, 4.19],
    [1.2, -18.51, 8.56],
    [-1.66, -31.3, 5.65]
  ]) {
    tree(x, 0, z, h)
    patch(x, z, 0.91)
  }
  for (const z of bays) {
    if (z > 16 || z < -34) continue
    patch(1.28, z, 0.621)
    for (let j = 0; j < 5; j++) {
      const t = R(0, pi * 2)
      tendril(1.28 + 0.235 * Math.sin(t), 7.63, z + 0.215 * Math.cos(t), R(0.54, 6.41), R(0.21, 0.52), -t)
    }
  }
  for (let j = 0; j < 66; j++) {
    const x = R(-11.3, 11.3),
      z = 1.5 * Math.round(R(-32.5, 20) / 1.5)
    const y = 6.74 + 6.94 * Math.sqrt(1 - (x * x) / 144)
    for (let i = 0; i < 5; i++) {
      const u = x + R(-1.05, 1.05),
        v = z + R(-0.34, 0.34),
        h = R(1.6, 6.05)
      const top = 6.74 + 6.98 * Math.sqrt(Math.max(0, 1 - (u * u) / 146))
      const point = V(u, top, v)
      g.rod(V(x, y, z), point, 0.047, 0x463d2c, WOOD, 0.024, 6, false)
      g.rod(point, V(u, top - h * 0.26, v), 0.024, 0x4d492b, WOOD, 0.006, 5, false)
      g.card(u, top - 0.067, v, 0.94, 0.614, i * 2.4, CROWN, 0x93ab75, 0.45)
      tendril(u, top - h * 0.08, v, h, R(0.38, 1.06), R(-1.46, 1.46))
    }
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 56; i++) {
      const z = R(-37, 16)
      const r = R(0.119, 0.543)
      patch(s * R(2.45, 2.925), z, r)
    }
    for (let j = 0; j < 1250; j++) {
      const x = R(3.09, 11.78),
        z = R(-39, 16)
      if ((s === 1 && Math.abs(x - 9.14) < 1.46) || (s === -1 && Math.abs(x - 4.83) < 1.52 && z < 8.5))
        continue
      tuft(x * s, -1.022, z, R(0.31, 1.27), R() < 0.3 ? FERN : GRASS)
    }
    for (let i = 0; i < 28; i++) tree(R(13.65, 28) * s, -1, R(-56, 34), R(5.1, 13.49), true)
    for (let i = 0; i < 16; i++) tree(R(3.51, 11.6) * s, -1, R(-65, -39), R(5.21, 17.18), true)
    for (let i = 0; i < 7; i++) {
      const z = R(-34, -11)
      tree((s > 0 ? R(4.91, 6.86) : R(7.33, 10.84)) * s, -1, z, R(3.05, 8.44))
    }
  }
  for (let i = 0; i < 16; i++) tree(R(-7, 7), -1, R(-78, -54), R(7.1, 23), true)
  for (let i = 0; i < 104; i++) {
    const side = R() < 0.5
    const x = side ? -3.062 : 7.378,
      z = R(-35, side ? 8 : 12)
    tendril(x, 2.69, z, R(1.12, 3.52), R(0.4, 1.15), pi / 2)
    tuft(x + (side ? -0.34 : 0.34), 2.84, z, R(0.16, 0.43), GRASS)
  }
  for (const [x, h, w] of [
    [-6.24, 3.42, 0.91],
    [-5.97, 1.36, 0.638],
    [-4.321, 2.22, 0.323],
    [-3.46, 1.02, 0.61]
  ]) {
    tendril(x, 3.07, 8.707, h, w, 0)
    tuft(x, 2.92, 8.31, 0.29, GRASS)
  }
  for (let j = 0; j < 134; j++)
    tuft(R(-6.41, -3.11), -1, R(8.61, 12.51), R(0.51, 1.04), R() < 0.56 ? FERN : GRASS)
}
