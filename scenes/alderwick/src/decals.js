// Original printed matter on a 4x4 texture sheet.
export function decals() {
  const c = document.createElement('canvas')
  c.width = c.height = 2048
  const ctx = c.getContext('2d')
  const cream = '#eddfbb',
    navy = '#112334',
    gold = '#bc904a'
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  function text(s, x, y, font, fill = cream, max = 484) {
    ctx.fillStyle = fill
    ctx.font = font
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(s, x, y, max)
  }
  function circle(x, y, r, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  function tile(i, base = navy) {
    ctx.setTransform(1, 0, 0, 1, (i % 4) * 512, (i >> 2) * 512)
    rect(0, 0, 512, 512, base)
    rect(9, 9, 494, 494, cream)
    rect(16, 16, 480, 480, base)
  }
  ctx.translate(256, 256)
  circle(0, 0, 252, '#29271f')
  circle(0, 0, 243, cream)
  const numbers = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  for (let i = 0; i < 60; i++) {
    rect(-2, -231, 4, i % 5 ? 12 : 21, '#44382c')
    if (i % 5 === 0) text(numbers[i / 5], 0, -177, 'bold 48px Georgia', '#271f18')
    ctx.rotate(Math.PI / 30)
  }
  text('ALDERWICK', 0, -79, 'bold 18px Georgia', '#53422a')
  text('1894', 0, -54, '14px Georgia', '#53422a')
  for (const [angle, len, w] of [
    [3.767, 129, 14],
    [0.438, 201, 9]
  ]) {
    ctx.save()
    ctx.rotate(angle)
    rect(-w / 2, -len, w, len + 43, '#261f17')
    circle(0, -len * 0.77, w, '#261f17')
    ctx.restore()
  }
  circle(0, 0, 18, '#302313')
  circle(0, 0, 8, gold)
  tile(1)
  text('4', 256, 284, 'bold 448px Georgia')
  tile(2, '#1d312e')
  text('DEPARTURES', 256, 48, 'bold 48px Arial')
  rect(29, 83, 453, 2, gold)
  const towns = [
    'Briar Quay',
    'Port Aster',
    'Loxley',
    'New Ash',
    'Rowan Junction',
    'Mereford',
    'West Harbour',
    'Glen Hurst',
    'Hollow Hill'
  ]
  for (let i = 0; i < 14; i++) {
    const y = 107 + i * 27
    text(
      ('0' + (6 + (i >> 2))).slice(-2) + ':' + ['02', '18', '27', '49'][i % 4],
      84,
      y,
      '25px monospace',
      gold
    )
    text(towns[i % 9].toUpperCase(), 275, y, 'bold 20px monospace', cream, 221)
    text(String((i % 4) + 1), 445, y, 'bold 24px monospace')
    rect(32, y + 13, 448, 1, '#787363')
  }
  tile(3)
  text('A L D E R W I C K    C E N T R A L', 256, 279, 'bold 247px Georgia')
  tile(4)
  text('Way Out', 256, 260, 'bold 314px Arial')
  tile(5, '#382626')
  text('A  7 1 3', 256, 272, 'bold 351px Georgia')
  tile(6, '#70271d')
  text('END  OF  LINE', 256, 270, 'bold 288px Arial')
  tile(7)
  text('PLATFORMS', 256, 185, 'bold 149px Arial')
  text('1   2   3   4', 256, 370, 'bold 165px Arial')
  tile(8, '#814223')
  text('COASTAL', 256, 216, 'bold 208px Georgia')
  text('EXPRESS', 256, 365, 'bold 100px Georgia')
  tile(9, '#b46336')
  circle(256, 184, 112, '#f1d092')
  rect(19, 224, 474, 267, '#395766')
  for (let j = 0; j < 11; j++) rect(153 + j * 4, 224 + j * 11, 209 - 8 * j, 4, '#cd9e66')
  text('THE SEA', 256, 393, 'bold 86px Georgia')
  text('by  rail', 256, 453, 'italic 39px Georgia')
  tile(10)
  text('TICKETS', 256, 265, 'bold 312px Arial')
  return c
}
