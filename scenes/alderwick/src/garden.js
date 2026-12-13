import { V, M, random } from './mesh.js'
import { fern } from './fronds.js'
import { carriageIvy } from './climbers.js'
import { tree as growTree } from './trees.js'
import { seed } from './layout.js'
import { bays } from './hall.js'
const { CROWN, IVY, FERN, GRASS, MOSS, WOOD } = M
const pi = Math.PI
const hues = [0xe7dfa0, 0xc3d5a5, 0xa3be91, 0xf9ebb4, 0xabbe77, 0xf4d591]
export function garden(g) {
  const R = random(seed + 56),
    pick = (a) => a[Math.floor(R(0, a.length))]
  const blades = random(seed + 352)
  const tree = (...args) => growTree(g, ...args)
  const P = (x, y, z) => V(x, y, z)
  function tuft(x, y, z, h, id) {
    const near = y >= 0
    const fronds = near && h > 0.16 && id === FERN
    if (fronds) fern(g, V(x, y, z), h * 1.17, blades)
    const angle = R(0, pi)
    const c = pick(hues)
    for (let i = 0; i < 3; i++) {
      const a = angle + i * 1.047
      const l = h * R(0.74, 1.14)
      const w = l * R(0.86, 1.39),
        lean = l * R(-0.32, 0.32),
        roll = R(-0.12, 0.12)
      if (!near) g.card(x, y + l * 0.427, z, w, l, a, id, c, lean, roll)
      else if (!fronds) {
        const green = hues.indexOf(c)
        const tone = [0x7f8b46, 0x55722d, 0x67763e, 0xad9846, 0x64752c, 0xa39753][green]
        for (let k = 0; k < 4; k++) {
          const dir = a + k * 1.36 + roll
          const offset = V(Math.cos(dir), 0, Math.sin(dir))
          const u = V(offset.z, 0, -offset.x).multiplyScalar(w * 0.022)
          const root = V(x, y, z).addScaledVector(offset, blades(0.01, 0.14) * w)
          const L = l * blades(0.41, 1)
          const axis = offset.multiplyScalar((0.57 * l + lean) * blades(0.39, 1.15))
          const mid = root.clone().addScaledVector(axis, 0.32)
          mid.y += L * 0.65
          const tip = root.clone().add(axis)
          tip.y += L * 0.88
          const normal = u.clone().cross(mid.clone().sub(root)).normalize()
          const left = mid.clone().addScaledVector(u, -0.71),
            right = mid.clone().addScaledVector(u, 0.71)
          g.face([root.clone().sub(u), root.clone().add(u), right, left], normal, tone, M.LEAF)
          g.face([left, right, tip], u.clone().cross(tip.clone().sub(mid)).normalize(), tone, M.LEAF)
        }
      }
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
      if (Math.abs(angle) < 1.1) d += R(-0.06, 0.06)
    }
  }
  function patch(x, z, r) {
    const points = 13
    const center = P(x, 0.026, z)
    let last, first
    for (let i = 0; i <= points; i++) {
      const a = (pi * 2 * i) / points
      const p = P(x + r * Math.cos(a) * R(0.79, 1.35), 0.007, z + r * Math.sin(a) * R(0.81, 1.46))
      first ??= p
      const edge = i === points ? first : p
      if (last) g.face([center, last, edge], V(0, 1, 0), 0xb3bc90, MOSS, [0, 0, 1, 0, 1, 0])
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
    for (let i = 0; i < 19; i++) tree(R(11.1, 23) * s, -1, R(-70, -36), R(6.31, 17.18), true)
    for (let i = 0; i < 7; i++) {
      const z = R(-34, -11)
      tree((s > 0 ? R(4.91, 6.86) : R(7.33, 10.84)) * s, -1, z, R(3.05, 8.44))
    }
  }
  for (let i = 0; i < 21; i++) tree(R(-14, 14), -1, R(-83, -67), R(9.4, 20.8), true)
  for (const z of [8.3, 15.26, 22.89, 29.5]) tree(-16.8, -1, z, R(6.51, 11.8), true)
  carriageIvy(g)
  for (let j = 0; j < 134; j++)
    tuft(R(-6.41, -3.11), -1, R(8.61, 12.51), R(0.51, 1.04), R() < 0.56 ? FERN : GRASS)
}
