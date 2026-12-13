import { buildStation } from './world.js'
import { Walker } from './player.js'
import { replay } from './tour.js'
import { launch } from '../../../engine/controls.js'
import { station } from './station.js'

launch('Enter station', async () => {
  const debris = new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./debris.worker.js', import.meta.url), { type: 'module' })
    worker.onmessage = (e) => {
      resolve(e.data)
      worker.terminate()
    }
    worker.onerror = reject
    worker.postMessage(0)
  })
  const { cells, solids } = buildStation()
  const player = new Walker(solids)

  return { player, cells: cells.concat(await debris), config: station, studio: () => replay(solids) }
})
