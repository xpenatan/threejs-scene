import { mkdirSync, writeFileSync, readFileSync, renameSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { exportScene } from './export.js'
import { buildStation } from '../src/world.js'
import { bake, seed } from '../src/layout.js'

const fast = process.argv.includes('--preview')
const verify = process.argv.includes('--verify')
const samples = fast ? 8 : 768
const exe = '.cache/tracer' + (process.platform === 'win32' ? '.exe' : '')
mkdirSync('.cache', { recursive: true })
function run(command, args) {
  const result = spawnSync(command, args, { stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
run(process.env.CXX || 'g++', ['-std=c++17', '-O3', '-pthread', 'tools/tracer.cpp', '-o', exe])
const { cells } = buildStation()
const v = bake.volume
const { scene, triangles } = await exportScene(cells)
writeFileSync('.cache/station.bin', scene)
const dst = fast ? '.cache/preview.bin' : verify ? '.cache/verify.bin' : '.cache/indirect.bin'
run(exe, ['.cache/station.bin', dst, String(samples)])
const bin = readFileSync(dst)
const count = bake.maps.reduce((n, m) => n + m.w * m.h * 4, 0) + v.dims.reduce((a, b) => a * b) * 8
if (bin.length !== count * 4 || !new Float32Array(bin.buffer, bin.byteOffset, count).every(Number.isFinite))
  throw Error('Invalid bake output')
const hash = (b) => createHash('sha256').update(b).digest('hex')
const manifest = {
  seed,
  triangles,
  samples,
  bounces: 5,
  scene: hash(scene),
  tracer: hash(readFileSync('tools/tracer.cpp')),
  output: hash(bin)
}
if (verify && manifest.output !== hash(readFileSync('media/indirect.bin')))
  throw Error('Different irradiance output')
if (!fast && !verify) {
  renameSync(dst, 'media/indirect.bin')
  writeFileSync('art/bake.json', JSON.stringify(manifest, null, 2) + '\n')
}
console.log(manifest)
