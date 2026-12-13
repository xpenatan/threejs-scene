import { chromium } from 'playwright-core'
import { createServer, preview } from 'vite'
import { existsSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { scenes } from './scenes.js'

const target = process.argv[2]
const options = { host: '127.0.0.1', port: 5374 }
let server
if (target === '--dev') {
  server = await createServer({ server: options })
  await server.listen()
} else if (!target) server = await preview({ preview: options })
const url = server?.resolvedUrls.local[0] ?? target
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
try {
  mkdirSync('artifacts', { recursive: true })
  const catalog = scenes()
  const page = await browser.newPage()
  const errors = []
  const requests = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('request', (req) => requests.push(new URL(req.url()).pathname))
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  for (const [width, height] of [
    [390, 844],
    [1440, 810]
  ]) {
    await page.setViewportSize({ width, height })
    await page.goto(url)
    await page.waitForSelector('.launch')
    assert.equal(await page.locator('.launch').count(), catalog.length)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await page.evaluate(() => Promise.all(Array.from(document.images, (img) => img.decode())))
    await page.screenshot({ path: 'artifacts/gallery-' + width + '.png', fullPage: true })
  }
  assert.ok(!requests.some((path) => /\/maps\/|indirect\.bin/.test(path)), 'gallery loaded scene assets')
  for (const { id, title } of catalog) {
    await page.setViewportSize({ width: 1440, height: 810 })
    const link = page.getByRole('link', { name: 'Explore ' + title, exact: true })
    const path = new URL('scenes/' + id + '/', url)
    await link.click()
    await page.waitForURL(path.href)
    const module = 'scenes/' + id + '/tools/smoke.js'
    if (existsSync(module)) await (await import('../' + module)).smoke(page)
    else await page.goto(url)
    assert.equal(page.url(), url)
  }
  assert.deepEqual(errors, [])
  console.log({ url, scenes: catalog.length, errors })
} finally {
  await browser.close()
  await server?.close()
}
