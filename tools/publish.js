// Stage only dist/ in an isolated index. Never touch the checkout, its
// branch or its index. Git rejects the push if another publisher wins.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, unlinkSync } from 'node:fs'
import { resolve } from 'node:path'
import { scenes } from './scenes.js'

const git = (args, env = process.env) => execFileSync('git', args, { encoding: 'utf8', env }).trim()
if (!existsSync('dist/index.html') || !existsSync('dist/.nojekyll')) throw Error('Build the site first')
const catalog = scenes()
if (!catalog.length) throw Error('No scenes found')
for (const { id } of catalog) {
  if (!existsSync('dist/scenes/' + id + '/index.html')) throw Error('Missing build for ' + id)
}
const id = git(['rev-parse', '--short', 'HEAD'])
const ref = 'refs/heads/gh-pages'
const previous = git(['ls-remote', 'origin', ref]).split(/\s/)[0]
if (previous) git(['fetch', '--quiet', 'origin', ref])
mkdirSync('.cache', { recursive: true })
const index = resolve('.cache', 'deploy-' + process.pid + '.index')
const env = { ...process.env, GIT_INDEX_FILE: index }
const opts = ['--git-dir=' + git(['rev-parse', '--absolute-git-dir']), '--work-tree=' + resolve('dist')]
try {
  git([...opts, 'add', '-f', '--all'], env)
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
