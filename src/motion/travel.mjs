// The track and the rolling wheels have a single clock. A new cue only
// changes the camera and illumination. Keep both moves running while they blend.
const mix = (from, to, amount) => from + (to - from) * amount
const ease = (n) => (n < 0 ? 0 : n > 1 ? 1 : n * n * n * (10 + n * (6 * n - 15)))
const camera = ['angle', 'pitch', 'distance', 'rise']
const lights = ['gallery', 'coast', 'night']

const smooth = (a, b, x) => {
  const v = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return v * v * (3 - 2 * v)
}

// Keep the horizontal field of view consistent with the cropped stills.
// Beyond 2.6:1, extend the sides of the road to protect the overhead shot.
export function framing(aspect) {
  const portrait = smooth(1.22, 0.78, aspect)
  const halfWidth = mix(0.326, 0.45 * Math.tan(Math.PI / 8), portrait)
  const frame = Math.min(2.6, aspect)
  const scale = frame / aspect
  return {
    portrait,
    aperture: (360 / Math.PI) * Math.atan(halfWidth / frame),
    targetX: mix(0.5 + 0.244 * scale, 0.495, portrait),
    targetY: mix(0.567, 0.715, portrait),
    trackingSize: scale * mix(0.411, 0.769, portrait),
    overheadSize: scale * mix(0.37, 0.672, portrait),
  }
}

function pose(index, elapsed, phone) {
  const { sin, cos, PI } = Math
  const phase = ((elapsed % 20) * PI) / 10
  if (index === 1) {
    // Near profile. A very low, long-lens tracking shot.
    return {
      angle: 1.304 + 0.143 * sin(phase - 0.53),
      pitch: 0.046 + 0.023 * cos(phase + 0.22) + phone * 0.065,
      distance: 1.02 + 0.016 * sin(phase + 1.21),
      rise: 0,
      gallery: 0,
      coast: 1,
      night: 0,
    }
  }
  if (index === 2) {
    // A higher tracking crane that turns about the roof.
    return {
      angle: 1.047 + 0.207 * sin(phase - 0.27),
      pitch: 0.85 + 0.188 * sin(phase - 0.86),
      distance: 1.04 + 0.019 * sin(phase - 0.6),
      rise: 1,
      gallery: 0,
      coast: 0,
      night: 1,
    }
  }
  // A single slow arc tracks the car through the open gallery.
  return {
    angle: 0.808 + 0.163 * sin(phase - 0.57),
    pitch: 0.081 + 0.028 * cos(phase + 0.72) + phone * 0.035,
    distance: 1 + 0.014 * cos(phase + 0.4),
    rise: 0,
    gallery: 1,
    coast: 0,
    night: 0,
  }
}

// Camera cues never restart the drive, the scan plane or the range pulse.
// Coordinates follow the vehicle in metres, while the pulse runs from 0 to 1.
export function driveAt(seconds) {
  const speed = 14.4
  return {
    speed,
    distance: seconds * speed,
    scanX: 0.18 + 2.4 * Math.cos(2 * Math.PI * (seconds / 13.5 + 0.723)),
    packet: (seconds / 3.2 + 0.48) % 1,
  }
}

export function journey() {
  const cues = []
  let clock = -1
  return function sample(seconds, index, phone = 0, { cut = false, still = false } = {}) {
    if (cut || seconds < clock || !cues.length) {
      cues.splice(0, cues.length, { index, start: 0, length: 0 })
    }
    clock = seconds
    if (cues.at(-1).index !== index) {
      // No time passed between these commands. Only the last target can move.
      if (cues.length > 1 && cues.at(-1).start === seconds) cues.pop()
      const crane = index === 2 || cues.at(-1).index === 2
      cues.push({ index, start: seconds, length: crane ? 2.93 : 2.32 })
    }
    while (cues.length > 1 && seconds >= cues[1].start + cues[1].length) cues.shift()
    if (still) cues.at(-1).lightHeld = true
    const view = pose(cues[0].index, seconds - cues[0].start, phone)
    for (let i = 1; i < cues.length; i++) {
      const cue = cues[i]
      const age = seconds - cue.start
      const next = pose(cue.index, age, phone)
      const move = ease(age / cue.length)
      const light = cue.lightHeld ? 1 : ease(age / 1.72)
      for (const key of camera) view[key] = mix(view[key], next[key], move)
      for (const key of lights) view[key] = mix(view[key], next[key], light)
    }
    return view
  }
}
