import { makeAssembly } from './model.mjs'
import { ease, orbitAt, period, resumeAt, separationAt } from './motion.mjs'

// A separate entry point keeps the 3D renderer off every other product page.
// Only an active, visible tab can request another frame.
window.RavityWalkthroughs.register('assembly', (surface, key, { base, caption, interact, report }) => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  surface.classList.add('brake-studio')
  surface.innerHTML = `
    <div class="brake-space">
      <canvas tabindex="0" role="img" aria-label="Brake assembly. Drag or use the arrow keys to rotate. Home restores the view. Enter separates or joins the parts."></canvas>
    </div>
    <div class="brake-track" role="group" aria-label="Brake assembly position">
      <button type="button" data-position="0">Assembled</button>
      <input type="range" min="0" max="100" step="1" value="0" aria-label="Part separation">
      <button type="button" data-position="1">Exploded</button>
    </div>`
  const canvas = surface.querySelector('canvas')
  const space = canvas.parentElement
  const slider = surface.querySelector('input')
  const buttons = surface.querySelectorAll('[data-position]')
  let model, rotation, request, then, drag, move
  let auto = false,
    visible = false,
    time = 0,
    orbit = 0,
    amount = 0,
    yaw = 0,
    pitch = 0

  function fallback() {
    if (!canvas.isConnected) return
    model?.dispose()
    model = null
    canvas.remove()
    if (caption) caption.textContent = 'Brake assembly'
    // A sheet of matching poses preserves automatic and manual separation
    // for browsers that disable WebGL. It loads only on this path.
    rotation = document.createElement('div')
    rotation.className = 'brake-poses'
    rotation.setAttribute('role', 'img')
    rotation.setAttribute('aria-label', 'Brake rotor, red caliper, spindle, bearings and bolts')
    const url = new URL('walkthroughs/brake-poses.webp', base)
    rotation.style.backgroundImage = 'url("' + url.href + '")'
    space.append(rotation)
    paint()
  }
  try {
    if (window.WebGL2RenderingContext && canvas.getContext('webgl2', { antialias: true })) {
      model = makeAssembly(canvas)
      if (caption) caption.textContent = 'Drag to rotate'
      canvas.addEventListener('webglcontextlost', fallback, { once: true })
    } else fallback()
  } catch {
    fallback()
  }
  function paint() {
    if (model) {
      const arc = orbitAt(orbit)
      model.draw(amount, yaw + arc.yaw, pitch + arc.pitch)
    } else if (rotation) {
      const index = Math.round(amount * 24)
      rotation.style.backgroundPosition = (index % 5) * 25 + '% ' + Math.floor(index / 5) * 25 + '%'
    }
    const value = String(Math.round(amount * 100))
    if (slider.getAttribute('aria-valuetext') !== value + '% separated') {
      slider.value = value
      slider.setAttribute('aria-valuetext', value + '% separated')
      slider.style.setProperty('--distance-open', value + '%')
    }
    report(amount < 0.5 ? 0 : 1)
  }

  function resize() {
    if (!model || !canvas.offsetWidth || !canvas.offsetHeight) return
    const bounds = canvas.getBoundingClientRect()
    const scale = Math.min(window.devicePixelRatio, 2.25, Math.sqrt(2800000 / (bounds.width * bounds.height)))
    model.resize(Math.round(bounds.width * scale), Math.round(bounds.height * scale))
    paint()
  }
  function next() {
    if (!request && visible && (auto || move)) request = requestAnimationFrame(frame)
  }
  function frame(now) {
    request = 0
    const dt = then == null ? 0 : Math.max(0, Math.min(0.078, (now - then) / 1000))
    then = now
    if (move) {
      move.elapsed += dt
      const fraction = move.elapsed / move.duration
      amount = move.from + (move.to - move.from) * ease(fraction)
      time = resumeAt(amount)
      if (fraction >= 1) move = null
    } else if (auto) {
      time = (time + dt) % period
      orbit = (orbit + dt) % period
      amount = separationAt(time)
    }
    paint()
    next()
  }
  function setPlayback(active, automatic) {
    visible = active
    auto = automatic
    if (!visible || (!auto && !move)) {
      cancelAnimationFrame(request)
      request = 0
      then = null
    } else next()
  }
  function select(to) {
    const distance = Math.abs(to - amount)
    if (reduced.matches || distance < 0.001) {
      move = null
      amount = to
      time = resumeAt(amount)
      if (visible) paint()
      return
    }
    then = null
    move = { from: amount, to, elapsed: 0, duration: 0.45 + distance * 1.18 }
    next()
  }
  function choose(to) {
    interact()
    select(to)
  }
  for (const button of buttons) button.onclick = () => choose(Number(button.dataset.position))
  slider.oninput = () => {
    move = null
    interact()
    amount = Number(slider.value) / 100
    time = resumeAt(amount)
    paint()
  }

  function rotate(x, y) {
    yaw = x % (Math.PI * 2)
    pitch = Math.max(-1, Math.min(1, y))
    paint()
  }
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw, pitch, active: false }
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!drag.active) {
      if (Math.hypot(dx, dy) < 4) return
      if (e.pointerType === 'touch' && !surface.closest('.walk-holder') && Math.abs(dy) > Math.abs(dx)) return
      drag.active = true
      move = null
      interact()
    }
    const scale = (Math.PI * 1.36) / canvas.clientWidth
    rotate(drag.yaw + dx * scale, drag.pitch + dy * scale)
  }
  canvas.onlostpointercapture = () => {
    drag = null
  }
  canvas.onkeydown = (e) => {
    const delta = e.shiftKey ? 0.36 : 0.12
    switch (e.key) {
      case 'ArrowLeft':
        rotate(yaw - delta, pitch)
        break
      case 'ArrowRight':
        rotate(yaw + delta, pitch)
        break
      case 'ArrowUp':
        rotate(yaw, pitch - delta)
        break
      case 'ArrowDown':
        rotate(yaw, pitch + delta)
        break
      case 'Home':
        orbit = 0
        rotate(0, 0)
        break
      case 'Enter':
      case ' ':
        choose(amount < 0.5 ? 1 : 0)
        break
      default:
        return
    }
    e.preventDefault()
  }
  return {
    // The two end stops and the slider travel with the canvas into full screen.
    steps: [],
    lastControl: buttons[1],
    select,
    resize,
    setPlayback,
    reset() {
      // Reuse the GPU and geometry. A lost context gets a new mount instead.
      if (!model) return false
      move = drag = then = null
      time = orbit = amount = yaw = pitch = 0
      paint()
      return true
    },
    destroy() {
      cancelAnimationFrame(request)
      canvas.removeEventListener('webglcontextlost', fallback)
      model?.dispose()
    },
  }
})
