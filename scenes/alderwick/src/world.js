import { approach } from './approach.js'
import { heritage } from './heritage.js'
import { regrowth } from './overgrowth.js'
import { Model } from './mesh.js'
import { hall } from './hall.js'
import { rollingStock } from './trains.js'
import { furniture } from './props.js'
import { garden } from './garden.js'

export function buildStation() {
  const model = new Model()
  hall(model)
  rollingStock(model)
  furniture(model)
  heritage(model)
  approach(model)
  garden(model)
  regrowth(model)
  return { cells: model.finish(), solids: model.solids }
}
