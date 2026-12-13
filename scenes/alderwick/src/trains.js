import { V, M, random } from './mesh.js'
import { seed } from './layout.js'

const red = 0x8b2b24,
  white = 0xe5d4ac,
  steel = 0x464944,
  black = 0x201f1c,
  trim = 0xa08058
const { PAINT, GLASS, BRASS } = M
const pi = Math.PI

function car(g, x, z, paint, cab, index) {
  const L = 15.8,
    w = 1.62
  const P = (u, y, d) => V(x + u, y, z + d)
  const box = (u, y, d, a, b, l, c, id = PAINT) => g.box(x + u, y, z + d, a, b, l, c, id)
  const rod = (u, y, d, r, len, c, id = BRASS, t = r) => g.rod(P(u, y, d), P(u, y, d + len), r, c, id, t, 24)
  const lens = (x, y, d, r, c) => {
    const point = (a, t) =>
      P(x + r * Math.sin(a) * Math.cos(t), y + r * Math.sin(a) * Math.sin(t), d + r * 0.349 * Math.cos(a))
    const normal = (a, t) =>
      V(0.49 * Math.sin(a) * Math.cos(t), 0.49 * Math.sin(a) * Math.sin(t), Math.cos(a)).normalize()
    for (let j = 0; j < 5; j++)
      for (let k = 0; k < 24; k++) {
        const a = 0.001 + j * 0.305,
          b = a + 0.305,
          t = (k * pi) / 12,
          u = ((k + 1) * pi) / 12
        const ps = [point(a, t), point(b, t), point(b, u), point(a, u)]
        const ns = [normal(a, t), normal(b, t), normal(b, u), normal(a, u)]
        g.face(
          ps,
          ns,
          c,
          GLASS,
          ps.flatMap((p) => [p.x, -p.y])
        )
      }
  }
  const bar = (a, b, r, c = steel) => g.rod(P(...a), P(...b), r, c, BRASS, r, 7, false)
  const bands = [
    [-0.48, -0.18, steel],
    [-0.18, 1.05, paint],
    [1.05, 2.46, white],
    [2.46, 2.52, trim]
  ]
  // A quarter-circle wraps each corner of the car into the side panels.
  for (const [y, h, c] of bands) {
    const rim = []
    for (const s of [-1, 1]) {
      const row = []
      for (let j = 0; j <= 7; j++) {
        const t = (j * pi) / 14
        row.push([s * (1.3 + 0.32 * Math.sin(t)), 0.32 * (Math.cos(t) - 1)])
      }
      row.push([s * w, -L])
      if (s < 0) row.reverse()
      rim.push(...row)
    }
    for (let i = 1; i < rim.length; i++) {
      const [a, d] = rim[i - 1],
        [b, e] = rim[i]
      g.quad(P(a, y, d), P(b, y, e), P(b, h, e), P(a, h, d), c, PAINT, 2.28)
    }
    g.quad(P(w, y, -L), P(-w, y, -L), P(-w, h, -L), P(w, h, -L), c)
  }
  // Barrel roof with rounded eaves and a rolled front lip.
  const roof = (i, t) => {
    const a = (pi * i) / 24
    return P(
      (1.63 - 0.23 * (1 - Math.cos(t))) * Math.cos(a),
      2.5 + (0.76 - 0.27 * (1 - Math.cos(t))) * Math.sin(a),
      -0.24 + 0.25 * Math.sin(t)
    )
  }
  function cap(a, b, sign, color) {
    const low = (p) => V(p.x, 2.5, p.z)
    const face = [a, b]
    if (b.y > 2.5) face.push(low(b))
    if (a.y > 2.5) face.push(low(a))
    g.face(
      face,
      V(0, 0, sign),
      color,
      PAINT,
      face.flatMap((p) => [p.x * 0.5, -p.y * 0.5])
    )
  }
  for (let i = 0; i < 24; i++) {
    const a = roof(i, 0),
      b = roof(i + 1, 0)
    const back = (p) => V(p.x, p.y, z - L)
    g.quad(a, b, back(b), back(a), 0x685e50, PAINT, 2.4)
    for (let j = 0; j < 5; j++) {
      const t = (j * pi) / 10,
        k = t + pi / 10
      g.quad(roof(i, t), roof(i + 1, t), roof(i + 1, k), roof(i, k), 0x837761)
    }
    const u = roof(i, pi / 2),
      v = roof(i + 1, pi / 2)
    cap(v, u, 1, 0x797064)
    cap(back(a), back(b), -1, 0x564d43)
  }
  box(0, -0.46, -L / 2, 2.86, 0.32, L - 0.18, black)
  box(0, 1.04, -L - 0.19, 2.7, 2.72, 0.36, black)
  g.detail = true
  const R = random(seed + index * 35)
  for (const s of [-1, 1]) {
    for (const y of [-0.16, 0.93, 1.064, 2.46]) {
      const col = y === 0.93 ? trim : y > 1 ? white : steel
      box(s * 1.628, y, -L / 2 - 0.16, 0.04, y === 1.064 ? 0.064 : 0.036, L - 0.32, col, BRASS)
      box(s * 0.65, y, 0.011, 1.305, 0.048, 0.038, col, BRASS)
      for (let j = 0; j < 7; j++) {
        const p = (i) => [
          s * (1.3 + 0.329 * Math.sin((i * pi) / 14)),
          y,
          -0.32 + 0.33 * Math.cos((i * pi) / 14)
        ]
        bar(p(j), p(j + 1), 0.018, col)
      }
    }
    for (let j = 0; j <= 10; j++) {
      const d = -0.97 - j * 1.384,
        door = j === 1 || j === 9
      if (door) {
        box(s * 1.646, 1.15, d, 0.044, 2.53, 1.19, black)
        for (const a of [-1, 1]) {
          box(s * 1.668, 1.15, d + a * 0.285, 0.033, 2.49, 0.549, paint)
          box(s * 1.688, 1.72, d + a * 0.285, 0.037, 0.96, 0.439, trim, BRASS)
          box(s * 1.709, 1.72, d + a * 0.285, 0.027, 0.89, 0.377, 0x243338, GLASS)
          bar([s * 1.744, 0.77, d + a * 0.42], [s * 1.744, 1.19, d + a * 0.42], 0.022, trim)
        }
        box(s * 1.707, -0.115, d, 0.23, 0.073, 1.34, steel)
        continue
      }
      box(s * 1.629, 1.77, d, 0.047, 1.128, 1.136, trim, BRASS)
      box(s * 1.656, 1.77, d, 0.03, 1.063, 1.081, black, BRASS)
      box(s * 1.676, 1.77, d, 0.019, 0.988, 1.009, R() < 0.145 ? 0x0f1311 : 0x475856, GLASS)
      box(s * 1.689, 1.96, d, 0.036, 0.045, 1.03, trim, BRASS)
      box(s * 1.69, 1.211, d, 0.084, 0.04, 1.156, trim, BRASS)
      box(s * 1.625, 1.04, d - 0.65, 0.026, 2.72, 0.029, trim)
      for (const sign of [-1, 1]) {
        box(s * 1.695, 1.739, d + sign * 0.539, 0.037, 1.04, 0.037, trim, BRASS)
        box(s * 1.636, 0.362, d + sign * 0.492, 0.036, 0.737, 0.019, trim)
        box(s * 1.636, 0.362 + sign * 0.368, d, 0.036, 0.019, 1.01, trim)
      }
      if (j === 0 || j === 8) {
        box(s * 1.641, 0.55, d, 0.048, 0.284, 0.663, trim, BRASS)
        g.label(x + s * 1.668, 0.55, z + d, 0.63, 0.25, 11, (s * pi) / 2)
      }
    }
    for (const d of [-2, -3.42, -12.6, -14.02]) {
      g.rod(P(s * 0.51, -0.49, d), P(s * 0.914, -0.49, d), 0.41, black, BRASS, 0.41, 16)
      box(s * 1.18, -0.43, d, 0.37, 0.53, 1.1, steel)
      g.rod(P(s * 1.32, -0.47, d), P(s * 1.435, -0.47, d), 0.173, trim)
    }
  }
  for (let j = 0; j < 5; j++) {
    const d = -3.2 - j * 2.2
    box(0, 3.29, d, 1.15, 0.21, 1.32, steel)
    for (let i = 0; i < 8; i++) box(0, 3.39, d - 0.49 + i * 0.14, 0.95, 0.075, 0.041, black)
  }
  if (cab) {
    for (const s of [-1, 1]) {
      const u = s * 0.664
      // Nested rounded rectangles for the brass bezels, seals and glazing.
      for (const [d, w, h, r, c, id] of [
        [0.024, 1.265, 1.135, 0.151, trim, BRASS],
        [0.033, 1.203, 1.073, 0.128, black, BRASS],
        [0.04, 1.143, 1.012, 0.116, 0x445153, GLASS]
      ]) {
        const loop = []
        for (let j = 0; j < 4; j++)
          for (let k = 0; k <= 6; k++) {
            const t = ((j + k / 6) * pi) / 2
            loop.push(
              P(
                u + Math.sign(Math.cos(((j + 0.5) * pi) / 2)) * (w / 2 - r) + r * Math.cos(t),
                1.774 + Math.sign(Math.sin(((j + 0.5) * pi) / 2)) * (h / 2 - r) + r * Math.sin(t),
                d
              )
            )
          }
        for (let j = 0; j < loop.length; j++) {
          const a = loop[j],
            b = loop[(j + 1) % loop.length]
          g.face([a, b, P(u, 1.774, d)], V(0, 0, 1), c, id, [a.x, -a.y, b.x, -b.y, x + u, -1.774])
          if (id === GLASS) g.rod(a, b, 0.018, trim, BRASS, 0.018, 6, false)
        }
      }
      bar([u - 0.34, 1.207, 0.103], [u + 0.06, 1.82, 0.117], 0.014, black)
      bar([u - 0.102, 1.43, 0.106], [u + 0.302, 2.175, 0.106], 0.022, black)
      rod(u - 0.34, 1.206, 0.04, 0.041, 0.07, trim)
      const v = s * 1.07
      for (const [y, r] of [
        [0.423, 0.196],
        [0.041, 0.086]
      ]) {
        rod(v, y, 0.005, r + 0.045, 0.08, black)
        rod(v, y, 0.068, r + 0.029, 0.055, trim)
        rod(v, y, 0.124, r, 0.014, black)
        lens(v, y, 0.139, r * 0.881, y > 0.1 ? 0xb5ae97 : 0x932723)
        rod(v - 0.019, y + 0.023, 0.139 + 0.303 * r, r * 0.135, 0.003, 0xe9d9af)
      }
      box(s * 0.963, -0.325, 0.142, 0.534, 0.33, 0.25, black)
      box(s * 0.963, -0.325, 0.285, 0.61, 0.41, 0.117, steel)
      for (let j = 0; j < 20; j++)
        rod(s * (j * 0.065 + 0.027), j % 2 ? 2.422 : 1.118, 0.011, 0.014, 0.017, 0x977754)
      for (let j = 0; j < 9; j++) rod(s * 1.315, -0.11 + j * 0.124, 0.006, 0.011, 0.014, trim)
      bar([s * 0.5, -0.23, 0.11], [s * 0.57, -0.59, 0.39], 0.053, black)
      bar([s * 0.57, -0.59, 0.39], [s * 0.33, -0.74, 0.51], 0.052, black)
      // Folded pantograph and conductor rails.
      bar([s * 0.67, 3.18, -0.81], [s * 0.67, 3.42, -0.81], 0.04)
      bar([s * 0.67, 3.42, -0.81], [s * 0.67, 3.99, -2.17], 0.036, trim)
      bar([s * 0.67, 3.99, -2.17], [s * 0.67, 3.72, -0.47], 0.032, trim)
      bar([s * 0.67, 3.72, -0.47], [s * 0.99, 3.75, -0.47], 0.027, trim)
      bar([s * 0.99, 3.75, -0.47], [s * 1.15, 3.64, -0.47], 0.027, trim)
    }
    bar([-0.88, 3.74, -0.47], [0.88, 3.74, -0.47], 0.03, trim)
    rod(0, 2.83, -0.13, 0.247, 0.24, steel)
    rod(0, 2.83, 0.075, 0.216, 0.091, trim)
    lens(0, 2.83, 0.166, 0.182, 0xbfb295)
    box(0, -0.255, 0.157, 0.655, 0.521, 0.297, black)
    box(0, -0.269, 0.43, 0.262, 0.31, 0.37, trim, BRASS)
    box(-0.064, -0.267, 0.661, 0.358, 0.389, 0.16, steel, BRASS)
    rod(-0.09, -0.25, 0.74, 0.084, 0.033, black)
    box(0, 0.637, 0.029, 0.782, 0.257, 0.063, trim, BRASS)
    g.label(x, 0.637, z + 0.063, 0.749, 0.216, 5)
    for (const s of [-1, 1]) {
      bar([s * 0.406, 0.632, 0.058], [s * 0.71, 0.81, 0.058], 0.018, trim)
      bar([s * 1.377, 0.114, 0.038], [s * 1.377, 0.854, 0.038], 0.013, trim)
      for (const y of [0.114, 0.854]) bar([s * 1.377, y, -0.052], [s * 1.377, y, 0.045], 0.021, trim)
      for (const y of [0.028, 0.19, 0.352, 0.515, 0.674, 0.853]) {
        for (const u of [1.272, 0.805]) rod(s * u, y, 0.013, 0.016, 0.019, trim)
      }
      for (let j = 0; j < 8; j++) box(s * 0.704, 2.636 + j * 0.041, -0.011, 0.48, 0.023, 0.068, black)
    }
  }
  g.detail = false
}

export function rollingStock(g) {
  for (let i = 0; i < 3; i++) {
    car(g, -4.83, 8.44 - i * 16.32, red, i === 0, i)
    car(g, 9.14, 12.68 - i * 16.32, 0x76332e, i === 0, i + 3)
  }
}
