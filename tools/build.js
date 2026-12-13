import { build } from 'vite'
import { cpSync, existsSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { scenes } from './scenes.js'
import { prepare, assets, assetPath } from './assets.js'
import { site } from './paths.js'
import { glsl } from './glsl.js'

const catalog = scenes()
await build()
writeFileSync(join(site, '.nojekyll'), '')

for (const { id } of catalog) {
  const root = resolve('scenes', id)
  const outDir = join(site, 'scenes', id)
  await build({
    configFile: false,
    root,
    base: './',
    plugins: [glsl()],
    publicDir: false,
    build: { outDir, emptyOutDir: false }
  })
  const media = join(root, 'media')
  if (existsSync(media)) cpSync(media, join(outDir, 'media'), { recursive: true })
  await prepare(id)
  for (const name of Object.keys(assets(id))) {
    if (name.startsWith('media/')) cpSync(assetPath(id, name), join(outDir, name))
  }
}
console.log('Built ' + site)
