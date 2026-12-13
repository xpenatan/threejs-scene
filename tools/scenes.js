import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { root as projectRoot } from './paths.js'
import { assets } from './assets.js'
import { join } from 'node:path'

// A scene needs only an HTML entry and a manifest. Optional npm workspaces
// let scenes with their own build tools keep their scripts and dependencies.
export function scenes(root = join(projectRoot, 'scenes')) {
  const result = []
  for (const dir of readdirSync(root, { withFileTypes: true })) {
    const id = dir.name
    const folder = join(root, id)
    const manifest = join(folder, 'scene.json')
    if (!dir.isDirectory() || !existsSync(manifest)) continue
    const info = JSON.parse(readFileSync(manifest, 'utf8'))
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw Error('Invalid scene folder ' + folder)
    if (!info.title?.trim() || !existsSync(join(folder, 'index.html'))) {
      throw Error(folder + ' needs a title and index.html')
    }
    if (
      info.preview &&
      (!/^[\w.-]+\.(webp|jpe?g|png)$/i.test(info.preview) ||
        (!existsSync(join(folder, 'media', info.preview)) &&
          !Object.hasOwn(assets(id, root), 'media/' + info.preview)))
    )
      throw Error('Invalid preview in ' + folder)
    result.push({ ...info, id })
  }
  return result.sort((a, b) => a.id.localeCompare(b.id))
}
