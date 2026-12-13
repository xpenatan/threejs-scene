import { contacts } from './contacts.js'
import { club } from '../src/club.js'
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { assetPath, prepare, record } from '../../../tools/assets.js'
import { mediaDir } from '../../../tools/paths.js'

await prepare('sundrift', 'art')
const scan = sharp(assetPath('sundrift', 'art/surfaces.png'))
const { width, height } = await scan.metadata()
mkdirSync(mediaDir('sundrift'), { recursive: true })
const outputs = []
for (const [i, name] of ['stone', 'wood', 'tile', 'palm'].entries()) {
  const w = Math.floor(width / 2),
    h = Math.floor(height / 2),
    size = 512
  const rgb = await scan
    .clone()
    .extract({ left: (i % 2) * w + 6, top: (i >> 1) * h + 6, width: w - 12, height: h - 12 })
    .resize(size, size)
    .removeAlpha()
    .raw()
    .toBuffer()
  const normal = Buffer.alloc(rgb.length)
  const value = (x, y) => {
    const k = 3 * ((y & 511) * size + (x & 511))
    return 0.25 * rgb[k] + 0.58 * rgb[k + 1] + 0.17 * rgb[k + 2]
  }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const p = 3 * (y * size + x)
      normal[p] = Math.min(255, Math.max(0, 128 + value(x - 1, y) - value(x + 1, y)))
      normal[p + 1] = Math.min(255, Math.max(0, 128 + value(x, y - 1) - value(x, y + 1)))
      normal[p + 2] = value(x, y)
    }
  for (const [suffix, data] of [
    ['', rgb],
    ['-bump', normal]
  ]) {
    const path = 'media/' + name + suffix + '.webp'
    await sharp(data, { raw: { width: size, height: size, channels: 3 } })
      .webp({ quality: 95, smartSubsample: true })
      .toFile(assetPath('sundrift', path))
    outputs.push(path)
  }
}
await contacts(club().cells, assetPath('sundrift', 'media/contact.webp'))
record('sundrift', [...outputs, 'media/contact.webp'])
