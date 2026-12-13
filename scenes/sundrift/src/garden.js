import { M, pi, tau, patch, V } from './geometry.js'
import { random } from '../../../engine/random.js'
import { seed } from './layout.js'
const { sin, cos, pow } = Math
const greens = [0x547620, 0x447225, 0x718e24, 0x34572a, 0x306035, 0x69893a, 0x276233, 0x60812d]

function birdOfParadise(w, r, height, spread, count) {
  for (let i = 0; i < count; i++) {
    const a = i * 2.4 + r(-0.3, 0.3),
      extent = (i + 0.5) / count
    const h = height * (1 - extent * 0.61) * r(0.88, 1.1),
      length = spread * (0.2 + extent) * r(0.77, 1.02)
    const width = r(0.112, 0.187) * Math.sqrt(height)
    const stem = [0, h * 0.44, length * 0.29],
      lean = r(-0.68, 0.68)
    w.group([0, 0, 0], [0, a, 0], () => {
      w.rod([0, -0.13, r(0.01, 0.16)], stem, 0.015, 0x7c913c, M.paint, 0.009, 6)
      const splits = Array.from({ length: 3 }, () => [r(0.2, 0.84), r() < 0.5 ? 1 : -1])
      const geo = patch(6, 26, (u, v) => {
        const t = u * 2 - 1
        let s = width * pow(sin(v * pi), 0.64) * (1 + 0.055 * sin(29 * v))
        for (const [at, side] of splits) if (side * t > 0.55 && Math.abs(at - v) < 0.02) s *= 0.31
        return [
          s * t + v * v * 0.13 * lean,
          stem[1] +
            h * 0.56 * v +
            sin(v * pi) * length * 0.32 +
            s * (0.29 * t * t + t * lean + 0.12 * sin(v * 24 + t)),
          stem[2] + length * v * 0.71
        ]
      })
      w.mesh(geo, [0, 0, 0], greens[Math.floor(r(0, greens.length))], M.leaf)
    })
  }
}

function palm(w, r, x, z, h, length, count) {
  const tx = x + r(-0.65, 0.65),
    tz = z + r(-0.6, 0.6)
  w.rod([x, -0.22, z], [tx, h, tz], h * 0.034, 0xd6c3ac, M.bark, h * 0.019)
  for (let i = 0; i < count; i++) {
    const l = length * r(0.69, 1.12),
      angle = 2.4 * i + r(-0.3, 0.3)
    const slope = 1 - (i / count) * 1.8
    const path = (u) => V(0, l * (sin(2.3 * u) * 0.48 + u * slope - 0.54 * u * u), u * l)
    w.group([tx, h, tz], [0, angle, 0], () => {
      const pts = Array.from({ length: 6 }, (_, k) => path(k / 5).toArray())
      w.tube(pts, 0.018, 0x77802d, 0, 4, 8)
      const blades = count > 10 ? 27 : 15
      const tint = greens[Math.floor(r(0, greens.length))]
      for (let j = 1; j <= blades; j++)
        for (const side of [-1, 1]) {
          const at = 0.058 + (0.925 * (j + r(-0.4, 0.4))) / blades
          const base = path(at),
            len = l * r(0.147, 0.282) * sin(pi * (at * 0.75 + 0.22)) ** 0.58
          const drop = r(0.59, 1.3),
            tip = r(0.2, 0.72)
          const g = patch(1, 4, (u, v) => {
            const t = (((u - 0.5) * l) / blades) * 1.28 * (1 - v ** 3)
            return [
              side * v * len,
              base.y + len * (0.34 * v - drop * v * v) + t * (slope - v),
              base.z + tip * len * v + t
            ]
          })
          w.mesh(g, [0, 0, 0], tint, M.leaf)
        }
    })
  }
}

export function plant(w, x, z, height, width, seedOffset = 0) {
  const r = random(seed + Math.floor(x * 100 + z * 53) + seedOffset)
  w.solid(x, z, 0.81, 0.81)
  w.group([x, 0.09, z], [0, r(0, tau), 0], () => {
    w.lathe(
      [0, 0, 0],
      [
        [0.01, 0],
        [0.28, 0],
        [0.32, 0.018],
        [0.418, 0.24],
        [0.432, 0.38],
        [0.409, 0.51],
        [0.36, 0.61],
        [0.355, 0.64],
        [0.324, 0.64],
        [0.32, 0.565]
      ],
      0xf0e0cf,
      M.pot
    )
    w.rod([0, 0.54, 0], [0, 0.577, 0], 0.33, 0x35221a)
    w.hoop([0, 0.638, 0], 0.34, 0.011, 0xf6ede0, M.stone, [pi / 2, 0, 0])
    w.group([0, 0.565, 0], [], () => birdOfParadise(w, r, height, width, 17))
  })
}

export function garden(w) {
  const r = random(seed)
  w.box([-14, -0.27, 0], [13, 0.3, 48], 0x647634)
  w.box([-18.8, 1.48, 0], [0.38, 3.4, 42], 0xdbcba4, M.stone)
  for (const z of [-17, 17]) w.box([-13, 1.9, z], [13, 4, 0.45], 0xd8cb9f, M.stone)
  for (let i = 0; i < 15; i++) {
    const z = -15 + i * 2.1 + r(-0.8, 0.8)
    palm(w, r, r(-17, -12.5), z, r(4.4, 10.8), r(2.6, 4), 12)
  }
  for (const [x, z, h] of [
    [-9.3, -9.8, 5.1],
    [-10, -4.8, 6.55],
    [-10.4, 2, 4.5],
    [-9.6, 10.2, 6.4]
  ]) {
    palm(w, r, x, z, h, 3.18, 14)
  }
  for (let i = 0; i < 42; i++) {
    const x = r(-15.4, -8.75),
      z = r(-14, 14)
    w.group([x, -0.1, z], [0, r(0, tau), 0], () => birdOfParadise(w, r, r(1.7, 4.12), r(1.1, 1.72), 11))
  }
  // Stagger the treetops beyond the courtyard parapet.
  for (let i = 0; i < 19; i++) {
    w.group([r(-20, -18.99), 2.1, i * 1.84 - 17], [0, r(0, tau), 0], () =>
      birdOfParadise(w, r, r(3.2, 6.4), 1.69, 9)
    )
  }
  for (let i = 0; i < 24; i++) {
    const z = -12 + i + r(-0.45, 0.45)
    palm(w, r, r(-9.2, -8.06), z, r(0.41, 1.08), r(0.8, 1.29), 7)
  }
}
