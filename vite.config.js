import { defineConfig } from 'vite'
import { scenes } from './tools/scenes.js'

export default defineConfig({
  appType: 'mpa',
  base: './',
  define: { __SCENES__: JSON.stringify(scenes()) }
})
