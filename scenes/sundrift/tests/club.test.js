import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { club } from '../src/club.js'
import { Visitor } from '../src/visitor.js'
import { floats } from '../src/toys.js'
import { bake, pool, seed, ladders, railOffset, railInset } from '../src/layout.js'
import { M } from '../src/geometry.js'
import { exportClub, hash } from '../tools/export.js'
import { prepare, assetPath } from '../../../tools/assets.js'

const { cells, solids } = club()
const manifest = JSON.parse(readFileSync('bake.json', 'utf8'))
test('static geometry agrees with the path-traced lightmaps and directional probes', async () => {
  await prepare('sundrift')
  const { scene, triangles } = exportClub(cells)
  assert.equal(triangles, manifest.triangles)
  assert.equal(hash(scene), manifest.scene)
  assert.equal(hash(readFileSync('../../tools/tracer.cpp')), manifest.tracer)
  assert.deepEqual([manifest.samples, manifest.bounces, manifest.seed], [768, 5, seed])
  const bytes = readFileSync(assetPath('sundrift', 'media/indirect.bin'))
  assert.equal(hash(bytes), manifest.output)
  const values = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4)
  const surface = bake.maps.reduce((n, m) => n + m.w * m.h * 4, 0)
  assert.equal(values.length, surface + bake.volume.dims.reduce((a, b) => a * b) * 8)
  assert.ok(values.every(Number.isFinite))
  assert.ok(values.some((x, i) => i > surface && x < -0.01))
})

test('geometry streams have finite values, legal material IDs, and valid dynamic slots', () => {
  const toys = floats()
  const ids = new Set(Object.values(M))
  const slots = new Set()
  for (const cell of [...cells, ...toys.cells]) {
    const { vertices, indices } = cell
    assert.equal(vertices.length % 12, 0)
    assert.equal(indices.length % 3, 0)
    assert.ok(vertices.every(Number.isFinite))
    assert.ok(indices.every((i) => i * 12 < vertices.length))
    for (let i = 11; i < vertices.length; i += 12) {
      const packed = vertices[i]
      assert.ok(ids.has(packed % 32))
      const slot = Math.floor(packed / 32)
      assert.equal(slot > 0, cell.kind === 'moving')
      slots.add(slot)
    }
  }
  assert.equal(slots.size, toys.bodies.length + 1)
  assert.equal(slots.size * 16, toys.motion.length)
})

test('the player can walk into the pool, swim and climb onto the deck', () => {
  const p = new Visitor(solids)
  assert.ok(p.valid(p.position.x, p.position.z))
  assert.ok(!p.swimming)
  for (let i = 0; i < 90; i++) p.step(1 / 60, { x: 0, z: -1 })
  assert.ok(p.swimming)
  assert.ok(p.position.y > 0.43 && p.position.y < 0.59)
  for (let i = 0; i < 129; i++) p.step(1 / 60, { x: 0, z: 1 })
  assert.ok(!p.swimming && p.position.y > 1.59)
})

test('each ladder lifts the swimmer between two solid handrails', () => {
  for (const [side, z] of ladders) {
    const p = new Visitor(solids)
    const x = side * (pool.x - railInset)
    assert.ok(p.valid(x, z))
    for (const sign of [-1, 1]) assert.ok(!p.valid(x, z + sign * railOffset))
    p.height = 0.535
    p.position.set(side * (pool.x - 1.1), p.height, z)
    p.yaw = p.lookY = 0
    const move = { x: side, z: 0 }
    for (let i = 0; i < 27; i++) p.step(1 / 60, move)
    assert.ok(p.swimming && p.height > 0.8 && p.height < 1.4)
    for (let i = 27; i < 64; i++) p.step(1 / 60, move)
    assert.ok(side * p.position.x > pool.x + 0.5 && !p.swimming)
    assert.ok(p.height > 1.6)
  }
})

test('gym aisles are accessible while the equipment and mirrors block movement', () => {
  const p = new Visitor(solids)
  for (const [x, z] of [
    [6.91, 2],
    [8.76, 0.36],
    [10.39, 3.34],
    [10.39, 6.93],
    [5.39, 9.88]
  ])
    assert.ok(p.valid(x, z))
  for (const [x, z] of [
    [6.91, 0.37],
    [6.91, 4],
    [8.6, 3],
    [8.86, -4.06],
    [13.275, -5.98],
    [11.53, -2.76],
    [14.15, 0]
  ])
    assert.ok(!p.valid(x, z))
  p.position.set(6, 1.65, 0.75)
  p.lookY = p.yaw = 0
  for (let i = 0; i < 120; i++) p.step(1 / 30, { x: 1, z: 0, fast: true })
  assert.ok(p.position.x > 13.49 && p.position.x < 14.04)
})

test('toy pushes impart momentum, bobbing remains stable, and wall contacts stay in bounds', () => {
  const set = floats(),
    p = new Visitor(solids)
  assert.equal(set.bodies.filter((b) => b.kind === 'shark').length, 2)
  const shark = set.push(p)
  assert.equal(shark.kind, 'shark')
  const start = shark.z
  const h = set.motion[29]
  for (let j = 1; j <= 120; j++) set.update(j / 60, 1 / 60, p)
  assert.ok(shark.z < start - 1)
  assert.notEqual(set.motion[29], h)
  for (const body of set.bodies) {
    body.vx = 5.3
    body.vz = 3.6
  }
  for (let i = 1; i <= 1800; i++) {
    set.update(2 + i / 30, 1 / 30, p)
    assert.ok(set.motion.every(Number.isFinite))
    for (const b of set.bodies) {
      for (const part of b.hull ?? [{ x: 0, z: 0, r: b.r }]) {
        assert.ok(Math.abs(b.x + part.x) + part.r < pool.x)
        assert.ok(Math.abs(b.z + part.z) + part.r < pool.z)
      }
    }
  }
})
test('a stationary swimmer displaces a floating beach ball', () => {
  const toys = floats(),
    b = toys.bodies.find((b) => b.kind === 'ball')
  const player = new Visitor(solids)
  player.position.set(b.x, 0.54, b.z)
  toys.update(0, 1 / 60, player)
  assert.ok(Math.hypot(b.x - player.position.x, b.z - player.position.z) >= b.r + 0.32)
})
