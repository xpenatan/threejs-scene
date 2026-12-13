import { V, M, random } from './mesh.js'
import { seed } from './layout.js'

export const iron = 0x40615a,
  dark = 0x253637,
  rim = 0x95734c,
  stone = 0xb4aca1
const { BRICK, WALL, WOOD, GRAVEL, PANE, BRASS, STONE } = M
const pi = Math.PI
export const bays = Array.from({ length: 11 }, (_, i) => 19.5 - i * 6)
export function foundation(g) {
  g.box(0, -1.18, -18, 86, 0.26, 138, 0xffffff, GRAVEL, null, 1.65)
  g.box(0, -0.66, -10.75, 6, 1.28, 54.5, 0x998c80, BRICK)
  g.quad(V(-3, 0, 16.5), V(3, 0, 16.5), V(3, 0, -38), V(-3, 0, -38), 0xcccac9, STONE, 3.25)
  g.box(0, -0.52, 20.25, 24, 1, 7.5, stone, BRICK)
  g.quad(V(-12, 0, 24), V(12, 0, 24), V(12, 0, 16.5), V(-12, 0, 16.5), 0xcccac9, STONE, 3.25)
  g.detail = true
  for (const d of [-1, 1]) {
    for (let i = 0; i < 49; i++) {
      g.box(2.86 * d, 0.002, 15.95 - i * 1.11, 0.28, 0.042, 1.1, 0xb4ada1, WALL, null, 1)
      g.box(2.64 * d, 0.004, 15.95 - i * 1.11, 0.068, 0.007, 1.102, 0xd4a34e)
    }
    for (const x of [4.82 * d, 9.14 * d]) {
      for (let i = -98; i <= 25; i++) g.box(x, -0.95, i * 0.62, 2.52, 0.17, 0.24, 0x68574a, WOOD)
      for (const side of [-0.73, 0.73]) {
        for (let j = 0; j < 8; j++) {
          const z = 11.45 - j * 10
          g.box(x + side, -0.82, z, 0.15, 0.07, 9.99, 0x614634)
          g.box(x + side, -0.746, z, 0.072, 0.124, 9.99, 0xa08668, BRASS)
        }
      }
      for (const side of [-0.72, 0.72]) {
        g.beam(V(x + side, -0.75, 13.6), V(x + side, 0.12, 15.1), 0.16, 0.16, dark)
        g.beam(V(x + side, -0.75, 15.2), V(x + side, 0.12, 15.1), 0.16, 0.16, dark)
      }
      g.box(x, 0.16, 15, 2.5, 0.23, 0.2, 0x942f1e)
    }
  }
  g.detail = false
}
function column(g, x, z, h) {
  g.post(x, 0, z, 0.29, 0.25, dark)
  g.post(x, 0.18, z, 0.222, 1.08, iron, undefined, 0.208)
  g.post(x, 1.22, z, 0.172, h - 1.22, iron, undefined, 0.115)
  g.detail = true
  for (const [y, r, dy] of [
    [0.08, 0.32, 0.08],
    [0.24, 0.265, 0.08],
    [0.35, 0.241, 0.04],
    [1.13, 0.224, 0.05],
    [1.22, 0.249, 0.076],
    [1.32, 0.2, 0.05],
    [3.91, 0.181, 0.062],
    [h - 0.6, 0.178, 0.06],
    [h - 0.34, 0.21, 0.09],
    [h - 0.23, 0.235, 0.11],
    [h - 0.12, 0.29, 0.14]
  ])
    g.post(x, y, z, r, dy, iron)
  for (let k = 0; k < 12; k++) {
    const a = (k * pi) / 6
    const p = (y, r) => V(x + r * Math.cos(a), y, z + r * Math.sin(a))
    g.rod(p(1.33, 0.17), p(h - 0.32, 0.122), 0.014, iron, undefined, 0.012, 5, false)
    g.rod(p(0.34, 0.219), p(1.16, 0.211), 0.021, dark, undefined, 0.021, 5, false)
  }
  for (const d of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const point = (a, b) => V(x + (i ? d * a : 0), h - b, z + (i ? 0 : d * a))
      let prev = point(0.12, 1.6)
      for (let j = 1; j <= 12; j++) {
        const t = (pi * 0.5 * j) / 12,
          next = point(1.65 - 1.53 * Math.cos(t), 1.6 - 1.5 * Math.sin(t))
        g.beam(prev, next, 0.082, 0.072, iron)
        prev = next
      }
      g.beam(point(0.16, 1.39), point(1.43, 0.12), 0.048, 0.048, iron)
    }
    g.ring(x + 0.43 * d, h - 0.42, z, 0.21, 0.21, 0.04, 0.07, iron, undefined, 0, pi * 2, 12)
  }
  g.detail = false
}
const arch = (t, z, r = 0) => V((12.08 + r) * Math.cos(t), 6.75 + (6.98 + r) * Math.sin(t), z)
function roof(g) {
  const R = random(seed + 23),
    N = 28
  for (let j = 0; j <= N; j++) {
    const a = (j * pi) / N
    for (let k = 0; k < 5; k++) {
      const z = -34.5 + k * 12
      g.beam(arch(a, z), arch(a, z + 12), 0.085, 0.11, iron)
    }
  }
  for (let k = 0; k <= 10; k++) {
    const z = -34.5 + 6 * k
    for (let j = 0; j < N; j++) {
      const t = (j * pi) / N,
        e = ((j + 1) * pi) / N
      const A = arch(t, z),
        B = arch(e, z),
        C = arch(e, z, -0.66),
        D = arch(t, z, -0.66)
      g.beam(A, B, 0.24, 0.24, iron)
      g.beam(C, D, 0.145, 0.16, iron)
      g.detail = true
      for (const dz of [-0.114, 0.114]) {
        const d = V(0, 0, dz)
        g.beam(A.clone().add(d), B.clone().add(d), 0.285, 0.048, dark)
      }
      g.beam(A, D, 0.054, 0.086, iron)
      g.beam(A, C, 0.07, 0.065, iron)
      g.beam(D, B, 0.07, 0.065, iron)
      g.detail = false
      if (k === 10) continue
      for (let t2 = 0; t2 < 4; t2++) {
        const q = z + t2 * 1.5
        if (t2 > 0) g.beam(arch(t, q), arch(e, q), 0.048, 0.052, iron)
        const broken = R() < (j < 10 ? 0.46 : 0.19)
        const a = arch(t, q, 0.03),
          b = arch(e, q, 0.03),
          c = arch(e, q + 1.5, 0.03),
          d = arch(t, q + 1.5, 0.03)
        const tint = [0x879a9c, 0xc5c5af, 0xb4c3bf, 0x8f9d96][Math.floor(R(0, 4))]
        if (!broken) g.quad(a, b, c, d, tint, PANE)
        else if (R() < 0.7) {
          const p = a.clone().lerp(b, R(0.1, 0.85)),
            u = a.clone().lerp(d, R(0.15, 0.95))
          g.face([a, p, u], p.clone().sub(a).cross(u.clone().sub(a)).normalize(), tint, PANE)
        }
      }
    }
    if (k !== 0 && k !== 10) column(g, 1.28, z, 7.55)
    if (k === 10) continue
    g.beam(V(1.28, 7.55, z), V(1.28, 7.55, z + 6), 0.23, 0.24, iron)
    g.beam(V(-11.8, 7.5, z), V(11.8, 7.5, z), 0.13, 0.17, iron)
    for (let j = -5; j <= 5; j++) {
      const x = 2 * j,
        top = 6.75 + 6.25 * Math.sqrt(1 - (x * x) / 132)
      g.beam(V(x, 7.5, z), V(x, top, z), 0.037, 0.037, dark)
    }
    for (const x of [-7, 7]) {
      g.beam(V(x, 6.05, z), V(x, 7.5, z), 0.024, 0.024, dark)
      g.post(x, 5.99, z, 0.31, 0.19, dark, undefined, 0.065)
      g.post(x, 5.86, z, 0.126, 0.14, 0xe3d6ae, BRASS)
    }
  }
}

function sides(g) {
  const R = random(seed + 682)
  for (const s of [-1, 1]) {
    const x = s * 12.15
    g.box(x, 0.32, -5, 0.36, 2.8, 60, 0xc2b4a4, BRICK, null, 2.5)
    g.box(x, 1.8, -5, 0.7, 0.18, 60, stone, WALL)
    g.box(x, 6.65, -5, 0.65, 0.43, 60, 0x796559, WALL)
    for (let i = 0; i < 10; i++) {
      const z = -31.5 + i * 6
      g.box(x, 3.1, z - 3, 0.85, 7.9, 1.024, 0xd8cfb9, BRICK, null, 2.5)
      for (const y of [1.76, 4.4, 6.15]) g.box(x, y, z - 3, 1.06, 0.23, 1.06, stone, WALL)
      const p = (u, y) => V(x, y, z + u)
      const rad = 2.51
      for (let j = 0; j < 18; j++) {
        const a = (j * pi) / 18,
          b = ((j + 1) * pi) / 18
        const A = p(rad * Math.cos(a), 4 + rad * Math.sin(a)),
          B = p(rad * Math.cos(b), 4 + rad * Math.sin(b))
        g.beam(A, B, 0.29, 0.26, stone, WALL)
        g.quad(A, B, p(rad * Math.cos(b), 6.65), p(rad * Math.cos(a), 6.65), 0xdac9ba, BRICK)
        if (j % 3 === 0) g.beam(A, p(0, 4), 0.066, 0.077, iron)
      }
      for (let j = -4; j <= 4; j++) g.beam(p(j * 0.55, 1.85), p(j * 0.55, 4), 0.055, 0.062, iron)
      g.beam(p(-2.54, 4), p(2.54, 4), 0.13, 0.14, iron)
      g.beam(p(-2.54, 2.9), p(2.54, 2.9), 0.045, 0.055, iron)
      // Keep fragments in individual frames. Most openings now look
      // through to the trees, including the west-facing fanlights.
      for (let j = -4; j < 4; j++) {
        for (const y of [1.875, 2.9]) {
          const u = j * 0.55,
            top = y === 2.9 ? 4 : 2.9
          const a = p(u, y),
            b = p(u + 0.55, y),
            c = p(u + 0.55, top),
            d = p(u, top)
          const tint = R() < 0.38 ? 0x99b0ae : 0xb6bcae
          const condition = R()
          if (condition < (s < 0 ? 0.21 : 0.04)) g.quad(a, b, c, d, tint, PANE)
          else if (condition < 0.53) {
            const point = a.clone().lerp(b, R(0.28, 1))
            const shard = a.clone().lerp(d, R(0.12, 0.81))
            const normal = V(-s, 0, 0)
            g.face([a, point, shard], normal, tint, PANE)
          }
        }
      }
    }
  }
}
function endwalls(g) {
  for (const z of [-34.5, 23.9]) {
    for (let j = -11; j <= 11; j++) {
      const h = 6.75 + 6.8 * Math.sqrt(1 - (j * j) / 144)
      g.box(j, (h + 6.45) / 2, z, 0.083, h - 6.45, 0.105, iron)
    }
    for (let y = 6.5; y < 13.6; y += 1.3)
      g.box(0, y, z, 23.9 * Math.sqrt(1 - Math.pow((y - 6.5) / 7.28, 2)), 0.09, 0.09, iron)
    g.box(0, 6.53, z, 24, 0.43, 0.54, iron)
  }
  g.box(0, 3.21, 24, 24.2, 6.5, 0.48, 0xcabeb0, BRICK, null, 2.5)
  for (let i = -3; i <= 3; i++) {
    const x = i * 3.32
    g.box(x, 1.89, 23.7, 2.88, 3.78, 0.34, stone, WALL)
    g.box(x, 1.72, 23.48, 2.5, 3.46, 0.16, 0x645644, WOOD)
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 0.462
      g.box(u, 2.19, 23.38, 0.413, 2.05, 0.075, 0x354343, M.GLASS)
      g.box(u, 0.58, 23.38, 0.377, 0.78, 0.08, 0x695036, WOOD)
    }
    for (const y of [1.13, 2.7, 3.35]) g.box(x, y, 23.31, 2.51, 0.08, 0.14, iron)
    for (const d of [-1, 1]) g.box(x + d * 1.31, 1.65, 23.4, 0.12, 3.3, 0.33, iron)
    if (i !== 0) {
      g.box(x, 1.1, 23.25, 2.64, 0.12, 0.51, 0x977758, WOOD)
      g.box(x, 3.65, 23.402, 2.01, 0.41, 0.114, iron)
      g.label(x, 3.65, 23.34, 1.98, 0.38, 10, pi)
      g.block(x, 23.35, 2.88, 0.7)
    }
  }
  g.box(0, 5.14, 23.49, 11.6, 1.35, 0.24, iron)
  g.label(0, 5.14, 23.36, 11.39, 1.19, 3, pi)
  for (const d of [-1, 1]) {
    g.box(d * 8.56, 5.12, 23.492, 3.61, 1.74, 0.24, iron)
    g.label(d * 8.56, 5.12, 23.36, 3.55, 1.68, 7, pi)
  }
}
export function hall(g) {
  foundation(g)
  roof(g)
  sides(g)
  endwalls(g)
}
