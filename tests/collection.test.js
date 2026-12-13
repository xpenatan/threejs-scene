import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { scenes } from '../tools/scenes.js'

test('the library can discover multiple scenes without a manual registry', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'scene-library-'))
  const dirs = [root],
    files = []
  function file(path, data) {
    writeFileSync(path, data)
    files.push(path)
  }
  t.after(() => {
    for (const path of files) unlinkSync(path)
    for (const dir of dirs.reverse()) rmdirSync(dir)
  })
  for (const id of ['river', 'draft', 'city']) {
    const dir = join(root, id)
    mkdirSync(dir)
    dirs.push(dir)
    file(join(dir, 'index.html'), '<h1>' + id + '</h1>')
    if (id !== 'draft') file(join(dir, 'scene.json'), JSON.stringify({ title: id }))
  }
  assert.deepEqual(
    scenes(root).map((s) => s.id),
    ['city', 'river']
  )
  file(join(root, 'draft', 'scene.json'), JSON.stringify({ title: 'Draft', preview: 'missing.webp' }))
  assert.throws(() => scenes(root), /Invalid preview/)
})
test('every listed scene has an entry point and its advertised media', () => {
  const catalog = scenes()
  assert.ok(catalog.length > 0)
  for (const scene of catalog) assert.ok(scene.title.length)
})
