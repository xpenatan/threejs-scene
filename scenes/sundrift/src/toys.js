import { M, Workshop, pi, tau, patch } from './geometry.js'
import { Matrix4, MathUtils } from 'three'
import { pool } from './layout.js'
const { sin, cos, pow } = Math
const white = 0xfff9e6,
  black = 0x101621

// Diameter stations of a vinyl ride-on, measured from the tail weld to the snout.
function shark(w, blue) {
  const body = patch(72, 52, (u, v) => {
    const a = tau * v,
      taper = pow(Math.max(0, sin(pi * u)), 0.41)
    const r = 0.28 * taper * (0.32 + u * 0.91 + 0.183 * sin(u * pi))
    return [1.73 * u - 0.86, (u - 0.5) * 0.036 + r * cos(a), r * 1.14 * sin(a)]
  })
  w.mesh(body, [0, 0, 0], blue, M.shark)
  function fin(start, end, width, thick, side = 0) {
    const g = patch(20, 18, (u, t) => {
      const a = tau * u,
        curve = t * (1.33 - 0.33 * t),
        scale = pow(1 - t, 0.62) * (0.84 + 0.36 * sin(pi * t))
      const x = start[0] + (end[0] - start[0]) * t * t + width * cos(a) * scale
      return [
        x,
        start[1] + (end[1] - start[1]) * curve + (side ? thick * sin(a) * scale : 0),
        start[2] + (end[2] - start[2]) * curve + (side ? 0 : thick * sin(a) * scale)
      ]
    })
    w.mesh(g, [0, 0, 0], blue, M.vinyl)
  }
  fin([0.075, 0.211, 0], [-0.154, 0.557, 0], 0.198, 0.071)
  fin([-0.762, 0.005, 0], [-1.022, 0.331, 0], 0.127, 0.075)
  fin([-0.762, 0, 0], [-0.986, -0.219, 0], 0.12, 0.076)
  for (const side of [-1, 1]) {
    fin([0.085, -0.026, side * 0.244], [-0.264, -0.131, side * 0.645], 0.156, 0.061, side)
    w.oval([-0.261, 0.183, side * 0.091], [0.127, 0.021, 0.048], blue, M.vinyl)
    w.tube(
      [
        [-0.363, 0.178, 0.095 * side],
        [-0.339, 0.238, 0.095 * side],
        [-0.302, 0.248, 0.095 * side],
        [-0.192, 0.248, 0.095 * side],
        [-0.165, 0.189, 0.095 * side]
      ],
      0.014,
      black
    )
  }
}
function ball(w, t) {
  const g = patch(120, 44, (u, v) => {
    const radius = 1 - 0.018 * Math.pow(Math.cos(u * tau * 3), 24) * sin(pi * v)
    return [radius * cos(tau * u) * sin(pi * v), radius * cos(pi * v), radius * sin(tau * u) * sin(pi * v)]
  })
  w.mesh(g, [0, 0, 0], t, M.ball)
  for (const y of [-1, 1]) w.oval([0, 0.991 * y, 0], [0.164, 0.019, 0.164], white, M.vinyl)
  w.rod([0, 1.006, 0], [0, 1.027, 0], 0.041, 0xc8cccc, M.vinyl)
}
function duck(w) {
  const yellow = 0xffbb04
  w.oval([-0.026, 0, 0], [0.16, 0.11, 0.127], yellow, M.vinyl)
  w.oval([0.068, 0.117, 0], [0.105, 0.108, 0.101], yellow, M.vinyl)
  w.oval([-0.146, 0.044, 0], [0.085, 0.052, 0.088], yellow, M.vinyl, [0, 0, -0.55])
  w.oval([0.166, 0.111, 0], [0.081, 0.036, 0.071], 0xff5812, M.vinyl)
  for (const s of [-1, 1]) {
    w.oval([0.111, 0.159, s * 0.084], [0.015, 0.019, 0.012], black, M.vinyl)
    w.oval([-0.062, 0.026, s * 0.104], [0.084, 0.043, 0.039], 0xffcf13, M.vinyl, [0, 0, -0.31])
  }
}
function ring(w, t) {
  const g = patch(160, 32, (u, v) => {
    const l = tau * v,
      a = u * tau,
      weld = 1 - 0.043 * pow(cos(a * 16), 10)
    const s = 0.484 + 0.142 * cos(l) * weld
    return [s * cos(a), 0.141 * sin(l) * weld, s * sin(a)]
  })
  w.mesh(g, [0, 0, 0], t, M.ring)
  w.hoop([0, 0, 0], 0.624, 0.004, t, M.vinyl, [pi / 2, 0, 0], 92)
  w.rod([0, 0.13, 0.476], [0, 0.148, 0.476], 0.016, white, M.vinyl)
}
// Closed movement bounds use the swept radius, including every fin.
const layout = [
  ['shark', -2.805, 6.71, 1.04, -0.102, 0x116fc2],
  ['ball', 0.492, 5.85, 0.328, 0.2, 0xe8321b],
  ['ring', 0.56, 1.2, 1, 0, 0xf2573d],
  ['duck', -1.38, 4.035, 0.91, 2.73],
  ['ball', -2.84, -0.34, 0.361, -1, 0xffae11],
  ['ball', 2.696, -5.87, 0.288, 0.32, 0x008d90],
  ['shark', -1.5, -5.392, 0.84, -2.83, 0x0c8f99],
  ['ring', 2.582, -2.213, 0.832, 1, 0xfba413],
  ['duck', 2.876, 3.18, 0.874, -1.76],
  ['duck', -2.836, -3.208, 1.08, -0.25],
  ['ball', 2.611, 7.496, 0.245, 1, 0x0261c4]
]
const extent = { ball: 1, duck: 0.244, ring: 0.633, shark: 1.046 }
const ladders = [
  [-4.34, 7.13],
  [4.34, -6.46],
  [-4.34, -5.9]
].flatMap(([x, z]) =>
  [-0.328, 0.328].map((offset) => ({ x, z: z + offset, fixed: true, r: 0.04, vx: 0, vz: 0 }))
)
const lift = { ball: 0.505, duck: 0.026, ring: 0.055, shark: 0.121 }
function separate(a, b) {
  const dx = b.x - a.x,
    dz = b.z - a.z,
    d = Math.hypot(dx, dz),
    overlap = a.r + b.r - d
  if (overlap <= 0) return
  const x = d ? dx / d : 1,
    z = d ? dz / d : 0
  const split = a.fixed ? 0 : 0.5
  const impulse = Math.max(0, (a.vx - b.vx) * x + (a.vz - b.vz) * z) * 1.49
  if (!a.fixed) {
    a.x -= x * overlap * split
    a.z -= z * overlap * split
    a.vx -= x * impulse * split
    a.vz -= z * impulse * split
  }
  b.x += x * overlap * (1 - split)
  b.z += z * overlap * (1 - split)
  b.vx += x * impulse * (1 - split)
  b.vz += z * impulse * (1 - split)
}
export function floats() {
  const w = new Workshop()
  const bodies = layout.map(([kind, x, z, scale, yaw, tint], i) => {
    w.slot = i + 1
    w.group([0, 0, 0], [], () => ({ ball, shark, duck, ring })[kind](w, tint), [scale, scale, scale])
    return { kind, x, z, scale, yaw, vx: 0, vz: 0, spin: 0, r: scale * extent[kind] }
  })
  const motion = new Float32Array((1 + bodies.length) * 16)
  const matrix = new Matrix4(),
    rot = new Matrix4()
  matrix.toArray(motion)
  function update(time, dt, player) {
    // The unused fourth row in the static transform describes the swimmer wake.
    motion[3] = player?.position.x ?? 0
    motion[7] = player?.position.z ?? 0
    motion[11] = player?.swimming ? Math.min(1, player.velocity.length() * 0.43 + 0.18) : 0
    const swimmer = player?.swimming
      ? {
          x: player.position.x,
          z: player.position.z,
          vx: player.velocity.x,
          vz: player.velocity.z,
          r: 0.33,
          fixed: true
        }
      : null
    const swivel = Math.exp(-0.81 * dt)
    for (const [i, b] of bodies.entries()) {
      b.vx = (b.vx + 0.028 * dt * sin(time * 0.731 + i * 7)) * swivel
      b.vz = (b.vz + 0.027 * dt * cos(time * 0.53 + i * 9)) * swivel
      b.x += dt * b.vx
      b.z += dt * b.vz
      b.yaw += b.spin * dt
      b.spin *= swivel
    }
    for (let pass = 0; pass < 3; pass++) {
      for (const [i, b] of bodies.entries()) {
        for (const post of ladders) separate(post, b)
        if (swimmer) separate(swimmer, b)
        for (let j = i + 1; j < bodies.length; j++) separate(b, bodies[j])
        for (const axis of ['x', 'z']) {
          const bound = pool[axis] - b.r - 0.065
          if (Math.abs(b[axis]) > bound) {
            b[axis] = MathUtils.clamp(b[axis], -bound, bound)
            b['v' + axis] *= -0.59
          }
        }
      }
    }
    for (const [i, b] of bodies.entries()) {
      const phase = time * 2.36 + i * 13.8
      const h = lift[b.kind] * b.scale + 0.012 * sin(phase) + 0.005 * sin(phase * 1.554)
      const tilt = b.kind === 'ball' ? 1.03 + i * 1.31 : 0.02
      matrix.makeRotationY(b.yaw + 0.135 * sin(phase * 0.241))
      matrix.multiply(rot.makeRotationX(tilt + 0.041 * sin(phase * 0.813)))
      matrix.multiply(rot.makeRotationZ(0.031 * cos(phase)))
      matrix.setPosition(b.x, h, b.z)
      matrix.toArray(motion, 16 * (i + 1))
      // Only xyz is consumed by the affine transform. Store ripple radius in w.
      motion[16 * (i + 1) + 15] = b.r
    }
  }
  function push(player, dx = 0, dy = 0) {
    const { position: p } = player
    const yaw = player.yaw - Math.atan2(dx, cos(player.pitch) - dy * sin(player.pitch)),
      pitch = player.pitch + Math.atan(dy)
    const x = -sin(yaw),
      z = -cos(yaw)
    let closest = 5,
      hit
    for (const b of bodies) {
      const a = b.x - p.x,
        c = b.z - p.z,
        dot = x * a + z * c
      if (dot < 0 || dot > closest || Math.abs(z * a - x * c) > b.r + 0.32) continue
      if (Math.abs(p.y + dot * Math.tan(pitch) - lift[b.kind] * b.scale) > b.r + 0.55) continue
      closest = dot
      hit = b
    }
    if (hit) {
      hit.vx = x * 2.24
      hit.vz = z * 2.24
      hit.spin = 1.56 / Math.max(0.61, hit.r)
    }
    return hit
  }
  update(0, 0)
  return { bodies, cells: w.finish().cells, motion, update, push }
}
