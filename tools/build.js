import { build } from 'vite'
import { cpSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { scenes } from './scenes.js'

const catalog = scenes()
await build()

// Each HTML entry has its own bundle, worker URLs and asset directory.
for (const { id } of catalog) {
  const root = resolve('scenes', id)
  const outDir = resolve('dist/scenes', id)
  await build({
    configFile: false,
    root,
    base: './',
    publicDir: false,
    build: { outDir, emptyOutDir: false }
  })
  const media = join(root, 'media')
  if (existsSync(media)) cpSync(media, join(outDir, 'media'), { recursive: true })
}
