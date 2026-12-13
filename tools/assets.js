import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { root, mediaDir, artDir } from './paths.js'

const manifest = (id, dir = join(root, 'scenes')) => join(dir, id, 'assets.json')
const digest = (data) =>
  createHash('sha1')
    .update('blob ' + data.length + '\0')
    .update(data)
    .digest('hex')

export function assets(id, dir) {
  const path = manifest(id, dir)
  if (!existsSync(path)) return {}
  const entries = JSON.parse(readFileSync(path, 'utf8'))
  for (const [name, hash] of Object.entries(entries)) {
    if (!/^(art|media)\/(?:[\w-]+\/)*[\w-]+\.[\w]+$/.test(name) || !/^[0-9a-f]{40}$/.test(hash))
      throw Error('Invalid asset in ' + path)
  }
  return entries
}

// A regular clone already has the gh-pages blobs. ZIP and shallow checkouts
// can use the published copy, verified against the same Git object ID.
async function load(id, name, hash) {
  try {
    return execFileSync('git', ['cat-file', 'blob', hash], {
      cwd: root,
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore']
    })
  } catch {
    const url = 'https://raw.githubusercontent.com/xpenatan/threejs-scene/gh-pages/scenes/' + id + '/' + name
    const response = await fetch(url, { signal: AbortSignal.timeout(60000) })
    if (!response.ok) throw Error('Could not load ' + name + ' from gh-pages (HTTP ' + response.status + ')')
    return Buffer.from(await response.arrayBuffer())
  }
}

export function assetPath(id, name) {
  if (name.startsWith('media/')) return join(mediaDir(id), name.slice(6))
  return join(artDir(id), name.slice(4))
}

export async function prepare(id, group = 'media') {
  const files = Object.entries(assets(id)).filter(([name]) => name.startsWith(group + '/'))
  await Promise.all(
    files.map(async ([name, hash]) => {
      const path = assetPath(id, name)
      if (existsSync(path) && digest(readFileSync(path)) === hash) return
      const data = await load(id, name, hash)
      if (digest(data) !== hash)
        throw Error('Incorrect version of ' + name + '. Fetch the gh-pages branch and retry.')
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, data)
    })
  )
}

// Regeneration changes only the content IDs in this checkout.
export function record(id, names) {
  const entries = assets(id)
  for (const name of names) {
    if (!Object.hasOwn(entries, name)) throw Error('Unknown scene asset ' + name)
    entries[name] = digest(readFileSync(assetPath(id, name)))
  }
  writeFileSync(manifest(id), JSON.stringify(entries, null, 2) + '\n')
}
