import { Vector3, MathUtils } from 'three'
import { platform, spawn } from './layout.js'
const { clamp, damp } = MathUtils

// Integrate in short steps, resolve each axis independently so the body
// slides along a bench or the platform lip even during a long frame.
export class Walker {
  position = new Vector3(...spawn)
  velocity = new Vector3()
  yaw = -0.006
  pitch = 0.014
  lookY = this.yaw
  lookX = this.pitch
  roll = 0
  stride = 0
  bob = 0
  height = spawn[1]
  constructor(solids) {
    this.solids = solids
  }
  valid(x, z) {
    const r = 0.21
    if (z < platform.start + 0.65 || z > platform.back - r || Math.abs(x) > platform.width - r) return false
    if (z < platform.end + r && Math.abs(x) > platform.half - r) return false
    return !this.solids.some((o) => Math.abs(x - o.x) < o.w / 2 + r && Math.abs(z - o.z) < o.l / 2 + r)
  }
  turn(dx, dy) {
    this.lookY -= dx * 0.0021
    this.lookX = clamp(this.lookX - dy * 0.0021, -1.38, 1.38)
  }
  step(dt, move) {
    dt = Math.min(dt, 0.1)
    this.yaw = damp(this.yaw, this.lookY, 27, dt)
    this.pitch = damp(this.pitch, this.lookX, 27, dt)
    const pace = move.low ? 1.14 : move.fast ? 3.91 : 1.87
    const c = Math.cos(this.yaw),
      s = Math.sin(this.yaw)
    const m = pace / Math.max(1, Math.hypot(move.x, move.z))
    const v = this.velocity,
      p = this.position
    v.x = damp(v.x, (move.x * c + move.z * s) * m, 11, dt)
    v.z = damp(v.z, (move.z * c - move.x * s) * m, 11, dt)
    const count = Math.ceil(dt * 120)
    const x0 = p.x,
      z0 = p.z
    for (let i = 0; i < count; i++) {
      const x = p.x + (v.x * dt) / count,
        z = p.z + (v.z * dt) / count
      if (this.valid(x, p.z)) p.x = x
      else v.x = 0
      if (this.valid(p.x, z)) p.z = z
      else v.z = 0
    }
    const walk = Math.hypot(p.x - x0, p.z - z0)
    this.stride += walk * 4.36
    this.bob = damp(this.bob, Math.min((walk / Math.max(dt, 0.001)) * 0.58, 1.35), 13, dt)
    this.height = damp(this.height, move.low ? 1.07 : spawn[1], 9, dt)
    p.y = this.height + Math.sin(this.stride * 2) * this.bob * 0.02
    this.roll = damp(this.roll, clamp((this.lookY - this.yaw) * 0.19 - move.x * 0.016, -0.052, 0.052), 8, dt)
  }
  pose(t) {
    const position = this.position.clone()
    position.y += 0.006 * Math.sin(t * 1.79)
    return {
      position,
      yaw: this.yaw,
      pitch: this.pitch + this.bob * 0.0027 * Math.cos(this.stride * 2),
      roll: this.roll + 0.0048 * this.bob * Math.cos(this.stride)
    }
  }
}
