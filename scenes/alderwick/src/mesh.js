import { Box3, Color, Quaternion, Vector3 } from 'three'

// Metres. The same interleaved streams feed the GPU and the bake exporter.
export const V = (x, y, z) => new Vector3(x, y, z)
export const M = Object.freeze({
  STONE: 0,
  PAINT: 1,
  BRICK: 2,
  WOOD: 3,
  GRAVEL: 4,
  MOSS: 5,
  CROWN: 6,
  IVY: 7,
  GRASS: 8,
  FERN: 9,
  INK: 10,
  GLASS: 11,
  PANE: 12,
  BRASS: 13,
  WALL: 14,
  PAPER: 15,
  LEAF: 16
})
export const STRIDE = 12
export function random(seed) {
  return (a = 0, b = 1) => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return a + (b - a) * (seed / 4294967296)
  }
}
const UP = V(0, 1, 0),
  X = V(1, 0, 0),
  Z = V(0, 0, 1)
const colors = new Map()
function tint(hex) {
  if (!colors.has(hex)) colors.set(hex, new Color(hex).convertLinearToSRGB().toArray())
  return colors.get(hex)
}

class Cell {
  constructor(kind) {
    this.kind = kind
    this.data = new Float32Array(STRIDE * 1024)
    this.indices = new Uint32Array(1536)
    this.bounds = new Box3()
    this.count = this.length = 0
  }
  face(points, normal, rgb, id, uv) {
    let d = this.data,
      i = this.count,
      j = this.length
    if ((i + 4) * STRIDE > d.length) {
      this.data = new Float32Array(d.length * 2)
      this.data.set(d)
      d = this.data
    }
    if (j + 6 > this.indices.length) {
      const old = this.indices
      this.indices = new Uint32Array(old.length * 2)
      this.indices.set(old)
    }
    for (let k = 0; k < points.length; k++) {
      const p = points[k],
        n = Array.isArray(normal) ? normal[k] : normal
      this.bounds.expandByPoint(p)
      let h = this.count++ * STRIDE
      d[h++] = p.x
      d[h++] = p.y
      d[h++] = p.z
      d[h++] = n.x
      d[h++] = n.y
      d[h++] = n.z
      d[h++] = uv[k * 2]
      d[h++] = uv[k * 2 + 1]
      d[h++] = rgb[0]
      d[h++] = rgb[1]
      d[h++] = rgb[2]
      d[h] = id
    }
    this.indices[j++] = i
    this.indices[j++] = i + 1
    this.indices[j++] = i + 2
    if (points.length === 4) {
      this.indices[j++] = i
      this.indices[j++] = i + 2
      this.indices[j++] = i + 3
    }
    this.length = j
  }
}
export class Model {
  cells = new Map()
  solids = []
  detail = false
  cell(p, id) {
    const kind = id >= 6 && id <= 9 ? 'plant' : id === M.PANE ? 'pane' : this.detail ? 'detail' : 'solid'
    const key = kind + ':' + Math.floor(p.x / 12) + ':' + Math.floor(p.z / 12)
    if (!this.cells.has(key)) this.cells.set(key, new Cell(kind))
    return this.cells.get(key)
  }
  block(x, z, w, l) {
    this.solids.push({ x, z, w, l })
  }
  face(ps, n, c, id = M.PAINT, uv = [0, 1, 1, 1, 1, 0, 0, 0]) {
    this.cell(ps[0], id).face(ps, n, tint(c), id, uv)
  }
  // Texture projection in metres keeps adjoining pieces in register.
  quad(a, b, c, d, col, id = M.PAINT, scale = 2, n = null) {
    const normal = n || b.clone().sub(a).cross(d.clone().sub(a)).normalize()
    const ax = Math.abs(normal.x),
      ay = Math.abs(normal.y),
      az = Math.abs(normal.z)
    const ps = [a, b, c, d]
    const uv = []
    for (const p of ps) {
      if (ay > ax && ay > az) uv.push(p.x / scale, p.z / scale)
      else uv.push((ax > az ? p.z : p.x) / scale, -p.y / scale)
    }
    this.face(ps, normal, col, id, uv)
  }
  box(x, y, z, w, h, l, c, id = M.PAINT, rot = null, s = 2) {
    const q = typeof rot === 'number' ? new Quaternion().setFromAxisAngle(UP, rot) : rot
    const pos = V(x, y, z),
      corners = []
    for (let k = 0; k < 8; k++) {
      const p = V(k & 1 ? w / 2 : -w / 2, k & 2 ? h / 2 : -h / 2, k & 4 ? l / 2 : -l / 2)
      if (q) p.applyQuaternion(q)
      corners.push(p.add(pos))
    }
    for (const [a, b, u, v] of [
      [0, 2, 3, 1],
      [4, 5, 7, 6],
      [4, 6, 2, 0],
      [1, 3, 7, 5],
      [2, 6, 7, 3],
      [0, 1, 5, 4]
    ])
      this.quad(corners[a], corners[b], corners[u], corners[v], c, id, s)
  }
  beam(a, b, w, h, c, id = M.PAINT) {
    const dir = b.clone().sub(a),
      mid = a.clone().lerp(b, 0.5)
    const l = dir.length()
    this.box(mid.x, mid.y, mid.z, w, l, h, c, id, new Quaternion().setFromUnitVectors(UP, dir.normalize()))
  }
  rod(a, b, r, c, id = M.PAINT, r2 = r, steps = 10, cap = true) {
    const axis = b.clone().sub(a).normalize()
    const ux = (Math.abs(axis.z) > 0.9 ? X : Z).clone().cross(axis).normalize()
    const uy = axis.clone().cross(ux)
    const at = (i) =>
      ux
        .clone()
        .multiplyScalar(Math.cos((i * Math.PI * 2) / steps))
        .addScaledVector(uy, Math.sin((i * Math.PI * 2) / steps))
    const length = a.distanceTo(b)
    let n = at(0),
      p = a.clone().addScaledVector(n, r),
      q = b.clone().addScaledVector(n, r2)
    const tilt = (r - r2) / length
    const side = (k) => k.clone().addScaledVector(axis, tilt).normalize()
    for (let i = 1; i <= steps; i++) {
      const m = at(i),
        u = a.clone().addScaledVector(m, r),
        v = b.clone().addScaledVector(m, r2)
      const s = ((i - 1) * r * Math.PI) / steps,
        t = (i * r * Math.PI) / steps
      this.face([p, u, v, q], [side(n), side(m), side(m), side(n)], c, id, [
        s,
        0,
        t,
        0,
        t,
        length / 2,
        s,
        length / 2
      ])
      if (cap) {
        const uvs = (k) => [0.5 + k.dot(ux) * 0.48, 0.5 - k.dot(uy) * 0.48]
        const uv = [0.5, 0.5, ...uvs(n), ...uvs(m)]
        this.face([a, p, u], axis.clone().negate(), c, id, uv)
        this.face([b, q, v], axis, c, id, uv)
      }
      n = m
      p = u
      q = v
    }
  }
  post(x, y, z, r, h, c, id = M.PAINT, r2 = r, steps = 16) {
    this.rod(V(x, y, z), V(x, y + h, z), r, c, id, r2, steps)
  }
  ring(x, y, z, rx, ry, width, depth, c, id = M.PAINT, start = 0, end = 2 * Math.PI, steps = 36) {
    let prev
    for (let i = 0; i <= steps; i++) {
      const t = start + ((end - start) * i) / steps
      const p = V(x + Math.cos(t) * rx, y + Math.sin(t) * ry, z)
      if (prev) this.beam(prev, p, width, depth, c, id)
      prev = p
    }
  }
  card(x, y, z, w, h, angle, id, c = 0xffffff, lean = 0, roll = 0) {
    const u = V(Math.cos(angle) * w, roll * w, Math.sin(angle) * w).multiplyScalar(0.5)
    const v = V(-lean * Math.sin(angle), h, lean * Math.cos(angle)).multiplyScalar(0.5)
    const center = V(x, y, z)
    const p = (a, b) => center.clone().addScaledVector(u, a).addScaledVector(v, b)
    this.face([p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)], u.clone().cross(v).normalize(), c, id)
  }
  label(x, y, z, w, h, slot, yaw = 0) {
    const p = (u, v) => V(x + Math.cos(yaw) * u * w, y + v * h, z - Math.sin(yaw) * u * w)
    const s = (slot % 4) * 0.25,
      t = Math.floor(slot / 4) * 0.25,
      e = 0.001
    this.face(
      [p(-0.5, -0.5), p(0.5, -0.5), p(0.5, 0.5), p(-0.5, 0.5)],
      V(Math.sin(yaw), 0, Math.cos(yaw)),
      0xffffff,
      M.INK,
      [s + e, t + 0.25 - e, s + 0.25 - e, t + 0.25 - e, s + 0.25 - e, t + e, s + e, t + e]
    )
  }
  finish() {
    return [...this.cells.values()].map((c) => ({
      kind: c.kind,
      bounds: c.bounds,
      vertices: c.data.slice(0, c.count * STRIDE),
      indices: c.indices.slice(0, c.length)
    }))
  }
}
