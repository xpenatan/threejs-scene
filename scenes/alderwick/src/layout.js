export const seed = 407193
export const sun = [0.7, 0.64, -0.68]
export const platform = { half: 3, start: -38, end: 16.5, back: 23.25, width: 11.8 }
export const bake = {
  maps: [
    // texels span the full rectangles, including half a texel at each edge
    { name: 'floor', w: 96, h: 256, origin: [-12, 0.018, -39], u: [24, 0, 0], v: [0, 0, 63], n: [0, 1, 0] },
    { name: 'left', w: 128, h: 20, origin: [-11.94, -1, -39], u: [0, 0, 63], v: [0, 10, 0], n: [1, 0, 0] },
    { name: 'right', w: 128, h: 20, origin: [11.94, -1, -39], u: [0, 0, 63], v: [0, 10, 0], n: [-1, 0, 0] },
    { name: 'rear', w: 64, h: 36, origin: [-12, 0, 23.65], u: [24, 0, 0], v: [0, 13, 0], n: [0, 0, -1] }
  ],
  volume: { dims: [17, 9, 41], min: [-12, -0.6, -39], max: [12, 13.4, 24] }
}
export const spawn = [-1.28, 1.61, 13.93]
