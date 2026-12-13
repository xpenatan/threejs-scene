import { buildStation } from './world.js'
import { createEngine } from './renderer.js'
import { Walker } from './player.js'
import { replay } from './tour.js'
import { soundscape } from './sound.js'

const params = new URLSearchParams(location.search)
const canvas = document.querySelector('canvas'),
  button = document.querySelector('button')
const touch = matchMedia('(pointer:coarse)').matches
const status = document.querySelector('#status')
const pressed = new Set(),
  fingers = new Map()
let playing = false,
  stats = params.has('stats'),
  stickX = 0,
  stickZ = 0,
  drag = false
let fatal = false
function fail(error) {
  if (fatal) return
  fatal = true
  console.error(error)
  const el = document.querySelector('#error')
  el.hidden = false
  el.textContent = error.message
  button.textContent = 'Unable to open'
  window.failed = error.message
}

async function main() {
  const debris = new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./debris.worker.js', import.meta.url), { type: 'module' })
    worker.onmessage = (e) => {
      resolve(e.data)
      worker.terminate()
    }
    worker.onerror = reject
    worker.postMessage(0)
  })
  const { cells, solids } = buildStation()
  const player = new Walker(solids)
  const engine = await createEngine(canvas, cells.concat(await debris), params, fail)
  let scale = Math.min(1, Math.max(0.25, Number(params.get('scale')) || 1))
  function resize() {
    const ratio = Math.min(devicePixelRatio, 3840 / innerWidth, 2160 / innerHeight) * scale
    engine.resize(Math.max(16, Math.round(innerWidth * ratio)), Math.max(16, Math.round(innerHeight * ratio)))
  }
  resize()
  addEventListener('resize', resize)
  if (params.has('capture')) {
    document.body.classList.add('playing')
    window.studio = { engine, player, canvas, ...replay(solids) }
    return
  }
  if (touch)
    document.querySelector('#controls').textContent =
      'Drag left to walk · Drag right to look · Tap with three fingers to pause'
  const audio = soundscape()
  function pause() {
    if (document.pointerLockElement === canvas) document.exitPointerLock()
    audio.stop()
    drag = false
    playing = false
    pressed.clear()
    fingers.clear()
    stickX = stickZ = 0
    document.body.classList.remove('playing')
    button.textContent = 'Resume walk'
  }
  function enter() {
    playing = true
    document.body.classList.add('playing')
    canvas.focus()
    audio.start()
    if (!touch)
      canvas.requestPointerLock?.()?.catch(() => {
        document.querySelector('#controls').textContent = 'Drag to look · WASD to walk'
      })
  }
  button.onclick = enter
  canvas.addEventListener('click', () => {
    if (!touch && !playing) enter()
  })
  document.addEventListener('pointerlockchange', () => {
    if (!document.pointerLockElement) pause()
  })
  addEventListener('blur', pause)
  addEventListener('keydown', (e) => {
    if (e.code === 'Escape') pause()
    if (e.code === 'KeyM' && !e.repeat) audio.mute()
    if (e.code === 'Enter' && !playing && !e.target.closest('a, button')) enter()
    if (e.code === 'KeyP' && !e.repeat) {
      stats = !stats
      status.textContent = ''
    }
    if (e.code === 'KeyR' && !e.repeat) {
      scale = scale === 1 ? 0.75 : 1
      resize()
    }
    if (playing) pressed.add(e.code)
  })
  addEventListener('keyup', (e) => pressed.delete(e.code))
  addEventListener('mousemove', (e) => {
    if (playing && (document.pointerLockElement || drag)) player.turn(e.movementX, e.movementY)
  })
  canvas.onpointerdown = (e) => {
    if (e.pointerType === 'mouse') {
      drag = true
      return
    }
    if (!playing) return
    canvas.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId, { x: e.x, y: e.y, move: e.x < innerWidth * 0.5 })
    if (fingers.size >= 3) pause()
  }
  canvas.onpointermove = (e) => {
    const f = fingers.get(e.pointerId)
    if (!f) return
    if (f.move) {
      stickX = (e.x - f.x) / 55
      stickZ = (e.y - f.y) / 55
    } else {
      player.turn((e.x - f.x) * 2, (e.y - f.y) * 2)
      f.x = e.x
      f.y = e.y
    }
  }
  canvas.onpointercancel = canvas.onpointerup = (e) => {
    if (fingers.get(e.pointerId)?.move) stickX = stickZ = 0
    fingers.delete(e.pointerId)
    drag = false
  }
  const down = (key) => Number(pressed.has(key))
  let previous = performance.now(),
    then = previous,
    frames = 0
  function animate(now) {
    if (fatal) return
    const dt = Math.min(0.1, (now - previous) / 1000)
    previous = now
    const t = now * 0.001
    if (playing) {
      const x = down('KeyD') - down('KeyA') + stickX,
        z = down('KeyS') - down('KeyW') + stickZ
      player.turn(
        850 * dt * (down('ArrowRight') - down('ArrowLeft')),
        800 * dt * (down('ArrowDown') - down('ArrowUp'))
      )
      const prevStep = Math.floor(player.stride / Math.PI)
      player.step(dt, { x, z, fast: down('ShiftLeft') || down('ShiftRight'), low: down('KeyC') })
      if (prevStep !== Math.floor(player.stride / Math.PI)) audio.walk(prevStep)
    }
    const triangles = engine.render(player.pose(t), t, dt)
    frames++
    if (now - then > 600) {
      if (stats)
        status.textContent =
          Math.round((frames * 1000) / (now - then)) +
          ' fps · ' +
          canvas.width +
          ' × ' +
          canvas.height +
          ' · ' +
          Math.round(triangles / 1000) +
          'k triangles'
      frames = 0
      then = now
    }
    requestAnimationFrame(animate)
  }
  button.textContent = 'Enter station'
  button.disabled = false
  requestAnimationFrame(animate)
}
main().catch(fail)
