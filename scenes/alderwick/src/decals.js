// Leave space around the enamel edges for anisotropic filtering. Each
// rectangle follows the proportions of its physical plate in the station.
export const sheetSize = 2048
export const plates = [
  [16, 16, 640, 640], // clock
  [688, 16, 512, 512], // platform
  [1248, 16, 768, 1172], // departures
  [16, 1822, 2016, 210], // station
  [16, 690, 624, 142], // exit
  [16, 864, 624, 180], // cab
  [16, 1072, 624, 202], // rail end
  [16, 1300, 624, 295], // concourse
  [16, 1626, 320, 160], // luggage
  [688, 560, 512, 781], // poster
  [688, 1376, 576, 111], // tickets
  [688, 1520, 512, 203] // carriage
]

export function plateUV(slot) {
  const [x, y, w, h] = plates[slot]
  const l = x / sheetSize,
    r = (x + w) / sheetSize,
    t = y / sheetSize,
    b = (y + h) / sheetSize
  return [l, b, r, b, r, t, l, t]
}

export function decals() {
  const c = document.createElement('canvas')
  c.width = c.height = sheetSize
  const ctx = c.getContext('2d')
  const cream = '#f6e7bf',
    navy = '#102537',
    gold = '#dfb372',
    green = '#182f2c'
  const figures = '"Times New Roman", serif'
  const serif = 'Georgia, "Times New Roman", serif',
    sans = 'Arial, sans-serif',
    mono = '"Courier New", monospace'
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  function circle(x, y, r, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  // Center the printed outline, including descenders and side bearings.
  // Scale both axes together so the letters keep the same proportions.
  function text(s, x, y, maxW, maxH, family = sans, fill = cream, spacing = 0, left = false) {
    ctx.save()
    ctx.font = 'bold 120px ' + family
    ctx.letterSpacing = spacing + 'px'
    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'
    const m = ctx.measureText(s)
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight
    const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent
    const scale = Math.min(maxW / w, maxH / h)
    ctx.translate(x, y)
    ctx.scale(scale, scale)
    ctx.fillStyle = fill
    ctx.fillText(s, m.actualBoundingBoxLeft - (left ? 0 : w / 2), m.actualBoundingBoxAscent - h / 2)
    ctx.restore()
  }
  function tile(i, base = navy, key = cream) {
    const [x, y, w, h] = plates[i]
    ctx.setTransform(1, 0, 0, 1, x, y)
    if (!i) return
    rect(0, 0, w, h, base)
    const inset = Math.min(14, h * 0.053)
    const thickness = Math.min(5, h * 0.024)
    const rim = inset + thickness
    rect(inset, inset, w - 2 * inset, h - 2 * inset, key)
    rect(rim, rim, w - 2 * rim, h - 2 * rim, base)
    for (const u of [rim * 1.64, w - rim * 1.64])
      for (const v of [rim * 1.64, h - rim * 1.64]) {
        circle(u, v, thickness * 1.33, '#120f0e')
        circle(u, v - 1, thickness, '#a88e66')
        rect(u - thickness * 0.68, v - 1, thickness * 1.36, 1.5, '#50412d')
      }
  }
  tile(0)
  ctx.translate(320, 320)
  circle(0, 0, 319, '#29271f')
  circle(0, 0, 307, cream)
  const numbers = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  for (let i = 0; i < 60; i++) {
    rect(-2, -287, 4, i % 5 ? 14 : 27, '#44382c')
    if (i % 5 === 0) text(numbers[i / 5], 0, -219, 105, 45, serif, '#271f18')
    ctx.rotate(Math.PI / 30)
  }
  text('ALDERWICK', 0, -105, 188, 20, serif, '#53422a', 10)
  text('1894', 0, -75, 70, 14, figures, '#53422a', 18)
  for (const [angle, len, w] of [
    [3.767, 162, 16],
    [0.438, 258, 10]
  ]) {
    ctx.save()
    ctx.rotate(angle)
    rect(-w / 2, -len, w, len + 46, '#261f17')
    circle(0, -len * 0.77, w, '#261f17')
    ctx.restore()
  }
  circle(0, 0, 21, '#302313')
  circle(0, 0, 10, gold)

  tile(1)
  text('4', 256, 256, 325, 344, figures)
  tile(2, green, gold)
  text('DEPARTURES', 384, 87, 584, 63, serif, cream, 6)
  rect(38, 146, 692, 4, gold)
  text('TIME', 133, 190, 148, 24, sans, gold, 14)
  text('DESTINATION', 262, 190, 344, 24, sans, gold, 14, true)
  text('PL.', 660, 190, 80, 24, sans, gold, 14)
  const rows = [
    ['06:02', 'Briar Quay', 1],
    ['06:18', 'Port Aster', 2],
    ['06:27', 'Loxley', 3],
    ['06:49', 'New Ash', 4],
    ['07:02', 'Rowan Junction', 1],
    ['07:18', 'Mereford', 2],
    ['07:27', 'West Harbour', 3],
    ['07:49', 'Glen Hurst', 4],
    ['08:02', 'Hollow Hill', 2],
    ['08:18', 'Briar Quay', 1],
    ['08:27', 'Port Aster', 3],
    ['08:49', 'Mereford', 4]
  ]
  for (const [i, [time, town, platform]] of rows.entries()) {
    const y = 264 + i * 70
    rect(39, y - 35, 690, 69, i % 2 ? '#172523' : '#1e2d2a')
    rect(39, y - 35, 690, 2, '#635b41')
    text(time, 133, y, 166, 32, mono, '#fcce82')
    text(town.toUpperCase(), 262, y, 333, 27, sans, cream, 0, true)
    text(String(platform), 660, y, 55, 32, mono)
  }
  for (const u of [230, 606]) rect(u, 229, 2, 840, '#655d45')
  rect(38, 1069, 692, 3, gold)
  text('ALDERWICK  CENTRAL', 384, 1112, 432, 22, serif, gold, 19)
  tile(3)
  text('ALDERWICK CENTRAL', 1008, 105, 1855, 111, serif, cream, 20)
  tile(4)
  text('Way Out', 312, 71, 522, 86, sans, cream, 6)
  for (const id of [5, 11]) {
    tile(id, '#382626', gold)
    const [, , w, h] = plates[id]
    text('A 713', w / 2, h / 2, w * 0.78, h * 0.58, figures, cream, 15)
  }
  tile(6, '#75291f')
  text('END OF LINE', 312, 101, 534, 78, sans, cream, 5)
  tile(7)
  text('PLATFORMS', 312, 83, 503, 66, sans, cream, 11)
  rect(68, 143, 488, 3, gold)
  for (let i = 0; i < 4; i++) text(String(i + 1), 117 + 130 * i, 210, 85, 75, figures)
  tile(8, '#804328')
  text('COASTAL', 160, 55, 254, 48, serif)
  text('EXPRESS', 160, 109, 237, 33, serif, cream, 16)
  tile(9, '#b45e35')
  circle(256, 252, 138, '#f4ce88')
  rect(20, 315, 472, 446, '#2c5265')
  for (let j = 0; j < 17; j++) rect(116 + j * 7, 315 + j * 12, 280 - j * 14, 6, '#d9a463')
  text('THE SEA', 256, 608, 404, 88, serif)
  text('BY RAIL', 256, 694, 248, 36, serif, gold, 36)
  tile(10)
  text('TICKETS', 288, 55.5, 477, 61, sans, cream, 19)
  return c
}
