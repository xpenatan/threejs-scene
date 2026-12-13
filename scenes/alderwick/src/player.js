import { Walker as Body } from '../../../engine/walker.js'
import { platform, spawn } from './layout.js'

export class Walker extends Body {
  constructor(solids) {
    super(solids, spawn, -0.006, 0.014)
  }
  valid(x, z) {
    const r = 0.21
    if (z < platform.start + 0.65 || z > platform.back - r || Math.abs(x) > platform.width - r) return false
    if (z < platform.end + r && Math.abs(x) > platform.half - r) return false
    return super.valid(x, z)
  }
}
