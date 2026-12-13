import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, isAbsolute, sep } from 'node:path'
import { root as checkout, work, site } from '../tools/paths.js'
import { assets } from '../tools/assets.js'
import { scenes } from '../tools/scenes.js'

test('the library can discover multiple scenes without a manual registry', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'scene-library-'))
  const dirs = [root],
    files = new Set()
  function file(path, data) {
    writeFileSync(path, data)
    files.add(path)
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
  file(join(root, 'draft', 'assets.json'), JSON.stringify({ 'media/missing.webp': 'a'.repeat(40) }))
  assert.equal(scenes(root).length, 3)
  file(join(root, 'draft', 'assets.json'), JSON.stringify({ 'media/../escape.webp': 'a'.repeat(40) }))
  assert.throws(() => assets('draft', root), /Invalid asset/)
})
test('temporary files and browser bundles stay outside the checkout', () => {
  for (const directory of [work, site]) {
    const path = relative(checkout, directory)
    assert.ok(isAbsolute(path) || path.startsWith('..' + sep))
  }
})
test('every listed scene has an entry point and its advertised media', () => {
  const catalog = scenes()
  assert.ok(catalog.length > 0)
  for (const scene of catalog) assert.ok(scene.title.length)
})
