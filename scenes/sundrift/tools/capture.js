import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import sharp from 'sharp'
import { join } from 'node:path'
import { mkdirSync } from 'node:fs'
import { assetPath, record } from '../../../tools/assets.js'
import { reports, root } from '../../../tools/paths.js'

const cover = process.argv[2] === 'cover'
const bench = process.argv[2] === 'bench'
const output = join(reports, 'sundrift')
mkdirSync(output, { recursive: true })
const width = cover ? 3840 : 1440,
  height = (width * 9) / 16
const server = await createServer({ root, server: { host: '127.0.0.1', port: 5348 }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
try {
  const page = await browser.newPage({ viewport: { width, height } })
  page.on('console', (m) => {
    if (['warning', 'error'].includes(m.type())) console.log(m.text().slice(0, 1800))
  })
  page.on('pageerror', console.error)
  await page.goto(server.resolvedUrls.local[0] + 'scenes/sundrift/?capture' + (cover ? '&ultra' : ''))
  await page.waitForFunction(() => window.studio || window.failed, null, { timeout: 28000 })
  const failure = await page.evaluate(() => window.failed)
  if (failure) throw Error(failure)
  await page.waitForTimeout(480)
  console.log(output, await page.evaluate(() => studio.engine.gpu))
  const views = {
    pool: null,
    ladder: [1.93, 1.65, -9.28, -2.46, -0.422],
    handrails: [2.255, 0.535, -7.1, -1.88, -0.184],
    steps: [4.51, 1.65, -6.46, Math.PI / 2, -1.18],
    door: [0, 1.65, 8.2, Math.PI, 0.177],
    gym: [10.61, 1.65, 7.2, 0.157, -0.12],
    reverse: [4.31, 1.65, -9.91, 2.66, -0.217],
    shark: [-2.66, 0.53, 7.88, -0.17, -0.182],
    deck: [-5.49, 1.65, 1.42, -1.01, -0.161],
    weights: [8.4, 1.65, -7.536, -1.97, -0.18]
  }
  if (bench) {
    for (const width of [1920, 3840]) {
      await page.setViewportSize({ width, height: (width * 9) / 16 })
      await page.waitForFunction((w) => studio.canvas.width === w, width)
      console.log(
        await page.evaluate(async () => {
          const { engine, player, toys, canvas } = studio
          const tick = () => new Promise((resolve) => requestAnimationFrame(resolve))
          const frames = []
          const draw = (time, dt) => {
            player.step(dt, { x: 0, z: -1 })
            toys.update(time, dt, player)
            engine.render(player.pose(time), time, dt)
          }
          for (let i = 0; i < 30; i++) {
            draw(i / 60, 1 / 60)
            await tick()
          }
          await engine.ready()
          let last = await tick(),
            start = last
          while (last - start < 4000) {
            const now = await tick(),
              dt = (now - last) * 0.001
            draw(0.5 + (now - start) * 0.001, dt)
            frames.push(now - last)
            if (frames.length % 3 === 0) await engine.ready()
            last = now
          }
          await engine.ready()
          if (window.failed) throw Error(window.failed)
          frames.sort((a, b) => a - b)
          return {
            width: canvas.width,
            height: canvas.height,
            fps: Math.round((1000 * frames.length) / (last - start)),
            p95ms: frames[Math.floor(frames.length * 0.95)].toFixed(2)
          }
        })
      )
      if (width === 3840) break
      await page.reload()
      await page.waitForFunction(() => window.studio || window.failed, null, { timeout: 28000 })
    }
  } else
    for (const [name, view] of Object.entries(views)) {
      const triangles = await page.evaluate(async (view) => {
        const { engine, player, toys } = window.studio
        const pose = player.pose(0)
        if (view) {
          pose.position.set(...view.slice(0, 3))
          pose.yaw = view[3]
          pose.pitch = view[4]
        }
        let triangles
        for (let j = 0; j < 14; j++) {
          const t = 1.5 + j / 120
          toys.update(t, 1 / 120)
          triangles = engine.render(pose, t, 1 / 60, j === 0)
          if ((j + 1) % 4 === 0) await engine.ready()
        }
        await engine.ready()
        if (window.failed) throw Error(window.failed)
        return triangles
      }, view)
      const pixels = await page.screenshot()
      console.log(name, triangles)
      if (cover) {
        await sharp(pixels).png().toFile(join(output, 'pool-4k.png'))
        await sharp(pixels)
          .resize(1920)
          .webp({ quality: 94 })
          .toFile(assetPath('sundrift', 'media/preview.webp'))
        record('sundrift', ['media/preview.webp'])
        break
      }
      await sharp(pixels)
        .png()
        .toFile(join(output, name + '.png'))
    }
} finally {
  await browser.close()
  await server.close()
}
