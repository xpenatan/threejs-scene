import { V, M, random } from './mesh.js'
import { fern } from './fronds.js'
import { seed } from './layout.js'

// Narrow bent blades and seed stalks break up the scanned clumps at eye level.
// Keep leaves clustered around cracks instead of scattering evenly over stone.
export function regrowth(g) {
  const R = random(seed + 9)
  const greens = [0x627939, 0x858e4a, 0xa18f58, 0x405f2f, 0x7a742b, 0x697936]
  const petals = [0xffdd61, 0xcda537, 0xffefbf, 0xf4af31]
  const pick = (colors) => colors[Math.floor(R(0, colors.length))]
  function shoot(p, h, bloom = false) {
    const a = R(0, Math.PI * 2)
    const width = R(0.004, 0.014)
    const u = V(Math.cos(a) * width, 0, Math.sin(a) * width)
    const b = V(-u.z, 0, u.x)
      .normalize()
      .multiplyScalar(R(0.094, 0.58) * h)
    const ab = p.clone().addScaledVector(b, 0.28)
    ab.y += h * 0.648
    const tip = p.clone().add(b)
    tip.y += h
    const c = pick(greens)
    const n = u.clone().cross(ab.clone().sub(p)).normalize()
    const m = u.clone().cross(tip.clone().sub(ab)).normalize()
    const L = ab.clone().addScaledVector(u, -0.59),
      A = ab.clone().addScaledVector(u, 0.59)
    g.face([p.clone().sub(u), p.clone().add(u), A, L], n, c, M.LEAF)
    g.face([L, A, tip], m, c, M.LEAF)
    if (!bloom) return
    const flower = pick(petals)
    const r = R(0.012, 0.031)
    const point = (t) => tip.clone().add(V(Math.sin(t) * r, 0.008, Math.cos(t) * r))
    for (let k = 0; k < 6; k++) {
      const t = (k * Math.PI) / 3
      g.face([tip, point(t), point(t + 0.93)], V(0, 1, 0), flower, M.LEAF)
    }
  }
  for (let k = 0; k < 327; k++) {
    const d = R() < 0.5 ? -1 : 1
    const x = d * (k < 188 ? R(2.13, 2.96) : R(3.11, 5.11))
    const z = R(-36, 16)
    const h = Math.abs(x) < 3 ? R(0.13, 0.57) : R(1.05, 1.96)
    for (let j = 0; j < 41; j++) {
      const u = x + R(-0.177, 0.177)
      if (Math.abs(u) > 3 && Math.abs(x) < 3) continue
      const p = V(u, Math.abs(x) < 3 ? 0.006 : -1.03, z + R(-0.24, 0.24))
      shoot(p, h * R(0.33, 1.02), k % 3 === 0 && j % 5 === 0)
    }
  }
  for (let k = 0; k < 138; k++) {
    const z = R(-37, 16)
    const x = R(-2.49, 2.51)
    for (let j = 0; j < 8; j++) shoot(V(x + R(-0.04, 0.04), 0.003, z), R(0.017, 0.093))
  }
  // The approach remains open between the trees. Keep individual shrubs
  // small enough to see ballast, sleepers and the viaduct through the gaps.
  for (let j = 0; j < 48; j++) {
    const z = -39 - j
    const h = (t) => Math.max(0, t - 24) * 0.22
    const p = (x, a) => V(x, -1.01 + h(j + a), z - a)
    g.face([p(-37, 0), p(37, 0), p(37, 1), p(-37, 1)], V(0, 1, 0), 0x92ab7f, M.MOSS, [0, 0, 0, 0, 0, 0, 0, 0])
    for (let i = 0; i < 32; i++) {
      const x = R(-18, 18)
      const open = j < 25 && Math.abs(x) < 10.4
      const rails = Math.min(Math.abs(Math.abs(x) - 4.82), Math.abs(Math.abs(x) - 9.14)) < 1.1
      const l = open ? R(0.15, rails ? 0.58 : 1.35) : R(0.45, 3.14)
      const mat = l > 1.18 ? M.CROWN : R() < 0.44 ? M.FERN : M.GRASS
      for (let a = 0; a < 2; a++)
        g.card(
          x,
          h(j) + l * 0.44 - 1,
          z + R(-0.39, 0.39),
          l * 1.17,
          l,
          R(-1, 1) + a * 1.57,
          mat,
          pick([0xa6c391, 0xb5b17b, 0xc1cd82]),
          R(-0.4, 0.32) * l,
          R(-0.21, 0.21)
        )
    }
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 620; i++) {
      const l = R(0.72, 3.34)
      g.card(
        s * R(13.58, 25),
        l * 0.43 - 1.01,
        R(-42, 35),
        l * 1.34,
        l,
        R(0.59, 2.39),
        M.CROWN,
        0xbdd991,
        R(-0.63, 0.58)
      )
    }
  }
  const blades = random(seed + 111)
  // Climbing stems, foliage and collapsed luggage behind the ticket hall.
  for (const x of [-11.03, -6.48, -4.96, -1.53, 5.13, 6.35, 11.24]) {
    const h = R(1.11, 4.56)
    for (let i = 0; i < 26; i++) {
      const u = x + R(-0.94, 0.94),
        l = R(0.35, 1.25)
      const z = R(22.32, 23.19),
        a = R(-1.48, 1.48),
        lean = R(-0.13, 0.13)
      if (i % 6 === 0) fern(g, V(u, 0.006, z), l, blades)
      else if (i % 3 === 0) g.card(u, l * 0.32, z, l * 0.68, l * 0.77, a, M.GRASS, 0xa6b58d, lean)
    }
    for (let i = 0; i < 4; i++) {
      const l = Math.min(Math.abs(x) < 5.8 ? 0.93 : 1.49, h * R(0.61, 1.2))
      g.card(x + R(-0.55, 0.55), 6.71 - l * 0.5, 22.93, l * 0.48, l, 0, M.IVY, 0xb8c890)
    }
  }
}
