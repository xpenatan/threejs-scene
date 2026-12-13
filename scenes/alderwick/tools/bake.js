import { mkdirSync, mkdtempSync, rmSync, writeFileSync, readFileSync, renameSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { exportScene } from './export.js'
import { buildStation } from '../src/world.js'
import { bake, seed } from '../src/layout.js'
import { work, reports } from '../../../tools/paths.js'
import { assetPath, prepare, record } from '../../../tools/assets.js'

const fast = process.argv.includes('--preview')
const verify = process.argv.includes('--verify')
const samples = fast ? 8 : 768
const hash = (b) => createHash('sha256').update(b).digest('hex')
const lighting = assetPath('alderwick', 'media/indirect.bin')
await prepare('alderwick')
const scratch = mkdtempSync(join(work, 'bake-'))
try {
  const exe = join(scratch, process.platform === 'win32' ? 'tracer.exe' : 'tracer')
  const input = join(scratch, 'station.bin')
  const dst = join(scratch, 'indirect.bin')
  const { cells } = buildStation()
  const { scene, triangles } = await exportScene(cells)
  writeFileSync(input, scene)
  execFileSync(
    process.env.CXX || 'g++',
    ['-std=c++17', '-O3', '-pthread', '../../tools/tracer.cpp', '-o', exe],
    {
      stdio: 'inherit'
    }
  )
  execFileSync(exe, [input, dst, String(samples)], { stdio: 'inherit' })
  const bin = readFileSync(dst)
  const count =
    bake.maps.reduce((n, m) => n + m.w * m.h * 4, 0) + bake.volume.dims.reduce((a, b) => a * b) * 8
  if (bin.length !== count * 4 || !new Float32Array(bin.buffer, bin.byteOffset, count).every(Number.isFinite))
    throw Error('Invalid bake output')
  const manifest = {
    seed,
    triangles,
    samples,
    bounces: 5,
    scene: hash(scene),
    tracer: hash(readFileSync('../../tools/tracer.cpp')),
    output: hash(bin)
  }
  if (verify && manifest.output !== hash(readFileSync(lighting))) throw Error('Different irradiance output')
  if (fast) {
    const dir = join(reports, 'alderwick')
    mkdirSync(dir, { recursive: true })
    renameSync(dst, join(dir, 'preview.bin'))
    console.log('Preview in ' + dir)
  } else if (!verify) {
    renameSync(dst, lighting)
    record('alderwick', ['media/indirect.bin'])
    writeFileSync('bake.json', JSON.stringify(manifest, null, 2) + '\n')
  }
  console.log(manifest)
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
