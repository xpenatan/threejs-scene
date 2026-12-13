import { Walker } from '../../../engine/walker.js'
import { spawn, pool, mirrorX, ladders, railOffset } from './layout.js'
export class Visitor extends Walker {
  constructor(solids) {
    super(solids, spawn, -0.313, -0.167)
    this.fov = 57
  }
  valid(x, z) {
    return x >= -6.85 && x <= mirrorX - 0.32 && Math.abs(z) <= 11.62 && super.valid(x, z)
  }
  get swimming() {
    return Math.abs(this.position.x) < pool.x - 0.14 && Math.abs(this.position.z) < pool.z - 0.14
  }
  targetHeight(low) {
    if (this.swimming) {
      const { x, z } = this.position
      const water = low ? 0.237 : 0.535
      for (const [side, at] of ladders) {
        if (Math.abs(z - at) > railOffset || side * x < pool.x - 0.88) continue
        const climb = (side * x - pool.x + 0.88) / 0.74
        return water + (super.targetHeight(low) - water) * climb
      }
      return water
    }
    return super.targetHeight(low)
  }
  step(dt, move) {
    super.step(dt, this.swimming ? { ...move, fast: false } : move)
  }
  pose(t) {
    const pose = super.pose(t)
    pose.fov = this.fov
    if (this.swimming) pose.position.y += 0.023 * Math.sin(t * 2.14)
    return pose
  }
}
