import { M, pi, patch, Workshop } from './geometry.js'
import { garden, plant } from './garden.js'
import { gym } from './gym.js'
import { pool, ladders, railOffset, railInset } from './layout.js'
const dark = 0x292b2c,
  metal = 0xd0d6db,
  white = 0xfffdfa,
  wood = 0xf2cd9e
export function bench(w, x, z, length, angle = 0, towels = false) {
  w.group([x, 0.09, z], [0, angle, 0], () => {
    w.solid(0, 0, length, 0.54)
    const num = Math.floor(length / 0.075)
    for (let i = 0; i < num; i++)
      w.box(
        [((i + 0.5) * length) / num - length / 2, 0.411, 0],
        [length / num - 0.008, 0.083, 0.55],
        wood,
        M.teak
      )
    for (let j = 0; j <= Math.ceil(length / 1.5); j++) {
      const px = (length - 0.38) * (j / Math.ceil(length / 1.5) - 0.5)
      for (const side of [-1, 1]) w.box([px, 0.186, 0.19 * side], [0.064, 0.37, 0.061], 0xc2aba2, M.teak)
      w.box([px, 0.34, 0], [0.073, 0.08, 0.55], 0x433f32)
    }
    if (towels) {
      for (let j = 0; j < 3; j++) {
        const px = length * 0.22 + 0.015 * Math.sin(j * 12)
        w.box([px, 0.5 + j * 0.084, 0.025], [0.54, 0.09, 0.406], white, M.towel, [0, 0.036 * j, 0], 0.04)
        w.box([px - 0.135, 0.499 + j * 0.084, 0.227], [0.032, 0.068, 0.005], 0x0c485c, M.towel)
      }
      towel(w, -length * 0.22, 0.46, 0.25, 0.432)
    }
  })
}
function towel(w, x, y, z, h) {
  const g = patch(36, 26, (u, v) => {
    const a = pi * Math.min(0.5, v * 4)
    const b = u - 0.5
    return [
      b * (0.5 - 0.21 * v) + 0.03 * Math.sin(4 * v),
      v * h + 0.035 * Math.sin(b * 6) * (1 - v) ** 5 + 0.02 * Math.sin(v * 31) * b,
      0.075 * Math.cos(a) + (0.026 * Math.sin(u * 18) + 0.016 * Math.sin(39 * u + v * 3)) * (0.96 - v * 0.57)
    ]
  })
  w.mesh(g, [x, y - h, z], white, M.towel)
}
function ladder(w, side, z) {
  const width = railOffset * 2
  // The uprights rake out into the water. The lowest rail turns back
  // to a padded foot against the tiled pool wall.
  const inset = (y) => railInset - 0.33 * y
  const tread = 0x1c333a
  w.group([pool.x * side, 0, z], [0, side < 0 ? 0 : pi, 0], () => {
    for (const s of [-1, 1]) {
      const d = s * railOffset
      w.solid(-0.16, d, 0.94, 0.068)
      w.lathe(
        [-0.604, 0.09, d],
        [
          [0.01, 0],
          [0.091, 0],
          [0.091, 0.011],
          [0.086, 0.017],
          [0.055, 0.029],
          [0.042, 0.043],
          [0.041, 0.079],
          [0.026, 0.081]
        ],
        metal,
        M.steel
      )
      w.hoop([-0.604, 0.098, d], 0.09, 0.004, dark, 0, [pi / 2, 0, 0], 32)
      for (const a of [0, (2 * pi) / 3, (4 * pi) / 3]) {
        const x = -0.604 + 0.073 * Math.cos(a),
          zz = d + 0.073 * Math.sin(a)
        w.rod([x, 0.107, zz], [x, 0.116, zz], 0.009, 0xa5aeaf, M.steel, 0.009, 6)
      }
      w.tube(
        [
          [-0.604, 0.14, d],
          [-0.604, 0.57, d],
          [-0.576, 0.774, d],
          [-0.438, 0.934, d],
          [-0.258, 0.984, d],
          [-0.068, 0.942, d],
          [0.066, 0.81, d],
          [0.121, 0.588, d],
          [0.179, 0.22, d],
          [railInset, 0, d],
          [inset(-0.49), -0.49, d],
          [inset(-0.945), -0.945, d],
          [0.578, -1.055, d],
          [0.539, -1.132, d],
          [0.425, -1.16, d],
          [0.05, -1.16, d]
        ],
        0.029,
        metal,
        M.steel,
        20,
        94
      )
      w.rod([0.004, -1.16, d], [0.082, -1.16, d], 0.062, tread, M.rubber, 0.038, 20)
      w.rod([0.067, -1.16, d], [0.096, -1.16, d], 0.04, metal, M.steel, 0.04, 24)
    }
    for (let j = 0; j < 4; j++) {
      const y = -0.068 - j * 0.285,
        x = inset(y)
      w.box([x, y, 0], [0.199, 0.056, width - 0.038], metal, M.steel, [], 0.012)
      w.box([x, y + 0.03, 0], [0.167, 0.013, width - 0.089], tread, M.rubber, [], 0.005)
      for (let i = -3; i <= 3; i++) {
        w.box([x + i * 0.021, y + 0.038, 0], [0.01, 0.005, width - 0.102], 0x526468, M.rubber)
      }
      for (const s of [-1, 1]) {
        const d = s * railOffset
        w.rod([x, y, s * (railOffset - 0.04)], [x, y, d + s * 0.025], 0.042, metal, M.steel, 0.042, 16)
        w.rod([x, y, d + s * 0.024], [x, y, d + s * 0.039], 0.02, 0xa8aeae, M.steel, 0.02, 6)
        w.rod([x + 0.097, y, d * 0.79], [x + 0.102, y, d * 0.79], 0.009, 0x465354, M.steel, 0.009, 10)
      }
    }
  })
}
function lamp(w, x, y, z) {
  w.box([x, y, z], [0.078, 0.43, 0.155], dark, M.steel)
  for (const sign of [-1, 1]) w.box([x, y + sign * 0.218, z], [0.074, 0.02, 0.143], 0xffc888, M.light)
}
function deck(w) {
  for (const side of [-1, 1]) {
    w.box([side * 5.85, -0.07, 0], [2.7, 0.32, 24], white, M.deck)
    w.box([0, -0.07, side * 10.5], [9, 0.32, 3], white, M.deck)
    w.box([side * 4.58, -0.7, 0], [0.16, 1.39, 18], 0x85d5d7, M.mosaic)
    w.box([0, -0.7, side * 9.08], [9, 1.4, 0.16], 0x85d5d7, M.mosaic)
    for (let j = 0; j < 18; j++) {
      w.box([side * 4.674, 0.072, j - 8.5], [0.36, 0.064, 0.995], 0xfff4e0, M.stone, [], 0.008)
      if (j >= 9) continue
      w.box([j - 4, 0.072, side * 9.174], [0.995, 0.064, 0.36], 0xfff4e0, M.stone, [], 0.008)
    }
    for (let k = 0; k < 6; k++) {
      w.box([side * (4.92 + k * 0.014), 0.091, 0], [0.007, 0.002, 18.98], 0x604f37)
      w.box([0, 0.091, side * (9.42 + k * 0.014)], [9.84, 0.002, 0.007], 0x604f37)
    }
  }
  w.box([0, -1.46, 0], [9, 0.12, 18], 0x64bcbe, M.mosaic)
  for (const [side, z] of ladders) ladder(w, side, z)
}
function roof(w) {
  for (let z = -12; z <= 12; z += 4) {
    w.box([-0.14, 5.74, z], [14.66, 0.64, 0.25], white, M.teak)
    w.box([-0.14, 5.444, z], [14.66, 0.084, 0.286], wood, M.teak)
    for (const x of [-6.97, 6.97]) {
      w.box([x, 5.7, z], [0.47, 0.72, 0.296], dark, M.steel)
      for (const a of [-0.115, 0.115])
        for (const b of [5.52, 5.88])
          w.rod([x + a, b, z - 0.165], [x + a, b, z + 0.165], 0.031, 0xc9baa2, M.steel, 0.031, 6)
    }
    w.box([-7.175, 2.79, z], [0.216, 5.63, 0.204], dark, M.steel)
    w.box([6.91, 2.35, z], [0.56, 4.66, 0.58], white, M.stone)
    w.solid(6.91, z, 0.56, 0.58)
    if (Math.abs(z) < 12) lamp(w, 6.596, 2.37, z)
  }
  for (const [x, width] of [
    [-4.99, 4.56],
    [4.79, 4.8]
  ]) {
    w.box([x, 6.25, 0], [width, 0.24, 24], 0x573b28)
    for (let j = 0; j < width / 0.102; j++)
      w.box([x - width / 2 + 0.053 + j * 0.102, 6.06, 0], [0.07, 0.15, 24], j % 3 ? white : wood, M.teak)
  }
  for (const x of [-2.71, 2.39]) w.box([x, 6.085, 0], [0.12, 0.28, 24], wood, M.teak)
  for (const x of [-2.6, -0.14, 2.3]) w.box([x, 6.16, 0], [0.056, 0.16, 24], dark, M.steel)
  for (let z = -11; z < 12; z += 1) w.box([-0.14, 6.16, z], [4.95, 0.079, 0.049], dark, M.steel)
  for (let z = -11; z < 12; z++) w.box([-7.19, 3.05, z], [0.078, 6.1, 0.052], dark, M.steel)
  for (const h of [0.155, 4.11, 5.62]) w.box([-7.16, h, 0], [0.147, 0.119, 24], dark, M.steel)
  w.box([6.91, 5.12, 0], [0.566, 1.982, 24], white, M.stone)
  w.box([6.91, 4.108, 0], [0.61, 0.05, 24], 0x907f66)
}
function ends(w) {
  w.box([0, 3, -12.13], [14.4, 6.25, 0.26], white, M.glaze)
  w.box([0, 3, 12.13], [14.4, 6.25, 0.26], white, M.stone)
  for (const z of [-11.97, 11.97]) w.box([0, 0.183, z], [14.4, 0.181, 0.06], 0xac8663, M.steel)
  w.sheet([0, 3.36, -11.936], 6.08, 1.52, 0)
  w.sheet([0, 3.307, -11.982], 6.08, 1.52, 1)
  w.rod([4.92, 3.48, -11.985], [4.92, 3.48, -11.843], 0.486, dark, 0, 0.486, 64)
  w.rod([4.92, 3.48, -11.842], [4.92, 3.48, -11.822], 0.446, 0xfff6df, 0, 0.446, 64)
  for (let i = 0; i < 60; i++) {
    const a = (pi * i) / 30
    w.box(
      [4.92 + 0.38 * Math.sin(a), 3.48 + 0.38 * Math.cos(a), -11.814],
      [i % 5 ? 0.008 : 0.026, i % 5 ? 0.033 : 0.085, 0.009],
      dark,
      0,
      [0, 0, -a]
    )
  }
  for (const [a, r] of [
    [-1.02, 0.135],
    [0.8, 0.178],
    [2.7, 0.205]
  ])
    w.box(
      [4.92 + r * Math.sin(a), 3.48 + r * Math.cos(a), -11.797 + r * 0.12],
      [a === 2.7 ? 0.009 : 0.028, r * 2, 0.009],
      a === 2.7 ? 0xe5512d : dark,
      0,
      [0, 0, -a]
    )
  w.rod([4.92, 3.48, -11.82], [4.92, 3.48, -11.745], 0.036, dark)
  bench(w, 0, -11.21, 5.2, 0, true)
  for (const sign of [-1, 1]) {
    w.box([sign * 4.72, 1.96, -11.955], [1.46, 0.185, 0.09], wood, M.teak)
    for (let j = -1; j <= 1; j++) {
      w.rod(
        [sign * 4.72 + j * 0.49, 1.96, -11.937],
        [sign * 4.72 + j * 0.49, 2, -11.801],
        0.024,
        metal,
        M.steel
      )
      if (j !== sign) towel(w, sign * 4.72 + j * 0.49, 2.02, -11.805, 1.05 + j * 0.12)
    }
    plant(w, sign * 5.85, -10.72, 3.34, 1.41)
    plant(w, sign * 5.43, 10.81, 2.76, 1.29)
  }
  for (const sign of [-1, 1]) {
    for (const x of [-3, 3]) {
      w.sheet([x, 0.106, 9.176 * sign], 0.701, 0.175, 5, [-pi / 2, 0, sign > 0 ? 0 : pi])
    }
  }
  // Timber-clad entrance and louvred changing-room doors.
  w.box([0, 2.22, 11.93], [6, 4.42, 0.15], 0x61462d, M.teak)
  for (let j = -30; j <= 30; j++) w.box([j * 0.098, 2.22, 11.806], [0.062, 4.42, 0.103], white, M.teak)
  w.box([0, 1.51, 11.727], [2.635, 2.89, 0.076], dark)
  for (const sign of [-1, 1]) {
    const x = sign * 0.612
    w.box([x, 1.48, 11.642], [1.21, 2.77, 0.123], 0x175458, M.glaze)
    for (let i = 0; i < 19; i++)
      w.box([x, 0.27 + i * 0.129, 11.555], [1.032, 0.083, 0.07], 0x235b57, 0, [0.38, 0, 0])
    w.rod([sign * 0.193, 1.06, 11.454], [sign * 0.193, 1.72, 11.454], 0.024, 0xffbf79, M.steel)
    for (const h of [1.11, 1.67])
      w.rod([sign * 0.193, h, 11.454], [sign * 0.193, h, 11.58], 0.02, metal, M.steel)
  }
  w.box([0, 3.471, 11.709], [2.94, 0.512, 0.091], 0x153c40)
  w.sheet([0, 3.471, 11.65], 3.19, 0.7975, 2, [0, pi, 0])
  w.solid(0, 11.8, 6, 0.6)
  for (const x of [-3.98, 3.98]) {
    w.hoop([x, 1.829, 11.81], 0.405, 0.105, 0xf85724, M.ring)
    w.box([x, 2.318, 11.898], [0.12, 0.126, 0.2], metal, M.steel)
  }
}
export function club() {
  const w = new Workshop()
  deck(w)
  roof(w)
  ends(w)
  for (const z of [-4, 3.8]) bench(w, -6.483, z, 3.61, pi / 2, true)
  for (const z of [-7.42, -0.43, 7.42]) plant(w, -6.38, z, z === 7.42 ? 1.48 : 2.19, 1.03)
  gym(w)
  garden(w)
  return w.finish()
}
