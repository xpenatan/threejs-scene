import assert from 'node:assert/strict'
import sharp from 'sharp'

export async function smoke(page) {
  await page.waitForFunction(() => window.failed || !document.querySelector('#enter').disabled, null, {
    timeout: 60000
  })
  assert.equal(await page.evaluate(() => window.failed), undefined)
  const frame = async () =>
    sharp(await page.screenshot())
      .resize(96, 54)
      .removeAlpha()
      .raw()
      .toBuffer()
  const difference = (a, b) => a.reduce((s, c, i) => s + Math.abs(b[i] - c), 0) / a.length
  await page.click('#enter')
  await page.waitForSelector('body.playing')
  assert.ok(await page.isHidden('#library'))
  const before = await frame()
  await page.keyboard.press('Space')
  await page.waitForTimeout(600)
  const pushed = await frame()
  assert.ok(difference(before, pushed) > 1)
  await page.keyboard.down('w')
  await page.waitForTimeout(1630)
  await page.keyboard.up('w')
  await page.keyboard.down('ArrowRight')
  await page.waitForTimeout(510)
  await page.keyboard.up('ArrowRight')
  const swimming = await frame()
  assert.ok(difference(pushed, swimming) > 12)
  await page.keyboard.press('p')
  await page.waitForFunction(() => document.querySelector('#status').textContent.includes('fps'))
  console.log('Sundrift', await page.locator('#status').textContent())
  await page.keyboard.press('Escape')
  await page.waitForSelector('body:not(.playing)')
  await page.setViewportSize({ width: 980, height: 620 })
  await page.click('#enter')
  await page.waitForSelector('body.playing')
  await page.waitForFunction(() => document.querySelector('canvas').width === 980)
  await page.keyboard.press('Escape')
  await page.waitForSelector('body:not(.playing)')
  assert.equal(await page.evaluate(() => window.failed), undefined)
  await page.click('#library')
  await page.waitForSelector('.launch')
}
