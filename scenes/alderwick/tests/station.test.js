import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { buildStation } from '../src/world.js'
import { M, STRIDE, random } from '../src/mesh.js'
import { plates, plateUV, sheetSize } from '../src/decals.js'
import { scatter } from '../src/debris.js'
import { Walker } from '../src/player.js'
import { replay, shots } from '../src/tour.js'
import { bake, seed } from '../src/layout.js'
import { exportScene } from '../tools/export.js'
import { prepare, assetPath } from '../../../tools/assets.js'
import { footstep } from '../../../engine/sound.js'

await prepare('alderwick')
const { cells, solids } = buildStation()
const hash = (data) => createHash('sha256').update(data).digest('hex')
const manifest = JSON.parse(readFileSync('bake.json', 'utf8'))
test('spatial batches contain finite indexed geometry with valid materials', () => {
  let count = 0
  assert.ok(cells.length > 40)
  for (const { vertices: v, indices, bounds } of cells) {
    assert.equal(v.length % STRIDE, 0)
    assert.equal(indices.length % 3, 0)
    assert.ok(v.every(Number.isFinite))
    assert.ok(indices.every((i) => i < v.length / STRIDE))
    for (let i = 0; i < v.length; i += STRIDE) {
      const n2 = v[i + 3] ** 2 + v[i + 4] ** 2 + v[i + 5] ** 2
      assert.ok(Math.abs(n2 - 1) < 0.0001, 'invalid surface normal')
      const material = v[i + 11]
      assert.ok(material >= 0 && material <= M.BARK && Number.isInteger(material))
      assert.ok(v[i] >= bounds.min.x - 0.001 && v[i] <= bounds.max.x + 0.001)
      assert.ok(v[i + 2] >= bounds.min.z - 0.001 && v[i + 2] <= bounds.max.z + 0.001)
    }
    count += indices.length / 3
  }
  assert.equal(count, manifest.triangles)
})
test('signs have separate print areas that match their physical proportions', () => {
  const uvSlots = new Map()
  for (const [slot, [x, y, w, h]] of plates.entries()) {
    assert.ok(x >= 8 && y >= 8 && x + w <= sheetSize - 8 && y + h <= sheetSize - 8)
    for (const [l, t, width, height] of plates.slice(0, slot)) {
      assert.ok(x + w + 8 <= l || l + width + 8 <= x || y + h + 8 <= t || t + height + 8 <= y)
    }
    uvSlots.set(plateUV(slot).join(','), slot)
  }
  const seen = new Set()
  for (const { vertices: v } of cells) {
    for (let i = 0; i < v.length; i += STRIDE) {
      if (v[i + 11] !== M.INK) continue
      const uv = [0, 1, 2, 3].flatMap((j) => [v[i + j * STRIDE + 6], v[i + j * STRIDE + 7]])
      const id = uvSlots.get(uv.join(','))
      assert.ok(id !== undefined, 'sign samples outside its print area')
      const [, , w, h] = plates[id]
      const width = Math.hypot(v[i + STRIDE] - v[i], v[i + STRIDE + 2] - v[i + 2])
      const height = v[i + 2 * STRIDE + 1] - v[i + 1]
      assert.ok(Math.abs((width * h) / (height * w) - 1) < 0.012, 'stretched plate ' + id)
      seen.add(id)
      i += 3 * STRIDE
    }
  }
  assert.equal(seen.size, plates.length)
})
test('geometry rejects an unmapped material before starting a bake', async () => {
  const v = new Float32Array(3 * STRIDE)
  v[11] = 0.055
  await assert.rejects(exportScene([{ vertices: v, indices: [0, 1, 2] }]), /Unknown material/)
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
  assert.equal(manifest.tracer, hash(readFileSync('../../tools/tracer.cpp')))
  const lighting = readFileSync(assetPath('alderwick', 'media/indirect.bin'))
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
  assert.ok(p.valid(0, 22.65) && !p.valid(0, 23.18))
  for (const [x, z] of [
    [0.64, 1.3],
    [-1.43, -9.2],
    [1.2, -18.51],
    [-1.66, -31.3]
  ])
    assert.ok(!p.valid(x, z))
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
