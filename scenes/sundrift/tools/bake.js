import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { record } from '../../../tools/assets.js'
import { work, mediaDir } from '../../../tools/paths.js'
import { club } from '../src/club.js'
import { exportClub, hash } from './export.js'
import { bake, seed } from '../src/layout.js'

const { scene, triangles } = exportClub(club().cells)
const tracer = '../../tools/tracer.cpp'
const samples = 768
mkdirSync(mediaDir('sundrift'), { recursive: true })
const dir = mkdtempSync(join(work, 'sundrift-'))
try {
  const program = join(dir, process.platform === 'win32' ? 'tracer.exe' : 'tracer')
  const input = join(dir, 'club.bin'),
    out = join(dir, 'indirect.bin')
  writeFileSync(input, scene)
  execFileSync(process.env.CXX || 'g++', ['-std=c++17', '-O3', '-pthread', tracer, '-o', program], {
    stdio: 'inherit'
  })
  execFileSync(program, [input, out, String(samples)], { stdio: 'inherit' })
  const data = readFileSync(out)
  const expected =
    bake.maps.reduce((size, m) => size + m.w * m.h * 4, 0) + bake.volume.dims.reduce((a, b) => a * b) * 8
  if (
    data.length !== expected * 4 ||
    !new Float32Array(data.buffer, data.byteOffset, expected).every(Number.isFinite)
  )
    throw Error('Incomplete lighting bake')
  const manifest = {
    seed,
    triangles,
    samples,
    bounces: 5,
    scene: hash(scene),
    tracer: hash(readFileSync(tracer)),
    output: hash(data)
  }
  writeFileSync(join(mediaDir('sundrift'), 'indirect.bin'), data)
  record('sundrift', ['media/indirect.bin'])
  writeFileSync('bake.json', JSON.stringify(manifest, null, 2) + '\n')
  console.log(manifest)
} finally {
  rmSync(dir, { force: true, recursive: true })
}
