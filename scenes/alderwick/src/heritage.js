import { V, M, random } from './mesh.js'
import { iron, dark, rim, bays } from './hall.js'
import { seed } from './layout.js'

const pi = Math.PI
export function heritage(g) {
  const R = random(seed + 873)
  // Cast-iron bracing, ceramic insulators, telegraph cable and ceiling vents.
  for (let k = 0; k < bays.length - 1; k++) {
    const z = bays[k]
    for (const s of [-1, 1]) {
      for (let j = 0; j < 6; j++) {
        const x = 2.1 + j * 1.65
        g.beam(V(s * x, 7.51, z), V(s * (x + 0.825), 8.15, z), 0.051, 0.064, iron)
        g.beam(V(s * (x + 0.825), 8.15, z), V(s * (x + 1.65), 7.51, z), 0.051, 0.064, iron)
        g.beam(V(s * x, 8.15, z), V(s * (x + 1.65), 8.15, z), 0.083, 0.087, dark)
      }
      const x = s * 4.81
      g.post(x, 6.82, z, 0.026, 0.67, dark)
      for (let j = 0; j < 4; j++) g.post(x, 6.91 + j * 0.09, z, 0.091, 0.053, 0x827b6d, M.BRASS, 0.058, 8)
      const a = (i) => V(x, 6.86 - 0.412 * Math.sin((pi * i) / 9), z - (i * 6) / 9)
      if (k < 9) for (let j = 0; j < 9; j++) g.beam(a(j), a(j + 1), 0.026, 0.026, dark)
      for (let j = 0; j < 3; j++) g.box(11.69 * s, 6.38 + j * 0.15, z - 3, 0.56, 0.086, 6, dark)
      for (let j = 0; j < 18; j++) {
        g.box(s * 11.49, 6.19, z - j / 3, 0.38, 0.32, 0.157, 0x776854, M.WALL)
        g.post(s * 11.47, 1.83, z - j / 3, 0.027, 1.02, iron, undefined, 0.023, 6)
      }
      g.box(11.47 * s, 2.89, z - 3, 0.093, 0.094, 6, iron)
    }
  }
  // Broken radial fanlight facing the woods.
  for (const z of [-34.25, 23.49]) {
    for (let j = 1; j < 5; j++) g.ring(0, 6.62, z, 2.3 * j, 1.35 * j, 0.126, 0.11, iron, M.PAINT, 0, pi, 30)
    for (let j = 1; j < 23; j++) {
      const a = (pi * j) / 23
      g.beam(V(0, 6.62, z), V(11.64 * Math.cos(a), 6.62 + 6.74 * Math.sin(a), z), 0.051, 0.072, dark)
    }
  }
  for (let k = -3; k < 4; k++) {
    const x = k * 3.32
    g.box(x, 4.03, 23.36, 3.31, 0.189, 0.63, 0xbaaa8e, M.WALL)
    for (const s of [-1, 1]) {
      g.post(x + s * 1.497, 0, 23.34, 0.128, 4.08, iron, M.PAINT, 0.102)
      for (const y of [0.13, 0.66, 3.27, 3.69, 3.88])
        g.post(x + s * 1.497, y, 23.34, 0.155, 0.107, rim, M.BRASS)
    }
    if (k === 0) {
      for (const d of [-1, 1]) {
        g.box(d * 0.721, 1.67, 23.23, 1.39, 3.31, 0.155, 0x957658, M.WOOD)
        for (const y of [0.51, 2.624]) {
          g.box(d * 0.721, y, 23.144, 1.024, 0.836, 0.087, 0x674b39, M.WOOD)
          g.box(d * 0.721, y, 23.082, 0.937, 0.733, 0.073, 0x876446, M.WOOD)
        }
        g.box(d * 0.17, 1.52, 23.134, 0.146, 0.925, 0.044, 0x614427, M.BRASS)
        for (const y of [1.224, 1.857]) {
          g.rod(V(d * 0.17, y, 23.14), V(d * 0.17, y, 23.036), 0.058, rim, M.BRASS)
        }
        g.post(d * 0.17, 1.212, 23.031, 0.042, 0.674, rim, M.BRASS)
        g.box(d * 0.735, 0.116, 23.132, 1.289, 0.19, 0.048, rim, M.BRASS)
        for (const y of [1.06, 2.09]) g.box(d * 0.734, y, 23.133, 1.34, 0.045, 0.051, 0xa88965, M.WOOD)
      }
      g.box(0, 3.664, 23.376, 2.075, 0.508, 0.129, iron)
      g.label(0, 3.664, 23.306, 2.033, 0.462, 4, pi)
    } else if (k === -3 || k === 2) {
      for (let i = 0; i < 4; i++) {
        const y = 1.4 + 0.36 * i
        g.beam(
          V(x - 1.36, y, 23.155),
          V(x + 1.36, y + R(-0.49, 0.71), 23.155),
          0.172,
          0.105,
          0x9e805d,
          M.WOOD
        )
      }
    } else {
      for (let i = -8; i <= 8; i++) g.post(x + i * 0.144, 1.16, 23.23, 0.012, 1.53, iron, undefined, 0.012, 5)
      for (const y of [1.34, 1.71, 2.436]) g.box(x, y, 23.214, 2.42, 0.023, 0.031, iron)
      g.ring(x, 1.18, 23.173, 0.274, 0.29, 0.043, 0.043, rim, M.BRASS, 0, pi, 16)
    }
  }
  // Unattended luggage trolley by the ticket office.
  for (const [x, z] of [
    [-4.66, 19.92],
    [1.37, -25.9]
  ]) {
    g.block(x, z, 0.883, 1.66)
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) {
        const wheel = V(x + s * 0.394, 0.198, z + t * 0.624)
        g.rod(wheel, wheel.clone().add(V(0.086, 0, 0)), 0.198, dark, M.BRASS, 0.198, 22)
        g.rod(
          wheel.clone().add(V(-0.018, 0, 0)),
          wheel.clone().add(V(0.11, 0, 0)),
          0.106,
          rim,
          M.BRASS,
          0.106,
          16
        )
      }
      g.post(x + s * 0.399, 0.33, z + 0.79, 0.035, 1.03, iron)
    }
    g.box(x, 1.356, z + 0.79, 0.91, 0.082, 0.088, rim, M.WOOD)
    g.box(x, 0.385, z, 0.95, 0.109, 1.712, 0x8a734e, M.WOOD)
    for (let i = 0; i < 3; i++) {
      const dz = i === 0 ? -0.38 : 0.31
      const y = i < 2 ? 0.65 : 1.06
      g.box(x, y, z + dz, 0.736, 0.405, 0.602, [0x785134, 0x453326, 0x746449][i])
      for (const s of [-1, 1]) g.box(x + s * 0.244, y, z + dz, 0.069, 0.416, 0.616, 0x271c17, M.BRASS)
      g.label(x, y, z + dz + 0.306, 0.32, 0.16, 8)
      g.box(x, y + 0.221, z + dz, 0.163, 0.062, 0.059, rim, M.BRASS)
    }
  }
}
