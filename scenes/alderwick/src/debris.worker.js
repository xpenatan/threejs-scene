import { scatter } from './debris.js'

self.onmessage = () => {
  const cells = scatter()
  self.postMessage(
    cells,
    cells.flatMap((c) => [c.vertices.buffer, c.indices.buffer])
  )
}
