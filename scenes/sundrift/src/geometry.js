import {
  Box3,
  Matrix3,
  Matrix4,
  Quaternion,
  Euler,
  Color,
  Vector2,
  Vector3,
  BoxGeometry,
  SphereGeometry,
  CylinderGeometry,
  TorusGeometry,
  LatheGeometry,
  TubeGeometry,
  CatmullRomCurve3,
  PlaneGeometry,
  BufferGeometry,
  Float32BufferAttribute
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const M = {
  paint: 0,
  stone: 1,
  teak: 2,
  glaze: 3,
  steel: 4,
  leaf: 5,
  bark: 6,
  vinyl: 7,
  ball: 8,
  ring: 9,
  light: 10,
  print: 11,
  deck: 12,
  pot: 13,
  rubber: 14,
  towel: 15,
  mosaic: 16,
  mirror: 17,
  water: 18,
  shark: 19,
  display: 20
}
export const V = (...xyz) => new Vector3(...xyz)
export const pi = Math.PI,
  tau = 2 * pi
const Y = V(0, 1, 0)
const unitBox = new BoxGeometry(),
  plane = new PlaneGeometry()
const sphere = new SphereGeometry(1, 28, 18)
const v = V(),
  n = V(),
  c = new Color(),
  normal = new Matrix3()
const matrix = (p, rot, scale) =>
  new Matrix4().compose(
    V(...p),
    rot?.isQuaternion ? rot : new Quaternion().setFromEuler(new Euler(...rot)),
    V(...scale)
  )

// Flatten static transforms into spatial batches. Moving meshes keep local
// coordinates and a transform index packed above the five material bits.
class Batch {
  constructor(kind) {
    this.kind = kind
    this.vertices = new Float32Array(12288)
    this.indices = new Uint32Array(2048)
    this.bounds = new Box3()
    this.count = this.size = 0
  }
  append(g, m, tint, id, slot) {
    const { position, normal: norm, uv } = g.attributes
    const begin = this.count
    const count = g.index?.count ?? position.count
    if ((begin + position.count) * 12 > this.vertices.length) {
      const arr = new Float32Array(Math.max(this.vertices.length * 2, (begin + position.count) * 12))
      arr.set(this.vertices)
      this.vertices = arr
    }
    if (this.size + count > this.indices.length) {
      const arr = new Uint32Array(Math.max(this.indices.length * 2, this.size + count))
      arr.set(this.indices)
      this.indices = arr
    }
    normal.getNormalMatrix(m)
    c.setHex(tint).convertLinearToSRGB()
    const a = this.vertices
    for (let j = 0; j < position.count; j++) {
      v.fromBufferAttribute(position, j).applyMatrix4(m)
      n.fromBufferAttribute(norm, j).applyNormalMatrix(normal)
      this.bounds.expandByPoint(v)
      const i = this.count++ * 12
      v.toArray(a, i)
      n.toArray(a, i + 3)
      a[i + 6] = uv.getX(j)
      a[i + 7] = uv.getY(j)
      c.toArray(a, i + 8)
      a[i + 11] = id + 32 * slot
    }
    for (let k = 0; k < count; k++) this.indices[this.size++] = begin + (g.index ? g.index.array[k] : k)
  }
  finish() {
    return {
      kind: this.kind,
      bounds: this.bounds,
      vertices: this.vertices.subarray(0, this.count * 12),
      indices: this.indices.subarray(0, this.size)
    }
  }
}

export class Workshop {
  batches = new Map()
  solids = []
  slot = 0
  frame = new Matrix4()
  group(p, rot, fn, scale = [1, 1, 1]) {
    const saved = this.frame
    this.frame = saved.clone().multiply(matrix(p, rot, scale))
    fn()
    this.frame = saved
  }
  solid(x, z, w, l) {
    const b = new Box3(V(x - w / 2, 0, z - l / 2), V(x + w / 2, 1, z + l / 2)).applyMatrix4(this.frame)
    const p = b.getCenter(V()),
      d = b.getSize(V())
    this.solids.push({ x: p.x, z: p.z, w: d.x, l: d.z })
  }
  mesh(g, p, tint, id = 0, rot = [], scale = [1, 1, 1]) {
    const m = this.frame.clone().multiply(matrix(p, rot, scale))
    const kind = this.slot ? 'moving' : [M.water, M.print, M.display].includes(id) ? 'noncasting' : 'static'
    const key =
      kind === 'moving'
        ? kind
        : [kind, Math.floor(m.elements[12] / 4), Math.floor(m.elements[14] / 4)].join('/')
    let batch = this.batches.get(key)
    if (!batch) this.batches.set(key, (batch = new Batch(kind)))
    batch.append(g, m, tint, id, this.slot)
  }
  box(p, d, t, id = 0, r = [], round = 0) {
    if (round) this.mesh(new RoundedBoxGeometry(...d, 1, round), p, t, id, r)
    else this.mesh(unitBox, p, t, id, r, d)
  }
  oval(p, d, t, id = 0, r = []) {
    this.mesh(sphere, p, t, id, r, d)
  }
  tube(path, r, t, id = 0, sides = 10, steps = path.length * 4) {
    const curve = new CatmullRomCurve3(path.map((a) => V(...a)))
    this.mesh(new TubeGeometry(curve, steps, r, sides, false), [0, 0, 0], t, id)
  }
  rod(a, b, r, t, id = 0, end = r, sides = 14) {
    const start = V(...a),
      d = V(...b).sub(start)
    const q = new Quaternion().setFromUnitVectors(Y, d.clone().normalize())
    this.mesh(
      new CylinderGeometry(end, r, d.length(), sides),
      start.addScaledVector(d, 0.5).toArray(),
      t,
      id,
      q
    )
  }
  hoop(p, radius, width, t, id = 0, rot = [], steps = 48) {
    this.mesh(new TorusGeometry(radius, width, 14, steps), p, t, id, rot)
  }
  lathe(p, points, t, id = 0, steps = 36) {
    this.mesh(
      new LatheGeometry(
        points.map((pt) => new Vector2(...pt)),
        steps
      ),
      p,
      t,
      id
    )
  }
  sheet(p, w, h, slot, rot = [], id = M.print, section = 0, columns = 1) {
    const card = plane.clone()
    const uv = card.attributes.uv
    for (let i = 0; i < 4; i++) uv.setXY(i, (section + uv.getX(i)) / columns, (slot + 1 - uv.getY(i)) / 8)
    this.mesh(card, p, 0xffffff, id, rot, [w, h, 1])
  }
  finish() {
    return { cells: Array.from(this.batches.values(), (b) => b.finish()), solids: this.solids }
  }
}

// Parametric patches for bent foliage, fabric and welded inflatable seams.
export function patch(width, height, fn) {
  const positions = [],
    uv = [],
    indices = []
  for (let j = 0; j <= height; j++)
    for (let i = 0; i <= width; i++) {
      const x = i / width,
        y = j / height,
        k = j * (width + 1) + i
      positions.push(...fn(x, y))
      uv.push(x, y)
      if (i < width && j < height) indices.push(k, k + 1, k + width + 1, k + 1, k + width + 2, k + width + 1)
    }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(positions, 3))
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
