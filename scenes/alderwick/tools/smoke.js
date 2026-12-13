import assert from 'node:assert/strict'
import sharp from 'sharp'

export async function smoke(page) {
  await page.waitForFunction(() => window.failed || !document.querySelector('#enter').disabled, null, {
    timeout: 60000
  })
  assert.equal(await page.evaluate(() => window.failed), undefined)
  await page.waitForTimeout(800)
  assert.ok(await page.isVisible('#library'))
  await page.screenshot({ path: 'artifacts/entry.png' })
  await page.click('#enter')
  await page.waitForSelector('body.playing')
  assert.ok(await page.isHidden('#library'))
  const lock = await page.evaluate(() => !!document.pointerLockElement)
  const before = await page.screenshot()
  await page.keyboard.down('w')
  await page.waitForTimeout(1450)
  await page.keyboard.up('w')
  await page.keyboard.down('ArrowRight')
  await page.waitForTimeout(350)
  await page.keyboard.up('ArrowRight')
  await page.keyboard.press('m')
  await page.keyboard.down('c')
  await page.waitForTimeout(460)
  const after = await page.screenshot({ path: 'artifacts/walk.png' })
  await page.keyboard.up('c')
  const thumb = (image) => sharp(image).resize(96, 54).removeAlpha().raw().toBuffer()
  const a = await thumb(before),
    b = await thumb(after)
  const difference = a.reduce((v, x, i) => v + Math.abs(x - b[i]), 0) / a.length
  assert.ok(difference > 12, 'no visible player motion')
  await page.keyboard.press('p')
  await page.keyboard.press('r')
  await page.waitForFunction(() => document.querySelector('canvas').width === 1080)
  await page.waitForFunction(() => document.querySelector('#status').textContent.includes('fps'))
  const results = await page.locator('#status').textContent()
  await page.keyboard.press('Escape')
  await page.waitForFunction(() => !document.pointerLockElement)
  await page.waitForSelector('body:not(.playing)')
  await page.click('#enter')
  await page.waitForSelector('body.playing')
  await page.setViewportSize({ width: 980, height: 620 })
  await page.waitForTimeout(380)
  assert.equal(await page.evaluate(() => window.failed), undefined)

  await page.keyboard.press('Escape')
  await page.waitForFunction(() => !document.pointerLockElement)
  await page.click('#library')
  await page.waitForSelector('.launch')
  console.log({ lock, difference, results })
}
