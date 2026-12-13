// Stage only the built site in an isolated index. Never touch the checkout, its
// branch or its index. Git rejects the push if another publisher wins.
import { execFileSync } from 'node:child_process'
import { existsSync, unlinkSync } from 'node:fs'
import { site, work } from './paths.js'
import { prepare, assets, assetPath } from './assets.js'
import { resolve, join } from 'node:path'
import { scenes } from './scenes.js'

const git = (args, env = process.env) => execFileSync('git', args, { encoding: 'utf8', env }).trim()
if (!existsSync(join(site, 'index.html')) || !existsSync(join(site, '.nojekyll')))
  throw Error('Build the site first')
const catalog = scenes()
if (!catalog.length) throw Error('No scenes found')
for (const { id } of catalog) {
  if (!existsSync(join(site, 'scenes', id, 'index.html'))) throw Error('Missing build for ' + id)
}
const id = git(['rev-parse', '--short', 'HEAD'])
const ref = 'refs/heads/gh-pages'
const previous = git(['ls-remote', 'origin', ref]).split(/\s/)[0]
if (previous) git(['fetch', '--quiet', 'origin', ref])
const index = resolve(work, 'deploy-' + process.pid + '.index')
const env = { ...process.env, GIT_INDEX_FILE: index }
const opts = ['--git-dir=' + git(['rev-parse', '--absolute-git-dir']), '--work-tree=' + site]
try {
  git([...opts, 'add', '-f', '--all'], env)
  // Keep the original scans with the Pages assets for texture rebuilds.
  // They are never loaded by the browser.
  for (const { id } of catalog) {
    await prepare(id, 'art')
    for (const [name, hash] of Object.entries(assets(id))) {
      const path = 'scenes/' + id + '/' + name
      if (name.startsWith('art/')) {
        const oid = git(['hash-object', '-w', '--', assetPath(id, name)])
        git(['update-index', '--add', '--cacheinfo', '100644', oid, path], env)
      }
      if (git(['rev-parse', ':' + path], env) !== hash) throw Error('Asset changed during build ' + name)
    }
  }
  const tree = git([...opts, 'write-tree'], env)
  const paths = git(['ls-tree', '--name-only', tree]).split('\n')
  const expected = ['.nojekyll', 'assets', 'index.html', 'scenes'].sort()
  if (paths.sort().join() !== expected.join()) throw Error('Unexpected deployment tree ' + paths.join())
  const built = git(['ls-tree', '--name-only', tree + ':scenes'])
    .split('\n')
    .sort()
  if (
    built.join() !==
    catalog
      .map((scene) => scene.id)
      .sort()
      .join()
  )
    throw Error('Unexpected scene folders')
  if (previous && git(['rev-parse', previous + '^{tree}']) === tree) {
    console.log('Pages is up to date')
  } else {
    const commit = git([
      'commit-tree',
      tree,
      ...(previous ? ['-p', previous] : []),
      '-m',
      'Publish scene library ' + id
    ])
    git(['push', 'origin', commit + ':' + ref])
    console.log('Published ' + commit)
  }
} finally {
  if (existsSync(index)) unlinkSync(index)
}
