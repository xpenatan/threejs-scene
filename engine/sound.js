import { random } from './random.js'

export const rate = 48000
const tau = Math.PI * 2
// Two subtly different filtered noise beds, far-off birds and resonant drips.
export function ambience(channel) {
  const noise = random(16775 + channel),
    events = random(33)
  const out = new Float32Array(rate * 20)
  let low = 0,
    mid = 0,
    high = 0
  for (let i = 0; i < out.length; i++) {
    const n = noise(-1, 1),
      t = i / rate
    low += (n - low) * 0.009
    mid += (n - mid) * 0.041
    high += (n - high) * 0.28
    const breeze = 0.5 + 0.22 * Math.sin(t * 0.866) + 0.135 * Math.cos(t * 2.6)
    out[i] = (0.29 * low + 0.064 * mid + 0.009 * high) * breeze
  }
  function tone(start, dur, hz, gain, sweep = 0, vibrato = 0, decay = 4) {
    const offset = Math.floor(start * rate)
    let phase = 0
    for (let i = 0; i < dur * rate && i + offset < out.length; i++) {
      const t = i / rate,
        u = t / dur
      phase += (tau / rate) * (hz + sweep * u + vibrato * Math.sin(t * 31))
      const env = Math.min(1, u * 56) * Math.exp(-u * decay) * (1 - u)
      out[i + offset] += gain * env * (Math.sin(phase) + 0.115 * Math.sin(2.003 * phase))
    }
  }
  for (const start of [1.76, 6.41, 13.28, 17.88]) {
    const pitch = events(1560, 2380)
    for (let j = 0; j < 3; j++) {
      const gain = events(0.009, 0.032) * (channel === 1 ? 0.77 : 1)
      const at = start + j * 0.184
      tone(at, 0.195, pitch + j * 94, gain, j % 2 ? -719 : 605, 94, 1.54)
      tone(at + 0.147, 0.28, pitch + j * 94, gain * 0.29, j % 2 ? -719 : 605, 94)
    }
  }
  for (let i = 0; i < 17; i++) {
    const t = events(0.25, 19),
      hz = events(421, 828),
      gain = events(0.012, 0.05)
    tone(t, 0.076, hz, gain, 740)
    tone(t + 0.033, 0.62, hz * 1.68, gain * 0.34, 121)
  }
  for (let i = 0; i < out.length; i++)
    out[i] *= Math.min(1, i / (0.35 * rate), (out.length - i) / (0.5 * rate))
  return out
}
export function footstep(seed) {
  const R = random(311 + seed)
  const samples = new Float32Array(rate * 0.39)
  let rumble = 0,
    body = 0,
    rub = 0
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate,
      n = R(-1, 1)
    rumble += (n - rumble) * 0.021
    body += (n - body) * 0.079
    rub += (n - rub) * 0.48
    const toe = Math.max(0, t - 0.081)
    const pressure =
      Math.sin(Math.min(1, t * 119) * 1.57) * Math.exp(-28 * t) +
      0.52 * Math.sin(Math.min(1, toe * 90) * 1.57) * Math.exp(-32 * toe)
    samples[i] = (0.78 * rumble + 0.242 * body + 0.078 * rub) * pressure
  }
  return samples
}

export function soundscape() {
  let context,
    master,
    steps,
    splashes,
    muted = false
  function buffer(...channels) {
    const b = context.createBuffer(channels.length, channels[0].length, rate)
    channels.forEach((c, i) => b.copyToChannel(c, i))
    return b
  }
  function play(b, loop = false) {
    const source = context.createBufferSource()
    source.buffer = b
    source.loop = loop
    source.connect(master)
    source.start()
  }
  return {
    start() {
      if (!window.AudioContext) return
      if (!context) {
        context = new AudioContext()
        master = context.createGain()
        master.connect(context.destination)
        master.gain.value = muted ? 0 : 0.8
        steps = [1, 2, 3, 4].map((i) => buffer(footstep(i)))
        splashes = [40, 41, 42, 43].map((i) => buffer(splash(i)))
        play(buffer(ambience(0), ambience(1)), true)
      }
      context.resume()
    },
    mute() {
      muted = !muted
      if (context) master.gain.setTargetAtTime(muted ? 0 : 0.8, context.currentTime, 0.05)
    },
    stop() {
      context?.suspend()
    },
    walk(index, swimming) {
      if (steps) play((swimming ? splashes : steps)[index % steps.length])
    }
  }
}

function splash(seed) {
  const rng = random(seed),
    samples = new Float32Array(rate * 0.7)
  let wave = 0
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate
    wave += (rng(-1, 1) - wave) * (0.16 + 0.09 * Math.cos(15 * t))
    samples[i] = wave * 0.26 * Math.min(t * 12, 1) * Math.exp(-7 * t)
  }
  for (let b = 0; b < 25; b++) {
    const start = Math.floor(rng(0.03, 0.32) * rate),
      pitch = rng(190, 1100)
    for (let i = 0; i < rate * 0.19; i++) {
      const t = i / rate
      samples[start + i] += 0.016 * Math.sin(6.283 * pitch * t * (1 + 1.6 * t)) * Math.exp(-42 * t)
    }
  }
  return samples
}
