import { MathUtils, Quaternion, Vector3 } from 'three'
import { pool, ladders, railOffset, railInset } from './layout.js'

const { clamp } = MathUtils
const { sin, cos } = Math
// Approximate inverse moment of inertia around the vertical, in units of 1/(mass * radius²).
const yawFactor = 1.4
// The spring rates include the inertia of the water moving with the hull.
// Spheres have no preferred up direction.
const profiles = {
  shark: { radius: 1.046, lift: 0.121, mass: 3.6, heave: 7.4, righting: 5.8 },
  ring: { radius: 0.633, lift: 0.055, mass: 1.8, heave: 8.8, righting: 7.4 },
  duck: { radius: 0.244, lift: 0.026, mass: 0.48, heave: 11.6, righting: 8.5 },
  ball: { radius: 1, lift: 0.505, mass: 1, heave: 9.7, righting: 0 }
}
// Waterline sections in local space, from the tail to the snout and fins.
// A single swept radius is useful for rejection but leaves a large gap
// at the sides of a long inflatable.
const sharkSections = [
  [-0.831, 0.206, 0, 0.184],
  [-0.806, -0.127, 0, 0.194],
  [-0.562, 0, 0, 0.195],
  [-0.316, 0, 0, 0.244],
  [-0.018, 0, 0, 0.316],
  [0.293, 0, 0, 0.343],
  [0.557, 0, 0, 0.288],
  [0.714, 0, 0, 0.182],
  [-0.168, -0.093, 0.477, 0.205],
  [-0.168, -0.093, -0.477, 0.205]
]
const centered = [{ x: 0, z: 0 }]
const fixed = { vx: 0, vz: 0, invMass: 0 }
const posts = ladders.flatMap(([side, z]) =>
  [-railOffset, railOffset].map((offset) => ({
    x: side * (pool.x - railInset),
    z: z + offset,
    r: 0.041,
    ...fixed
  }))
)
const delta = new Quaternion(),
  up = new Vector3(),
  normal = new Vector3(),
  offset = new Vector3()
function projectHull(hull, q) {
  if (!hull) return
  for (const part of hull) {
    offset.copy(part.center).applyQuaternion(q)
    part.x = offset.x
    part.z = offset.z
  }
}
export function floatBody(kind, x, z, scale, yaw, index) {
  const profile = profiles[kind]
  const r = scale * profile.radius
  const size = kind === 'ball' ? r / 0.32 : scale
  const orientation = new Quaternion().setFromAxisAngle(up.set(0, 1, 0), yaw)
  if (kind === 'ball') orientation.multiply(delta.setFromAxisAngle(up.set(1, 0, 0), 1.03 + index * 1.31))
  const rest = profile.lift * scale
  const hull =
    kind === 'shark'
      ? sharkSections.map(([x, y, z, r]) => ({
          center: new Vector3(x, y, z).multiplyScalar(scale),
          r: r * scale,
          x: 0,
          z: 0
        }))
      : null
  projectHull(hull, orientation)
  return {
    kind,
    scale,
    x,
    z,
    r,
    rest,
    y: rest,
    vx: 0,
    vy: 0,
    vz: 0,
    orientation,
    hull,
    omega: new Vector3(),
    invMass: 1 / (profile.mass * size * size),
    heave: profile.heave / Math.sqrt(size),
    righting: profile.righting,
    wake: 0
  }
}

// A force applied above the waterline also pitches the hull. The signed
// offset across the line of impact determines clockwise vs counterclockwise.
function impulse(b, dx, dz, moment, dip) {
  const speed = Math.hypot(dx, dz)
  const roll = b.righting ? 0.84 : 0.79 / b.r
  b.vx += dx
  b.vz += dz
  b.vy = Math.max(-1.64, b.vy - dip * speed)
  b.omega.x += dz * roll
  b.omega.z -= dx * roll
  b.omega.y += (yawFactor * moment) / (b.r * b.r)
  b.omega.clampLength(0, b.righting ? 4.4 : 12)
  b.wake = Math.min(1, b.wake + 0.66 * speed)
}
export function push(b, x, z, lever, down) {
  const speed = clamp(2.28 * Math.pow(b.invMass, 0.12), 1.72, 2.8)
  // On asymmetric inflatables the centre of mass sits forward of the midpoint.
  if (b.kind === 'shark' || b.kind === 'duck') {
    const forward = up.set(1, 0, 0).applyQuaternion(b.orientation)
    lever += 0.17 * b.r * (z * forward.x - x * forward.z)
  }
  impulse(b, x * speed, z * speed, speed * clamp(lever, -b.r, b.r), 0.45 + 0.33 * down)
  const limit = Math.max(1, Math.hypot(b.vx, b.vz) / 3.6)
  b.vx /= limit
  b.vz /= limit
}

function advance(b, t, dt) {
  const { x, z, omega } = b
  const a = 1.62 * x + 0.83 * z - 2.52 * t,
    c = 2.14 * z - 0.78 * x - 3.61 * t,
    e = 2.91 * x - 1.92 * z - 4.9 * t
  const swell = 0.021 * sin(a) + 0.014 * sin(c) + 0.009 * sin(e)
  const rate = b.heave
  // Downward acceleration cannot exceed free fall once the hull clears the surface.
  const buoyancy = rate * rate * (b.rest + swell - b.y) - 0.52 * rate * b.vy
  b.vy += Math.max(-9.81, buoyancy) * dt
  b.y += b.vy * dt

  const drag = Math.exp(-0.82 * dt)
  b.vx = (b.vx + 0.049 * dt * sin(0.72 * z - 0.52 * t)) * drag
  b.vz = (b.vz + 0.052 * dt * cos(0.93 * x + 0.34 * t)) * drag
  b.x += b.vx * dt
  b.z += b.vz * dt
  // The current turns floating bodies without pulling them back to their spawn yaw.
  const eddy = 0.174 * cos(0.78 * x + 0.39 * z + 0.116 * t) + 0.093 * sin(0.67 * z - 0.34 * x - 0.211 * t)
  omega.y += (eddy - omega.y) * dt * 0.88
  if (b.righting) {
    // Tilt toward the normal of the travelling swell. Restore only the
    // horizontal axes, leaving angular momentum around the vertical free.
    normal
      .set(
        -0.034 * cos(a) + 0.011 * cos(c) - 0.026 * cos(e),
        1,
        -0.017 * cos(a) - 0.03 * cos(c) + 0.017 * cos(e)
      )
      .normalize()
    up.set(0, 1, 0).applyQuaternion(b.orientation).cross(normal)
    const w = b.righting
    omega.x += (up.x * w * w - 0.55 * w * omega.x) * dt
    omega.z += (up.z * w * w - 0.55 * w * omega.z) * dt
  } else {
    // Tangential water drag rolls a beach ball along its direction of travel.
    omega.x += ((0.7 * b.vz) / b.r + 0.19 * cos(c * 0.29) - omega.x) * dt * 1.36
    omega.z += ((-0.7 * b.vx) / b.r + 0.17 * sin(a * 0.37) - omega.z) * dt * 1.36
  }
  delta.set(0.5 * dt * omega.x, 0.5 * dt * omega.y, 0.5 * dt * omega.z, 1)
  b.orientation.premultiply(delta).normalize()
  projectHull(b.hull, b.orientation)
  b.wake *= Math.exp(-2.3 * dt)
}

// Resolve a contact with the normal pointing from A to B. The angular
// velocity at the contact and the moment arm both matter when a nose
// or tail grazes another object. Fixed colliders have zero inverse mass.
function contact(a, b, nx, nz, depth, ax, az, bx, bz) {
  const sum = a.invMass + b.invMass
  if (a.invMass) {
    a.x -= (nx * depth * a.invMass) / sum
    a.z -= (nz * depth * a.invMass) / sum
  }
  b.x += (nx * depth * b.invMass) / sum
  b.z += (nz * depth * b.invMass) / sum

  const spin = a.omega?.y ?? 0
  const vx = a.vx + spin * az - b.vx - b.omega.y * bz
  const vz = a.vz - spin * ax - b.vz + b.omega.y * bx
  const approach = vx * nx + vz * nz
  if (approach <= 0) return
  const armA = a.invMass ? (az * nx - ax * nz) / a.r : 0
  const armB = (bz * nx - bx * nz) / b.r
  const inertia = sum + yawFactor * (a.invMass * armA * armA + b.invMass * armB * armB)
  const impact = (1.48 * approach) / inertia
  const tangent = clamp((0.24 * (vz * nx - vx * nz)) / sum, -0.32 * impact, 0.32 * impact)
  const ix = impact * nx - tangent * nz,
    iz = impact * nz + tangent * nx
  if (a.invMass) impulse(a, -ix * a.invMass, -iz * a.invMass, (ax * iz - az * ix) * a.invMass, 0.27)
  impulse(b, ix * b.invMass, iz * b.invMass, (bz * ix - bx * iz) * b.invMass, 0.27)
}

function separate(a, b) {
  const dx = b.x - a.x,
    dz = b.z - a.z,
    r = a.r + b.r
  if (dx * dx + dz * dz >= r * r) return
  // Solve only the deepest contact per pass so overlapping sections
  // of one hull cannot apply the same impact more than once.
  let depth = 0,
    nx,
    nz,
    ax,
    az,
    bx,
    bz
  for (const u of a.hull ?? centered) {
    for (const v of b.hull ?? centered) {
      const x = dx + v.x - u.x,
        z = dz + v.z - u.z
      const ra = u.r ?? a.r,
        rb = v.r ?? b.r
      if (x * x + z * z >= (ra + rb) * (ra + rb)) continue
      const d = Math.hypot(x, z)
      if (ra + rb - d <= depth) continue
      depth = ra + rb - d
      nx = d ? x / d : 1
      nz = d ? z / d : 0
      ax = u.x + nx * ra
      az = u.z + nz * ra
      bx = v.x - nx * rb
      bz = v.z - nz * rb
    }
  }
  if (depth) contact(a, b, nx, nz, depth, ax, az, bx, bz)
}

function wall(b, axis) {
  const limit = pool[axis] - 0.035
  if (Math.abs(b[axis]) + b.r <= limit) return
  const n = -Math.sign(b[axis])
  const nx = axis === 'x' ? n : 0,
    nz = axis === 'z' ? n : 0
  let depth = 0,
    bx,
    bz
  for (const part of b.hull ?? centered) {
    const r = part.r ?? b.r
    const overlap = Math.abs(b[axis] + part[axis]) + r - limit
    if (overlap <= depth) continue
    depth = overlap
    bx = part.x - nx * r
    bz = part.z - nz * r
  }
  if (depth) contact(fixed, b, nx, nz, depth, 0, 0, bx, bz)
}

export function simulate(bodies, time, dt, swimmer) {
  // Short substeps also keep fast pushes from skipping smaller toys.
  const steps = Math.max(1, Math.ceil(dt * 120))
  const h = dt / steps
  for (let step = 0; step < steps; step++) {
    const t = time - dt + (step + 1) * h
    for (const b of bodies) advance(b, t, h)
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i]
        for (const post of posts) separate(post, b)
        if (swimmer) separate(swimmer, b)
        for (let j = i + 1; j < bodies.length; j++) separate(b, bodies[j])
        wall(b, 'x')
        wall(b, 'z')
      }
    }
  }
}
