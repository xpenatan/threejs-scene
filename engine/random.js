export function random(seed) {
  return (a = 0, b = 1) => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return a + (b - a) * (seed / 4294967296)
  }
}
