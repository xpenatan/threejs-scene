import { V, M } from './mesh.js'
import { iron, dark, rim, bays } from './hall.js'
const { BRASS, WOOD, PAINT } = M
const pi = Math.PI
function clock(g, x, z) {
  const y = 3.88
  const arm = (x1, y1, x2, y2, r) => g.rod(V(x1, y1, z), V(x2, y2, z), r, dark, BRASS, r, 10)
  arm(1.26, 4.41, x - 0.72, 4.41, 0.047)
  arm(x, 4.41, x, 4.14, 0.046)
  arm(1.22, 3.89, 0.69, 4.39, 0.038)
  g.ring(0.84, 4.213, z, 0.16, 0.16, 0.032, 0.044, rim, BRASS)
  g.ring(x - 0.45, 4.25, z, 0.142, 0.142, 0.026, 0.045, iron, BRASS)
  g.rod(V(x, y, z - 0.126), V(x, y, z + 0.126), 0.529, dark, BRASS, 0.529, 48)
  for (const s of [-1, 1]) {
    const d = z + s * 0.13
    g.ring(x, y, d, 0.502, 0.502, 0.054, 0.037, rim, BRASS, 0, 2 * pi, 56)
    g.ring(x, y, d, 0.466, 0.466, 0.018, 0.025, dark, BRASS, 0, 2 * pi, 56)
    g.label(x, y, d + s * 0.008, 0.941, 0.941, 0, s < 0 ? pi : 0)
  }
}
function bench(g, x, z, side) {
  g.block(x, z, 0.697, 2.21)
  for (let j = 0; j < 5; j++) {
    const a = (j - 2) * 0.096
    g.box(x + a, 0.458 + 0.63 * a * a, z, 0.085, 0.058, 2.19, 0xc19868, WOOD, 0, 1.34)
    g.box(x + side * (0.218 + j * 0.026), 0.58 + j * 0.103, z, 0.053, 0.092, 2.19, 0xb98a5a, WOOD, 0, 1.34)
  }
  for (const d of [-0.88, 0.88]) {
    const p = (u, y) => V(x + u * side, y, z + d)
    for (const a of [-1, 1]) {
      g.beam(p(a * 0.31, 0.035), p(a * 0.167, 0.405), 0.076, 0.075, dark)
      g.box(x + a * 0.31, 0.04, z + d, 0.144, 0.061, 0.117, iron)
    }
    g.ring(x, 0.257, z + d, 0.135, 0.135, 0.037, 0.052, iron, BRASS, 0, pi * 2, 12)
    g.beam(p(-0.27, 0.414), p(0.21, 0.414), 0.076, 0.077, dark)
    g.beam(p(0.18, 0.405), p(0.343, 1.074), 0.055, 0.074, dark)
    g.beam(p(0.29, 0.701), p(-0.19, 0.664), 0.043, 0.067, dark)
    g.beam(p(-0.19, 0.662), p(-0.162, 0.426), 0.046, 0.05, dark)
    g.ring(x + 0.326 * side, 1.06, z + d, 0.05, 0.05, 0.029, 0.039, iron, BRASS, 0, 2 * pi, 9)
    for (let j = 0; j < 5; j++)
      g.post(
        x + (j - 2) * 0.096,
        0.483 + 0.63 * Math.pow((j - 2) * 0.096, 2),
        z + d,
        0.01,
        0.009,
        rim,
        BRASS,
        0.009,
        6
      )
  }
}
function caseAt(g, x, z, y = 0) {
  if (y === 0) g.block(x, z, 0.71, 0.38)
  const box = (a, b, d, w, h, l, c, id = BRASS) => g.box(a + x, b + y, d + z, w, h, l, c, id)
  box(0, 0.183, 0, 0.67, 0.347, 0.322, 0x71452f, PAINT)
  box(0, 0.269, 0, 0.683, 0.016, 0.331, 0xba8d57)
  for (const t of [-1, 1]) {
    box(t * 0.243, 0.185, 0, 0.047, 0.366, 0.341, 0x402d22)
    box(t * 0.19, 0.26, 0.171, 0.057, 0.089, 0.021, rim)
    box(t * 0.19, 0.28, 0.187, 0.039, 0.027, 0.016, 0xe4b762)
    for (const a of [0.047, 0.322]) box(t * 0.309, a, 0, 0.077, 0.069, 0.334, 0x3b3025)
    box(t * 0.079, 0.396, 0, 0.022, 0.091, 0.028, rim)
  }
  box(0, 0.436, 0, 0.175, 0.033, 0.033, 0x493120)
  box(0, 0.187, 0.168, 0.131, 0.059, 0.017, rim)
  g.label(x - 0.087, y + 0.3, z + 0.167, 0.134, 0.067, 8)
}

export function furniture(g) {
  for (let i = 0; i < bays.length; i++) {
    const z = bays[i],
      x = 1.28
    if (z <= -34) continue
    g.block(x, z, 0.524, 0.524)
    if (i === 2 || i === 7 || i === 0) clock(g, -0.295, z)
    if (i % 2 === 0) {
      g.rod(V(x, 3.86, z), V(x + 1.13, 3.86, z), 0.027, iron)
      for (const d of [0.533, 0.963]) g.post(x + d, 3.67, z, 0.013, 0.194, dark)
      g.box(x + 0.75, 3.36, z, 0.647, 0.648, 0.068, dark)
      for (const d of [-1, 1]) g.label(x + 0.75, 3.36, z + d * 0.036, 0.627, 0.628, 1, d < 0 ? pi : 0)
    }
    if (i === 2 || i === 5 || i === 8) bench(g, 0.863, z - 1.47, 1)
    if (i === 4 || i === 9) bench(g, -1.17, z + 1.38, -1)
    if (i === 4 || i === 6) {
      for (const d of [-0.5, 0.5]) g.post(1.32 + d, 0, z + 1.4, 0.04, 2.39, iron)
      g.box(1.32, 1.57, z + 1.4, 1.24, 1.84, 0.1, iron)
      for (const side of [-1, 1]) {
        g.box(1.32 + side * 0.59, 1.57, z + 1.4, 0.024, 1.807, 0.134, rim, BRASS)
        g.box(1.32, 1.57 + side * 0.89, z + 1.4, 1.19, 0.024, 0.134, rim, BRASS)
        g.post(1.32 + side * 0.5, 0, z + 1.4, 0.071, 0.185, iron, PAINT, 0.055)
      }
      g.box(1.32, 2.503, z + 1.4, 1.282, 0.044, 0.212, dark)
      g.label(1.32, 1.57, z + 1.455, 1.15, 1.755, 2)
      g.label(1.32, 1.57, z + 1.345, 1.15, 1.755, 9, pi)
      g.block(1.32, z + 1.4, 1.27, 0.2)
    }
  }
  caseAt(g, 1.381, 8.191)
  caseAt(g, -1.167, -3.16, 0.499)
  caseAt(g, 5.659, 22.485)
  for (const d of [-1, 1]) {
    bench(g, d * 7.45, 19.81, d)
    for (let j = 0; j < 4; j++) {
      const x = d * (3.73 + j * 2.04)
      g.post(x, 0, 16.63, 0.059, 1.03, dark)
      g.post(x, 0.97, 16.63, 0.092, 0.12, rim, BRASS, 0.05)
      if (j < 3) g.box(x + d * 1.02, 0.906, 16.63, 2.04, 0.071, 0.061, iron)
    }
  }
  g.box(0, 0.504, -37.69, 5.89, 0.108, 0.126, iron)
  g.box(0, 1.012, -37.69, 5.89, 0.108, 0.126, iron)
  for (let i = -4; i <= 4; i++) g.post(i * 0.711, 0, -37.69, 0.043, 1.05, dark)
  g.box(0, 0.758, -37.646, 1.53, 0.519, 0.066, dark)
  g.label(0, 0.758, -37.61, 1.49, 0.483, 6)
}
