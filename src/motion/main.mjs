import { watchVehicle } from './viewer.mjs'
import { makeFilm } from './scene.mjs'

// The static pictures behind this canvas are also the no-WebGL experience.
const root = document.querySelector('[data-hero]')
const canvas = root?.querySelector('.drive')
const toggle = root?.querySelector('[data-motion]')

async function start() {
  const film = await makeFilm(canvas)
  const view = canvas.parentElement
  let scene = Number(root.dataset.cue || 0)
  let inFrame = false
  let previous = 0
  let elapsed = 0
  let raf = null
  let slow = 0
  let stable = 0
  let lastCue = scene
  let drawn = false
  let paused = false
  let lost = false
  let frames = 0
  let quality = 1
  let dirty = true
  const visible = () => inFrame && !lost && !document.hidden
  const running = () => visible() && root.dataset.playing === 'true'
  function paint() {
    if (!view.clientWidth || !view.clientHeight) return
    if (dirty) {
      const w = view.clientWidth,
        h = view.clientHeight
      const ratio = Math.max(1.2, Math.min(devicePixelRatio || 1, 2))
      const density = Math.min(ratio, Math.sqrt(2460000 / (w * h))) * (paused ? 1 : quality)
      film.resize(Math.round(w * density), Math.round(h * density))
      dirty = false
    }
    // Pausing freezes the exact camera and lighting. A subsequent press of
    // an arrow relights the stationary car for the selected story.
    film.draw(elapsed, scene, { still: paused && lastCue !== scene })
    lastCue = scene
    if (!drawn) {
      drawn = true
      canvas.classList.add('active')
    }
  }
  function next(now) {
    raf = null
    if (!running()) return
    const delta = previous ? now - previous : 0
    previous = now
    // Slow renderers spend fewer pixels on motion, while stills stay sharp.
    if (frames > 6 && delta > 34) slow++
    stable = delta < 21 ? stable + 1 : 0
    if (++frames >= 90) {
      const resolution =
        slow > 36 ? Math.max(0.75, quality * 0.86) : stable >= 180 ? Math.min(1, quality / 0.86) : quality
      if (quality !== resolution) {
        quality = resolution
        dirty = true
        stable = 0
      }
      slow = 0
      frames = 0
    }
    elapsed += Math.min(0.055, delta / 1000)
    paint()
    raf = requestAnimationFrame(next)
  }
  function sync() {
    scene = Number(root.dataset.cue || 0)
    const hold = root.dataset.playing !== 'true'
    if (hold !== paused) {
      paused = hold
      dirty = true
    }
    if (running()) {
      if (raf === null) raf = requestAnimationFrame(next)
    } else {
      if (raf !== null) cancelAnimationFrame(raf)
      raf = null
      previous = 0
      if (visible() && drawn && (dirty || lastCue !== scene)) paint()
    }
  }
  new IntersectionObserver(([entry]) => {
    inFrame = entry.isIntersecting
    sync()
  }).observe(root)
  new ResizeObserver(() => {
    dirty = true
    if (visible() && paused && drawn) paint()
  }).observe(view)
  document.addEventListener('visibilitychange', sync)
  window.addEventListener('pageshow', sync)
  root.addEventListener('reel', sync)
  canvas.addEventListener('webglcontextlost', () => {
    lost = true
    canvas.classList.remove('active')
    root.dataset.playing = 'false'
    toggle.hidden = true
    sync()
  })
  sync()
}
let initialized = false
function maybeStart() {
  if (!canvas || initialized || root.dataset.playing !== 'true') return
  initialized = true
  start().catch(() => {
    canvas.classList.remove('active')
    toggle.hidden = true
  })
}
root?.addEventListener('reel', maybeStart)
maybeStart()
watchVehicle(document.querySelector('[data-vehicle]'))
