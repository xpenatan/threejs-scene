import sharp from 'sharp'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { mkdirSync, writeFileSync, appendFileSync } from 'node:fs'
import { join } from 'node:path'
import { reports, root } from '../../../tools/paths.js'
import { assetPath, record } from '../../../tools/assets.js'

const mode = process.argv[2] || 'stills'
const server = await createServer({ root, server: { host: '127.0.0.1', port: 5274 }, logLevel: 'error' })
await server.listen()
const args = [
  '--enable-gpu',
  '--disable-background-timer-throttling',
  '--disable-renderer-backgrounding',
  '--disable-backgrounding-occluded-windows'
]
const uncapped = process.argv.includes('--uncapped')
if (uncapped) args.push('--disable-frame-rate-limit', '--disable-gpu-vsync')
const browser = await chromium.launch({ channel: 'chrome', headless: true, args })
try {
  const width = mode === '4k' || mode === 'cover' ? 3840 : mode === 'bench' ? 1920 : 1408
  const height = (width * 9) / 16
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 })
  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type())) console.error(m.text().slice(0, 1400))
  })
  page.on('pageerror', console.error)
  await page.goto(
    server.resolvedUrls.local[0] + 'scenes/alderwick/?capture' + (mode === 'cover' ? '&ultra' : '')
  )
  await page.waitForFunction(() => window.studio || window.failed, null, { timeout: 45000 })
  const failure = await page.evaluate(() => window.failed)
  if (failure) throw Error(failure)
  const gpu = await page.evaluate(() => studio.engine.gpu)
  console.log({ gpu, width, height })
  const out = join(reports, 'alderwick')
  if (mode !== 'cover') {
    mkdirSync(out, { recursive: true })
    console.log('Results in ' + out)
  }
  if (mode === 'bench' || mode === '4k') {
    const report = await page.evaluate(async () => {
      const { engine, shot } = studio
      const frames = 360
      for (let i = 0; i < 48; i++) {
        engine.render(shot(i / 24), i / 24, 1 / 24)
        if (i % 3 === 2) await engine.ready()
      }
      const timings = []
      let prev = -1,
        then = performance.now()
      const start = then
      for (let i = 0; i < frames; i++) {
        const t = (i * 20) / frames,
          pose = shot(t)
        engine.render(pose, t, 20 / frames, pose.index !== prev)
        prev = pose.index
        if (i % 3 === 2) {
          await engine.ready()
          const now = performance.now()
          timings.push((now - then) / 3)
          then = now
        }
      }
      timings.sort((a, b) => a - b)
      const next = () => new Promise((resolve) => requestAnimationFrame(resolve))
      const samples = []
      // Bound frames in flight. With VSync off the callback can otherwise
      // run thousands of times per second while the GPU is still rendering.
      let prior = Promise.resolve()
      async function pace() {
        const fence = engine.ready()
        await prior
        prior = fence
        await next()
        return performance.now()
      }
      await next()
      const first = performance.now()
      let last = first
      for (let i = 0; i < frames; i++) {
        const t = (i * 20) / frames,
          pose = shot(t)
        engine.render(pose, t, 20 / frames, pose.index !== prev)
        prev = pose.index
        const stamp = await pace()
        samples.push(stamp - last)
        last = stamp
      }
      await engine.ready()
      const finished = performance.now()
      samples.sort((a, b) => a - b)
      // Control pass: present only a changing clear colour on the same canvas.
      // A virtual display can constrain callbacks independently of shader cost.
      const ctx = studio.canvas.getContext('webgpu')
      const { device } = ctx.getConfiguration()
      const framesInControl = 120
      await next()
      const began = performance.now()
      for (let i = 0; i < framesInControl; i++) {
        const enc = device.createCommandEncoder()
        const view = ctx.getCurrentTexture().createView()
        const clearValue = [i / framesInControl, 0.05, 0.05, 1]
        const pass = enc.beginRenderPass({
          colorAttachments: [{ view, loadOp: 'clear', clearValue, storeOp: 'store' }]
        })
        pass.end()
        device.queue.submit([enc.finish()])
        await pace()
      }
      await engine.ready()
      if (window.failed) throw Error(window.failed)
      return {
        frames,
        elapsedMs: then - start,
        fps: (1000 * frames) / (then - start),
        medianMs: timings[60],
        p95Ms: timings[114],
        rafFps: (1000 * frames) / (finished - first),
        rafP95Ms: samples[Math.floor(frames * 0.95)],
        clearOnlyFps: (1000 * framesInControl) / (performance.now() - began)
      }
    })
    const result = { gpu, width, height, uncapped, browser: browser.version(), ...report }
    console.log(result)
    const suffix = uncapped ? '-uncapped' : ''
    const json = JSON.stringify(result, null, 2) + '\n'
    writeFileSync(join(out, mode + suffix + '.json'), json)
    if (process.env.GITHUB_STEP_SUMMARY)
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, '\n```json\n' + json + '```\n')
  }
  if (mode === 'stills' || mode === 'cover') {
    for (const t of mode === 'cover' ? [0] : [0, 5.4, 10.5, 13, 17.9, 22]) {
      const image = await page.evaluate(async (t) => {
        const { engine, shot, player, canvas } = studio
        const pose = t === 0 || t > 20 ? player.pose(0) : shot(t)
        if (t > 20) pose.yaw = Math.PI
        for (let i = 0; i < 16; i++) {
          engine.render(pose, t, 0.016, i === 0)
          if (i % 4 === 3) await engine.ready()
        }
        return canvas.toDataURL('image/png').split(',')[1]
      }, t)
      const frame = Buffer.from(image, 'base64')
      if (mode === 'cover') {
        await sharp(frame)
          .resize(1920)
          .webp({ quality: 88 })
          .toFile(assetPath('alderwick', 'media/preview.webp'))
        record('alderwick', ['media/preview.webp'])
      } else writeFileSync(join(out, 'frame-' + t + '.png'), frame)
    }
  }
} finally {
  await browser.close()
  await server.close()
}
