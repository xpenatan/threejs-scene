import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { buildStation } from '../src/world.js'
import { M, STRIDE, random } from '../src/mesh.js'
import { scatter } from '../src/debris.js'
import { Walker } from '../src/player.js'
import { replay, shots } from '../src/tour.js'
import { bake, seed } from '../src/layout.js'
import { exportScene } from '../tools/export.js'
import { footstep } from '../src/sound.js'

const { cells, solids } = buildStation()
const hash = (data) => createHash('sha256').update(data).digest('hex')
const manifest = JSON.parse(readFileSync('art/bake.json', 'utf8'))
test('spatial batches contain finite indexed geometry with valid materials', () => {
  let count = 0
  assert.ok(cells.length > 40)
  for (const { vertices: v, indices, bounds } of cells) {
    assert.equal(v.length % STRIDE, 0)
    assert.equal(indices.length % 3, 0)
    assert.ok(v.every(Number.isFinite))
    assert.ok(indices.every((i) => i < v.length / STRIDE))
    for (let i = 0; i < v.length; i += STRIDE) {
      const material = v[i + 11]
      assert.ok(material >= 0 && material <= M.LEAF && Number.isInteger(material))
      assert.ok(v[i] >= bounds.min.x - 0.001 && v[i] <= bounds.max.x + 0.001)
      assert.ok(v[i + 2] >= bounds.min.z - 0.001 && v[i + 2] <= bounds.max.z + 0.001)
    }
    count += indices.length / 3
  }
  assert.equal(count, manifest.triangles)
})
test('seeded worker payloads are repeatable', () => {
  const digest = () => hash(Buffer.concat(scatter(512).map((c) => Buffer.from(c.vertices.buffer))))
  assert.equal(digest(), digest())
  assert.notEqual(random(71)(), random(72)())
})
test('static geometry and foliage masks match the baked input', async () => {
  const { scene } = await exportScene(cells)
  assert.equal(hash(scene), manifest.scene)
})
test('the shipped bake matches the C++ tracer and receiver grid', () => {
  assert.equal(manifest.seed, seed)
  assert.equal(manifest.samples, 768)
  assert.equal(manifest.bounces, 5)
  assert.equal(manifest.tracer, hash(readFileSync('tools/tracer.cpp')))
  const lighting = readFileSync('media/indirect.bin')
  assert.equal(hash(lighting), manifest.output)
  const maps = bake.maps.reduce((s, m) => s + m.w * m.h, 0)
  const probes = bake.volume.dims.reduce((a, b) => a * b)
  const raw = new Float32Array(lighting.buffer, lighting.byteOffset, lighting.byteLength / 4)
  assert.equal(raw.length, 4 * maps + 8 * probes)
  assert.ok(raw.every(Number.isFinite))
  assert.ok(raw.some((v, i) => i % 4 === 0 && v > 0.15))
  assert.ok(raw.some((v, i) => i > 4 * maps && v < -0.01))
})
test('a sprint cannot cross a track lip or go through the clock column', () => {
  const p = new Walker(solids)
  p.yaw = p.lookY = 0
  for (let i = 0; i < 120; i++) p.step(0.1, { x: -1, z: 0, fast: true })
  assert.ok(p.position.x >= -2.79 && p.position.x < -2.72)
  p.position.set(1.28, 1.61, 10)
  p.velocity.set(0, 0, 0)
  for (let i = 0; i < 30; i++) p.step(0.1, { x: 0, z: -1, fast: true })
  assert.ok(p.position.z > 7.94)
  assert.ok(!p.valid(-4, 7) && p.valid(-4, 17.6))
  assert.ok(!p.valid(-4.66, 19.92) && !p.valid(0.87, 6.07))
})
test('fixed-step camera takes use the playable floor and clear every obstruction', () => {
  const p = new Walker(solids),
    tour = replay(solids)
  for (let j = 0; j < 2400; j++) {
    const { position: v, index } = tour.shot(j / 120)
    assert.equal(index, Math.floor(j / 480))
    assert.ok(p.valid(v.x, v.z), 'collision at ' + j)
    assert.ok(Math.abs(v.y - 1.61) < 0.04)
    if ((j + 1) % 480 === 0) {
      const end = shots[index][1]
      assert.ok(Math.hypot(v.x - end[0], v.z - end[1]) < 0.02)
    }
  }
  assert.ok(tour.steps.length > 20)
})
test('footstep synthesis has headroom and finite samples', () => {
  const a = footstep(4)
  assert.ok(a.every((v) => Number.isFinite(v) && Math.abs(v) < 1))
  assert.ok(a.some((v) => Math.abs(v) > 0.02))
})
