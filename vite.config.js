import { defineConfig } from 'vite'
import { scenes } from './tools/scenes.js'
import { prepare } from './tools/assets.js'
import { publicDir, site } from './tools/paths.js'
import { glsl } from './tools/glsl.js'

export default defineConfig(async ({ command, isPreview }) => {
  const catalog = scenes()
  const dev = command === 'serve' && !isPreview
  if (dev) await Promise.all(catalog.map(({ id }) => prepare(id)))
  return {
    appType: 'mpa',
    base: './',
    plugins: [glsl()],
    publicDir: dev ? publicDir : false,
    build: { outDir: site, emptyOutDir: true },
    define: { __SCENES__: JSON.stringify(catalog) }
  }
})
