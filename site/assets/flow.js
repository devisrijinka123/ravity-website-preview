// A cross-section of the four data-processing stages. The active tab focuses a
// band of the drawing. Motion ends after each selection or viewport entry.
;(() => {
  const canvas = document.querySelector('.signal-flow')
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const tabs = [...canvas.parentNode.querySelectorAll('[role=tab]')]
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const { sin, cos, PI, abs, max, min, exp } = Math
  const clamp = (x) => min(1, max(0, x))
  const fade = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x))
  const blend = (a, b, t) => a + (b - a) * t
  const W = 1280,
    H = 226,
    C = 113
  const metal = '#adc0c9',
    ice = '#e7eef0',
    red = '#ff4a95',
    ink = '#0a141f'
  let active = 0,
    phase = 1,
    raf,
    visible = false
  let seed = 101
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  function dot(x, y, r, c, a) {
    ctx.fillStyle = c
    ctx.globalAlpha = a
    ctx.beginPath()
    ctx.arc(x, y, r, 0, PI * 2)
    ctx.fill()
  }
  function stroke(fn, start, end, step, color, alpha, width = 1) {
    ctx.beginPath()
    for (let i = start; i <= end; i += step) ctx.lineTo(i, fn(i))
    ctx.strokeStyle = color
    ctx.globalAlpha = alpha
    ctx.lineWidth = width
    ctx.stroke()
  }
  function line(x, y, r, s, c, a, width = 1) {
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(r, s)
    ctx.lineWidth = width
    ctx.strokeStyle = c
    ctx.globalAlpha = a
    ctx.stroke()
  }
  function draw() {
    if (!canvas.width) return
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0)
    ctx.clearRect(0, 0, W, H)
    seed = 101
    const compact = canvas.clientWidth < 710
    const factor = compact ? 1.52 : 1
    const scan = phase * 450 - 45 + active * 320
    function glow(x) {
      return phase >= 1 ? 0 : exp(-(((x - scan) * 0.021) ** 2))
    }
    // Registration marks and range ticks
    for (let k = 0; k < 5; k++) {
      let x = k * 320
      for (let y of [14, H - 14]) {
        line(x - 5, y, x + 5, y, metal, 0.5)
        line(x, y - 5, x, y + 5, metal, 0.5)
      }
      for (let y = 42; y < 190; y += 9) dot(x, y, 0.78, metal, 0.23)
    }
    // Streams retain independent frequencies before normalization.
    for (let i = 0; i <= 18; i++) {
      const f = (i - 9) / 9
      const curve = (x) => {
        const raw =
          C +
          f * (63 + 26 * cos(x * 0.023)) +
          sin(x * 0.032 + f * 2) * 20 +
          12 * sin(x * 0.055 + f * 2 + 0.83)
        return blend(raw, C + f * 39, fade((x - 110) / 198))
      }
      const strong = active === 0 && i % 4 === 2
      stroke(
        curve,
        0,
        320,
        2,
        strong ? red : metal,
        strong ? 0.94 : 0.35 + (i % 3) * 0.093,
        strong ? 1.74 : 0.82 * factor,
      )
      for (let v = 11; v < 317; v += 15 + random() * 51) {
        dot(
          v,
          curve(v),
          (0.86 + random() * 1.36 + glow(v)) * factor,
          strong ? red : ice,
          0.66 + 0.28 * glow(v),
        )
      }
      if (phase < 1 && active === 0) {
        const x = scan - f * 36
        if (x > 0 && x <= 320) dot(x, curve(x), 2.9 * factor, ice, 1)
      }
    }
    // Parallel packets pass through four matching planes.
    for (let i = -9; i <= 9; i++) {
      line(320, C + i * 4.333, 640, C + i * 4.333, metal, (i + 9) % 3 === 0 ? 0.3 : 0.13)
    }
    for (let k = 0; k < 4; k++) {
      const x = 364 + k * 73,
        y = C - 71
      const on = active === 1
      const c = on ? red : ice
      ctx.beginPath()
      ctx.moveTo(x, y + 23)
      ctx.lineTo(x + 45, y)
      ctx.lineTo(x + 45, C + 49)
      ctx.lineTo(x, C + 72)
      ctx.closePath()
      ctx.fillStyle = ink
      ctx.globalAlpha = 0.93
      ctx.fill()
      ctx.strokeStyle = c
      ctx.lineWidth = 1.05
      ctx.globalAlpha = 0.62
      ctx.stroke()
      for (let row = 0; row < 15; row++) {
        for (let col = 0; col < 6; col++) {
          const dx = x + 6 + col * 6.6,
            dy = y + 27 + row * 7.6 - col * 3.4
          const highlight = random() > 0.83 || (row % 5 === 0 && k === 3)
          dot(
            dx,
            dy,
            (highlight ? 1.43 : 1.04) * factor,
            highlight ? c : metal,
            0.27 + glow(dx) * 0.65 + (highlight ? 0.56 : 0),
          )
        }
      }
      for (let j = -2; j <= 2; j++) {
        const cy = C + 16 * j
        const wave = active === 1 && abs(j) === 1
        line(x + 47, cy, x + 70, cy, wave ? red : metal, 0.71, 1.26)
        dot(x + 57 + random() * 9, cy, 1.75 * factor, wave ? red : ice, 0.96)
      }
    }
    // A set of weighted links converges through a model and separates into outputs.
    const nodes = [
      [645, 7],
      [713, 12],
      [785, 9],
      [858, 14],
      [931, 6],
      [967, 1],
    ].map(([x, count]) =>
      Array.from({ length: count }, (_, i) => [
        x,
        C + (i - (count - 1) / 2) * (count === 7 ? 13 : 12.4),
      ]),
    )
    for (let k = 0; k < nodes.length - 1; k++)
      for (const [x, y] of nodes[k])
        for (const [u, v] of nodes[k + 1]) {
          const on = active === 2 && random() > 0.87
          if (random() > 0.66 && k < 3) continue
          line(
            x,
            y,
            u,
            v,
            on ? red : metal,
            (on ? 0.75 : 0.16) + 0.6 * glow(x),
            on ? 1.38 : 0.86 * factor,
          )
        }
    for (const group of nodes)
      for (const [x, y] of group) {
        dot(x, y, 4.2 * factor, ink, 1)
        dot(x, y, (2.13 + 1.2 * glow(x)) * factor, active === 2 ? red : ice, 0.95)
      }
    // A range of estimates narrows around the selected prediction.
    const estimate = (x) => C + 18 * sin(x * 0.037 + 1.32) + 8 * cos(x * 0.088) + 0.2 * (965 - x)
    for (let k = -10; k <= 10; k++) {
      const fn = (x) => blend(C, estimate(x) + k * (4.7 + 2.26 * sin(x * 0.019)), fade((x - 967) / 66))
      const high = k === 0
      const on = active === 3
      stroke(fn, 967, 1276, 1, high && on ? red : ice, high ? 1 : 0.14, high ? 2.1 : factor * 0.79)
      if (high)
        for (let x of [1007, 1072, 1140, 1215, 1276]) {
          line(x, fn(x), x, 190, metal, 0.24)
          dot(x, 190, 1.9 * factor, metal, 0.74)
          dot(x, fn(x), 5 * factor, ink, 1)
          dot(x, fn(x), (3.2 + glow(x)) * factor, on ? red : ice, 1)
        }
      for (let x = 991; x < 1274; x += 21 + random() * 38)
        dot(x, fn(x), (0.86 + glow(x)) * factor, metal, 0.62)
    }
    ctx.globalAlpha = 1
  }
  function animate() {
    cancelAnimationFrame(raf)
    const start = performance.now()
    function frame(t) {
      phase = reduce.matches || !visible ? 1 : clamp((t - start) / 1050)
      draw()
      if (phase < 1) raf = requestAnimationFrame(frame)
    }
    frame(start)
  }
  new ResizeObserver(() => {
    const d = Math.min(2.5, window.devicePixelRatio || 1)
    canvas.width = Math.round(canvas.clientWidth * d)
    canvas.height = Math.round(canvas.clientHeight * d)
    draw()
  }).observe(canvas)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) animate()
  }).observe(canvas)
  const selection = new MutationObserver(() => {
    active = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')
    animate()
  })
  tabs.forEach((t) => selection.observe(t, { attributes: true, attributeFilter: ['aria-selected'] }))
})()
