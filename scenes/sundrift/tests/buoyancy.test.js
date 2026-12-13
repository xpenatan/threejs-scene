import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { floatBody, push, simulate } from '../src/buoyancy.js'
import { floats } from '../src/toys.js'
import { Visitor } from '../src/visitor.js'
import { ladders, pool, railInset, railOffset } from '../src/layout.js'

test('aiming at opposite sides of the same shark reverses its spin', () => {
  const player = new Visitor([])
  const hit = (dx) => {
    const toys = floats()
    const b = toys.push(player, dx)
    assert.equal(b.kind, 'shark')
    const start = b.orientation.clone()
    for (let i = 1; i <= 30; i++) toys.update(i / 60, 1 / 60, player)
    assert.ok(b.orientation.angleTo(start) > 0.2)
    assert.ok(Math.abs(toys.motion[18]) > 0.1)
    return b.omega.y
  }
  assert.ok(hit(-0.17) < 0 && hit(0.17) > 0)
})

test('toys dip below equilibrium, rebound and settle after a push', () => {
  const up = new Vector3(0, 1, 0)
  for (const kind of ['shark', 'duck', 'ring', 'ball']) {
    const b = floatBody(kind, 0, 0, kind === 'ball' ? 0.32 : 1, 0, 0)
    const start = b.orientation.clone()
    push(b, 1, 0, 0.42 * b.r, 0.6)
    let low = 0,
      high = 0
    for (let i = 1; i <= 240; i++) {
      simulate([b], i / 120, 1 / 120)
      const h = b.y - b.rest
      if (i <= 30) low = Math.min(h, low)
      if (i > 30 && i <= 90) high = Math.max(h, high)
      if (i === 60 && kind === 'ball') assert.ok(b.orientation.angleTo(start) > 2)
    }
    assert.ok(low < -0.06 && low > -0.18, kind + ' dip')
    assert.ok(high > 0.015 && high < -0.7 * low, kind + ' rebound')
    assert.ok(Math.abs(b.vy) < 0.2 && b.wake < 0.02, kind + ' damping')
    assert.ok(Math.abs(b.orientation.length() - 1) < 1e-6, kind + ' rotation')
    if (kind !== 'ball') {
      assert.ok(up.angleTo(up.clone().applyQuaternion(b.orientation)) < 0.1, kind + ' rights itself')
      assert.ok(b.orientation.angleTo(start) > 0.5, kind + ' retains change of heading')
    }
  }
})

test('a glancing collision transfers momentum, spin and heave to a resting ball', () => {
  const a = floatBody('ball', 0, 0, 0.32, 0, 0),
    b = floatBody('ball', 0.64, 0.04, 0.32, 0, 1)
  a.vx = 2
  a.vz = -0.7
  simulate([a, b], 1 / 60, 1 / 60)
  assert.ok(b.vx > 1 && b.vy < -0.2)
  assert.ok(Math.abs(b.omega.y) > 0.15)
  assert.ok(Math.hypot(a.x - b.x, a.z - b.z) >= a.r + b.r - 1e-6)
})

test('a ball reaches the body before turning the shark at the snout or tail', () => {
  for (const x of [0.63, -0.7]) {
    const shark = floatBody('shark', 0, 0, 1, 0, 0)
    const ball = floatBody('ball', x, 0.95, 0.26, 0, 0)
    ball.vz = -2
    for (let i = 1; i <= 42; i++) {
      simulate([shark, ball], i / 120, 1 / 120)
      if (i <= 12) assert.equal(shark.wake, 0)
    }
    assert.ok(shark.wake > 0.1 && shark.vz < 0)
    assert.ok(Math.sign(x) * shark.omega.y > 0.15)
  }
})

test('moving toys rebound off the ladder uprights before reaching the wall', () => {
  for (const [side, z] of ladders) {
    const post = side * (pool.x - railInset)
    const b = floatBody('ball', post - side * 0.38, z + railOffset, 0.32, 0, 0)
    b.vx = 2 * side
    simulate([b], 1 / 30, 1 / 30)
    assert.ok(side * b.vx < 0 && Math.abs(b.x - post) > b.r)
  }
})

test('idle currents rotate floats and agree across frame rates', () => {
  const run = (fps) => {
    const b = floatBody('shark', 0, 0, 1, 0, 0)
    for (let i = 1; i <= fps * 4; i++) simulate([b], i / fps, 1 / fps)
    return b
  }
  const slow = run(30),
    fast = run(120)
  assert.ok(Math.abs(slow.orientation.y) > 0.12)
  assert.ok(slow.orientation.angleTo(fast.orientation) < 1e-6)
  assert.ok(Math.abs(slow.y - fast.y) < 1e-6)
})
