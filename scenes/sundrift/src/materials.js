import { random } from '../../../engine/random.js'
function canvas(size) {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  return c.getContext('2d')
}
function lettering() {
  const g = canvas(2048)
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  function spaced(text, center, y, size, spacing) {
    g.font = '600 ' + size + 'px Arial'
    const glyphs = Array.from(text)
    let pen = center - (g.measureText(text).width + spacing * (glyphs.length - 1)) / 2
    for (const c of glyphs) {
      const width = g.measureText(c).width
      g.fillText(c, pen + width * 0.5, y)
      pen += width + spacing
    }
  }
  for (let i = 0; i < 2; i++) {
    g.fillStyle = g.strokeStyle = i ? '#112925' : '#fff4d7'
    g.lineWidth = 17
    g.lineCap = 'round'
    g.beginPath()
    for (let j = 0; j < 3; j++) {
      const y = 51 + j * 33 + 256 * i
      g.moveTo(663, y)
      g.bezierCurveTo(915, y - 64, 1093, y + 58, 1357, y)
    }
    g.stroke()
    g.save()
    g.translate(0, 197 + 256 * i)
    g.scale(1, 0.49)
    spaced('SUNDRIFT', 1024, 0, 193, 88)
    g.restore()
  }
  g.fillStyle = '#fff2d3'
  g.save()
  g.translate(0, 643)
  g.scale(1, 0.51)
  spaced('CHANGING ROOMS', 1024, 0, 129, 25)
  g.restore()
  g.fillStyle = '#06171d'
  g.fillRect(0, 768, 2048, 256)
  g.fillStyle = '#c6ffd5'
  g.save()
  g.translate(0, 895)
  g.scale(1, 0.51)
  spaced('0.0     00:00     0.0', 1024, 0, 172, 20)
  g.restore()
  g.fillStyle = '#123934'
  g.save()
  g.translate(0, 1156)
  g.scale(1, 0.51)
  spaced('FITNESS STUDIO', 1024, 0, 136, 43)
  g.restore()

  g.save()
  g.translate(0, 1408)
  g.scale(1, 0.5)
  spaced('1.40 m', 1024, 0, 220, 30)
  g.restore()
  for (let i = 0; i < 15; i++) {
    g.fillStyle = '#f1e8cc'
    let x = (i % 8) * 256 + 128,
      y = 1664 + 256 * Math.floor(i / 8)
    g.font = 'bold 102px Arial'
    g.fillText(String(2 + i * 2), x, y - 10)
    g.font = 'bold 37px Arial'
    g.fillText('KG', x, y + 53)
  }
  return g.canvas
}
function grain() {
  const g = canvas(512),
    rng = random(178),
    data = g.createImageData(512, 512)
  const a = data.data
  for (let c = 0; c < 3; c++)
    for (let n = 4 << c; n <= 512; n *= 2) {
      const samples = Array.from({ length: n * n }, () => rng(-1, 1))
      const wrap = (x, y) => samples[(x % n) + (y % n) * n]
      const fade = (x) => x * x * (3 - 2 * x)
      for (let y = 0; y < 512; y++)
        for (let x = 0; x < 512; x++) {
          const u = (x * n) / 512,
            v = (y * n) / 512,
            i = Math.floor(u),
            j = Math.floor(v),
            s = fade(u - i),
            t = fade(v - j)
          const value =
            (wrap(i, j) * (1 - s) + wrap(i + 1, j) * s) * (1 - t) +
            (wrap(i, j + 1) * (1 - s) + wrap(i + 1, j + 1) * s) * t
          const offset = 4 * (y * 512 + x)
          a[offset + c] = (n === 4 << c ? 128 : a[offset + c]) + value * 95 * ((4 * (1 << c)) / n) ** 0.68
          a[offset + 3] = 255
        }
    }
  g.putImageData(data, 0, 0)
  return g.canvas
}
export async function materials(load) {
  const names = ['stone', 'wood', 'tile', 'palm']
  const maps = await Promise.all(['', '-bump'].flatMap((s) => names.map((n) => load(n + s + '.webp'))))
  return [maps.slice(0, 4), [...maps.slice(4), await load('contact.webp')], [lettering()], [grain()]]
}
