import { createHash } from 'node:crypto'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

export const root = resolve(import.meta.dirname, '..')
const checkout = createHash('sha256').update(root).digest('hex').slice(0, 16)
export const work = join(tmpdir(), 'threejs-scene', checkout)
export const site = join(work, 'site')
export const publicDir = join(work, 'public')
export const reports = join(work, 'reports')
export const mediaDir = (id) => join(publicDir, 'scenes', id, 'media')
export const artDir = (id) => join(work, 'art', id)
