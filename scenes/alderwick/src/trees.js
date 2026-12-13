import { V, M, random } from './mesh.js'
import { seed } from './layout.js'

const tau = Math.PI * 2
const radial = (angle, r, h) => V(Math.cos(angle) * r, h, Math.sin(angle) * r)
const up = V(0, 1, 0)

// Sweep a continuous ring along the centreline. Projecting the previous
// tangent onto each new ring avoids a sudden twist at a bend in the wood.
function stem(g, path, radii, sides, bark, phase) {
  let prev,
    tangent,
    v = phase
  const circumference = radii[0] * tau
  for (let j = 0; j < path.length; j++) {
    const p = path[j],
      prevP = path[Math.max(0, j - 1)]
    const axis = path[Math.min(path.length - 1, j + 1)].clone().sub(prevP).normalize()
    if (!tangent) tangent = Math.abs(axis.x) < 0.88 ? V(1, 0, 0) : V(0, 0, 1)
    tangent.addScaledVector(axis, -axis.dot(tangent)).normalize()
    const bitangent = axis.clone().cross(tangent)
    const ring = [],
      normals = []
    const t = v + p.distanceTo(prevP) * 1.24
    for (let k = 0; k < sides; k++) {
      const a = (tau * k) / sides
      const n = tangent.clone().multiplyScalar(Math.cos(a)).addScaledVector(bitangent, Math.sin(a))
      const flare = 1 + 0.094 * Math.sin(3 * a + phase + t * 0.73) + 0.048 * Math.cos(5 * a - t)
      ring.push(p.clone().addScaledVector(n, radii[j] * flare))
      normals.push(n)
    }
    if (prev)
      for (let k = 0; k < sides; k++) {
        const b = (k + 1) % sides
        const u = phase + (k * circumference) / sides,
          w = phase + ((k + 1) * circumference) / sides
        g.face(
          [prev.ring[k], prev.ring[b], ring[b], ring[k]],
          [prev.normals[k], prev.normals[b], normals[b], normals[k]],
          bark,
          M.BARK,
          [u, v, w, v, w, t, u, t]
        )
      }
    prev = { ring, normals }
    v = t
  }
}

const leafTints = [0xbbd5aa, 0xa2c7ab, 0xffe9ac, 0xd3e594, 0xc7e8bf, 0x95c997, 0x9bbe83]
// The cut stem of the birch scan lies at u=.467. Anchor that point at
// the twig, bow the leaf spray under its own weight and turn it in 3D.
function spray(g, root, angle, pitch, length, R, close) {
  const axis = radial(angle, Math.cos(pitch), Math.sin(pitch))
  const width = radial(angle + Math.PI / 2, 1, 0).applyAxisAngle(axis, R(-1.33, 1.33))
  const across = length * R(0.76, 1.23)
  const normal = width.clone().cross(axis)
  if (normal.y < 0) normal.negate()
  const tint = leafTints[Math.floor(R(0, leafTints.length))]
  const droop = R(0.11, 0.41)
  const curl = R(-0.29, 0.29)
  const steps = close ? 2 : 1
  let prior = []
  for (let j = 0; j <= steps; j++) {
    const f = j / steps
    const row = []
    for (let i = 0; i <= steps; i++) {
      const u = i / steps,
        d = u - 0.467
      const pos = root
        .clone()
        .addScaledVector(axis, length * f)
        .addScaledVector(width, across * d)
        .addScaledVector(normal, length * curl * d * d * f)
      pos.y -= length * droop * f * f
      const n = normal
        .clone()
        .addScaledVector(width, -2 * curl * d)
        .addScaledVector(axis, droop * (f - 0.5))
        .normalize()
      row.push({ pos, n, u, v: 1 - f })
      if (i && j) {
        const points = [prior[i - 1], prior[i], row[i], row[i - 1]]
        g.face(
          points.map((a) => a.pos),
          points.map((a) => a.n),
          tint,
          M.CROWN,
          points.flatMap((a) => [a.u, a.v])
        )
      }
    }
    prior = row
  }
}

export function tree(g, x, y, z, h, distant = false) {
  const R = random(seed + Math.round(9151 * x + 14387 * z + 8543 * h))
  const near = y === 0
  const base = V(x, y - 0.034, z)
  const bark = R() < 0.43 ? 0xcebfa8 : 0xb7ada2
  const phase = R(0, tau)
  const radius = Math.min(0.34, h * R(0.014, 0.019))
  const lean = radial(phase, h * R(0.036, 0.096), 0)
  const trunk = [],
    radii = []
  const levels = distant
    ? [0, 0.27, 0.43, 0.57, 0.73, 0.9]
    : [0, 0.03, 0.09, 0.18, 0.26, 0.33, 0.39, 0.46, 0.53, 0.6, 0.68, 0.76, 0.84, 0.91]
  for (const f of levels) {
    const p = base
      .clone()
      .addScaledVector(up, h * f)
      .addScaledVector(lean, f)
    p.add(radial(f * 9 + phase, Math.sin(f * 12) * h * 0.018, 0))
    trunk.push(p)
    radii.push(radius * (1.02 - 0.99 * f + 0.68 * Math.exp(-f * 37)))
  }
  stem(g, trunk, radii, near ? 16 : distant ? 5 : 8, bark, phase)
  if (near) {
    g.block(x, z, 0.27, 0.27)
    for (let i = 0; i < 7; i++) {
      const a = phase + (tau * i) / 7 + R(-0.22, 0.22)
      const len = radius * R(3.3, 8.4)
      const p = (angle, r, dh) => base.clone().add(radial(angle, len * r, dh))
      stem(
        g,
        [
          trunk[1],
          p(a, 0.23, 0.105),
          p(a + 0.15, 0.48, 0.061),
          p(a - 0.03, 0.81, 0.036),
          p(a + 0.22, 1, -0.022)
        ],
        [radius * 0.82, radius * 0.59, radius * 0.41, 0.019, 0.006],
        7,
        bark,
        a
      )
    }
  }
  const detail = g.detail
  g.detail = false
  const start = distant ? 1 : 5
  const branches = distant ? 7 : near ? 13 : 10
  for (let i = 0; i < branches; i++) {
    const f = i / (branches - 1)
    const index = start + Math.round(f * (trunk.length - 1 - start))
    const fork = trunk[index]
    const a = phase + i * 2.4 + R(-0.48, 0.48)
    const span = h * R(0.18, 0.314) * (1 - 0.74 * f * f)
    const rise = h * R(0.13, 0.28) * (1 - 0.78 * f)
    const bend = R(-0.55, 0.55)
    const point = (t, offset, dy) => fork.clone().add(radial(a + offset, t * span, dy * rise))
    const elbow = point(0.43, bend, R(0.09, 0.41))
    const tip = point(1, 0, 1)
    const r = radius * (1 - f * 0.75) * R(0.29, 0.51)
    const limb = distant
      ? [fork, elbow, tip]
      : [fork, point(0.21, bend * 0.55, 0.24), elbow, point(0.76, bend * 0.36, 0.66), tip]
    stem(
      g,
      limb,
      distant ? [r, r * 0.54, 0.006] : [r, r * 0.81, r * 0.64, r * 0.32, 0.006],
      near ? 7 : 4,
      bark,
      a
    )
    const len = h * (distant ? R(0.17, 0.25) : R(0.105, 0.157))
    if (distant) {
      for (let j = 0; j < 8; j++) {
        const origin = elbow.clone().lerp(tip, R(0.1, 1))
        spray(g, origin, a + R(-2.3, 2.3), R(-0.32, 1.56), len * R(0.74, 1.2), R, false)
      }
      continue
    }
    g.detail = true
    for (let j = 0; j < (near ? 6 : 4); j++) {
      const slot = (j % 3) + 1
      const origin = limb[slot].clone().lerp(limb[slot + 1], R(0.12, 0.94))
      const angle = a + (j % 2 ? 1 : -1) * R(0.45, 1.86)
      const end = origin.clone().add(radial(angle, len * R(0.31, 0.89), len * R(0.09, 0.93)))
      const mid = origin
        .clone()
        .lerp(end, 0.49)
        .add(radial(angle + 0.89, len * 0.135, -len * 0.088))
      const thickness = Math.min(r * 0.57, 0.016)
      stem(g, [origin, mid, end], [thickness, thickness * 0.72, 0.0031], 4, bark, angle)
      spray(g, mid, angle + R(-1.4, 1.4), R(-0.36, 1.18), len * R(0.62, 0.96), R, near)
      spray(g, end, angle + R(-0.85, 0.85), R(0.08, 1.64), len * R(0.63, 1.13), R, near)
      spray(g, end, angle + R(1.18, 3.76), R(-0.5, 1.38), len * R(0.55, 1.07), R, near)
    }
    spray(g, tip, a, R(0.45, 1.55), len, R, near)
    g.detail = false
  }
  g.detail = detail
}
