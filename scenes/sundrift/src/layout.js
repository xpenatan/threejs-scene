export const seed = 48673
export const sun = [-0.93, 0.71, 0.35]
export const pool = { x: 4.5, z: 9, depth: 1.4 }
// Side of the pool and lane position along the deck, in metres.
export const ladders = [
  [-1, 7.13],
  [1, -6.46],
  [-1, -5.9]
]
export const railOffset = 0.36
export const railInset = 0.238
export const spawn = [-3.88, 1.65, 9.85]
export const mirrorX = 14.04
export const bake = {
  maps: [
    { w: 144, h: 160, origin: [-7.2, 0.112, -12], u: [21.6, 0, 0], v: [0, 0, 24], n: [0, 1, 0] },
    { w: 96, h: 40, origin: [-7.2, 0.09, -11.93], u: [14.4, 0, 0], v: [0, 6, 0], n: [0, 0, 1] },
    { w: 96, h: 40, origin: [-7.2, 0.09, 11.93], u: [14.4, 0, 0], v: [0, 6, 0], n: [0, 0, -1] },
    { w: 60, h: 120, origin: [-4.5, -1.38, -9], u: [9, 0, 0], v: [0, 0, 18], n: [0, 1, 0] }
  ],
  volume: { dims: [25, 8, 27], min: [-7, 0, -11.9], max: [14, 5.8, 11.9] }
}
export const charts = [
  [0, 0],
  [144, 0],
  [144, 40],
  [144, 80]
]
