import { V, M, random } from './mesh.js'
import { iron, dark, rim } from './hall.js'
import { seed } from './layout.js'

function signals(g) {
  for (const s of [-1, 1]) {
    const x = s * 3.15,
      z = -44
    g.post(x, -1, z, 0.096, 6.4, iron)
    g.post(x, -1, z, 0.181, 0.89, dark, M.PAINT, 0.133)
    g.box(x, 4.86, z - 0.19, 0.55, 1.6, 0.17, dark)
    for (const y of [0.12, 2.13, 3.62, 4.04]) {
      g.post(x, y, z, 0.117, 0.063, rim, M.BRASS)
      g.box(x - 0.11, y, z - 0.16, 0.41, 0.052, 0.05, dark)
    }
    for (const dx of [-0.32, 0.01]) g.post(x + dx, -1, z - 0.18, 0.023, 5.1, dark)
    for (let j = 0; j < 17; j++) g.box(x - 0.155, -0.84 + j * 0.294, z - 0.18, 0.36, 0.026, 0.036, iron)
    for (const y of [4.37, 4.88, 5.38]) {
      const point = (d) => V(x, y, z + d)
      g.rod(point(-0.18), point(0.115), 0.256, dark, M.PAINT, 0.256, 20)
      g.rod(point(0.115), point(0.136), 0.173, y > 5 ? 0x812920 : 0x25322d, M.GLASS, 0.16, 20)
      g.ring(x, y, z + 0.145, 0.198, 0.198, 0.03, 0.032, rim, M.BRASS, 0, Math.PI * 2, 20)
      for (let i = 0; i < 12; i++) {
        const p = (j, d) =>
          V(x + 0.235 * Math.cos((j * Math.PI) / 12), y + 0.235 * Math.sin((j * Math.PI) / 12), z + d)
        g.quad(p(i, 0.09), p(i + 1, 0.09), p(i + 1, 0.37), p(i, 0.37), dark)
      }
    }
  }
}

export function approach(g) {
  signals(g)
  const R = random(seed + 518)
  const z = -60
  const stone = 0xa59581,
    brick = 0x998a79
  const archRadius = 5.81
  for (const s of [-1, 1]) {
    const x = 6.85 * s
    g.box(s * 20, 2.92, z, 14.68, 7.98, 5.18, brick, M.BRICK, null, 3.1)
    const curve = (i, d, r = 0) =>
      V(
        x + (archRadius + r) * Math.cos((Math.PI * i) / 28),
        2.07 + (3.93 + r) * Math.sin((Math.PI * i) / 28),
        z + d
      )
    for (let j = 0; j < 28; j++) {
      const a = curve(j, 2.6),
        b = curve(j + 1, 2.6)
      const top = (p) => V(p.x, 6.91, p.z)
      g.quad(a, b, top(b), top(a), brick, M.BRICK, 3.1)
      g.quad(a, b, curve(j + 1, -2.6), curve(j, -2.6), 0x574e46, M.BRICK, 2.7)
      const face = (i, r) => curve(i, 2.76, r)
      const ringColor = j === 13 || j === 14 ? 0xc9baa3 : j % 2 ? stone : 0x8a8073
      g.quad(
        face(j + 0.017, -0.06),
        face(j + 0.983, -0.06),
        face(j + 0.983, 0.46),
        face(j + 0.017, 0.46),
        ringColor,
        M.WALL,
        1.3
      )
      g.quad(face(j, -0.06), face(j + 1, -0.06), b, a, 0x7e7667, M.WALL, 1.3)
    }
    for (const u of [x - archRadius, x + archRadius]) {
      g.box(u, 2.05, z, 1.1, 0.24, 5.71, stone, M.WALL)
    }
  }
  g.box(0, 2.92, z, 2.08, 7.98, 5.19, brick, M.BRICK, null, 3.1)
  for (const x of [-13.31, 0, 13.31]) {
    g.box(x, 3, z + 2.6, 1.31, 8.15, 0.75, brick, M.BRICK)
    for (const y of [-0.13, 2.08, 6.23, 7.76]) g.box(x, y, z + 2.63, 1.66, 0.27, 1.04, stone, M.WALL)
    g.box(x, 7.44, z + 2.57, 1.37, 1.12, 0.87, brick, M.BRICK)
  }
  g.box(0, 6.94, z, 52, 0.34, 5.85, stone, M.WALL)
  g.box(0, 7.26, z + 2.57, 52, 0.43, 0.46, brick, M.BRICK)
  g.box(0, 7.496, z + 2.57, 52, 0.115, 0.63, stone, M.WALL)
  for (let j = -50; j <= 50; j++) g.box(0.462 * j, 7.94, z + 2.61, 0.052, 0.84, 0.054, dark)
  g.box(0, 8.38, z + 2.61, 47, 0.1, 0.11, dark)
  for (let i = 0; i < 61; i++) {
    const x = R(-18, 18),
      l = R(0.52, 3.48)
    g.card(x, 7.43 - l * 0.46, z + 3.17, R(0.47, 1.74), l, R(-0.23, 0.23), M.IVY, 0x92aa76, R(-0.29, 0.27))
    g.card(x, 7.38 + l * 0.15, z + 2.98, l * 0.83, l * 0.42, R(-1.2, 1.2), M.CROWN, 0x819651, l * 0.46)
  }
  for (const s of [-1, 1]) {
    for (const d of [-35, -51]) {
      const x = s * 11.84
      g.post(x, -1, d, 0.114, 8.22, 0x907b64, M.BARK, 0.082, 8)
      for (const y of [5.51, 6.61]) {
        g.box(x, y, d, 2.92, 0.123, 0.11, dark)
        for (const dx of [-1.21, -0.81, 0.81, 1.21]) {
          g.post(x + dx, y, d, 0.062, 0.26, 0xc3bba2, M.WALL, 0.086, 6)
          if (d === -51) continue
          const dz = 16
          const p = (t) => V(x + dx, y + 0.24 - 0.93 * Math.sin(t * Math.PI), d - t * dz)
          for (let i = 0; i < 12; i++) g.beam(p(i / 12), p((i + 1) / 12), 0.024, 0.024, dark)
        }
      }
    }
  }
}
