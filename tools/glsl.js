import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

export function glsl() {
  return {
    name: 'glsl-to-wgsl',
    load(id) {
      if (!id.endsWith('.frag?wgsl')) return
      const input = id.slice(0, -5)
      this.addWatchFile(input)
      const dir = mkdtempSync(join(tmpdir(), 'threejs-scene-shader-'))
      try {
        copyFileSync(input, join(dir, 'source.frag'))
        execFileSync(
          process.execPath,
          [
            '--no-warnings',
            fileURLToPath(import.meta.resolve('naga-wasi-cli/bin/naga.mjs')),
            '--input-kind',
            'glsl',
            '--shader-stage',
            'frag',
            'source.frag',
            'surface.wgsl'
          ],
          { cwd: dir }
        )
        const shader = readFileSync(join(dir, 'surface.wgsl'), 'utf8')
        return 'export default ' + JSON.stringify(shader)
      } finally {
        rmSync(dir, { recursive: true, force: true })
      }
    }
  }
}
