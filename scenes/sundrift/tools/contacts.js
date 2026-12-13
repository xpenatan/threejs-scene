import sharp from 'sharp'

// Project the club onto its deck. Three height bands soften the contact
// shadow in proportion to clearance underneath each piece of furniture.
export async function contacts(cells, path) {
  const size = 1024
  const clearances = [0.16, 0.41, 1.21]
  const masks = clearances.map(() => Buffer.alloc(size * size))
  const point = (a, i) => [((a[i] + 7.2) / 21.6) * size, ((a[i + 2] + 12) / 24) * size, a[i + 1] - 0.09]
  for (const { vertices: v, indices, kind } of cells) {
    if (kind !== 'static') continue
    for (let j = 0; j < indices.length; j += 3) {
      const offset = indices[j] * 12
      if (v[offset + 11] === 5) continue
      const [ax, ay, h] = point(v, offset)
      const [bx, by, k] = point(v, indices[j + 1] * 12)
      const [cx, cy, l] = point(v, indices[j + 2] * 12)
      if (Math.min(h, k, l) > 1.21 || Math.max(h, k, l) < 0.022) continue
      const det = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay)
      if (Math.abs(det) < 0.001) continue
      const x0 = Math.max(0, Math.floor(Math.min(ax, bx, cx))),
        x1 = Math.min(size, Math.ceil(Math.max(ax, bx, cx)))
      const y0 = Math.max(0, Math.floor(Math.min(ay, by, cy))),
        y1 = Math.min(size, Math.ceil(Math.max(ay, by, cy)))
      for (let y = y0; y < y1; y++)
        for (let x = x0; x < x1; x++) {
          const s = ((x + 0.5 - ax) * (cy - ay) - (cx - ax) * (y + 0.5 - ay)) / det
          const t = ((bx - ax) * (y + 0.5 - ay) - (x + 0.5 - ax) * (by - ay)) / det
          if (s < 0 || t < 0 || s + t > 1) continue
          const height = h + s * (k - h) + t * (l - h)
          for (let i = 0; i < 3; i++) if (height < clearances[i]) masks[i][y * size + x] = 255
        }
    }
  }
  const raw = { width: size, height: size, channels: 1 }
  const [a, b, c] = await Promise.all(
    masks.map((mask, i) => sharp(mask, { raw }).blur([1.6, 5.8, 14][i]).greyscale().raw().toBuffer())
  )
  const result = Buffer.alloc(size * size)
  for (let i = 0; i < result.length; i++) result[i] = 255 - 0.37 * a[i] - 0.224 * b[i] - 0.23 * c[i]
  await sharp(result, { raw }).resize(512).webp({ lossless: true }).toFile(path)
}
