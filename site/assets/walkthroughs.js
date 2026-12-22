'use strict'
;(() => {
  const viewer = document.getElementById('walk-viewer')
  if (!viewer) return
  const base = new URL('.', document.currentScript.src)
  const logo = new Image()
  logo.src = new URL('RavityLogo.png', base).href
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const stage = viewer.querySelector('.walk-stage')
  const holder = viewer.querySelector('.walk-holder')
  const steps = viewer.querySelector('.walk-steps')
  const resetButton = viewer.querySelector('.walk-reset')
  const dismiss = viewer.querySelector('[data-dismiss]')
  const zoom = viewer.querySelector('[data-magnify]')
  const heading = viewer.querySelector('#walk-title')
  let current,
    native = false,
    magnified = false,
    outside = []
  const factories = new Map(),
    libraries = new Map(),
    demos = new Map()

  // Render the actual app as soon as it comes into view, including with reduced motion.
  window.RavityWalkthroughs = Object.freeze({
    register(name, factory) {
      factories.set(name, factory)
    },
  })
  function library(name) {
    if (!libraries.has(name)) {
      const script = document.createElement('script')
      script.src = new URL('walkthroughs/' + name + '.js', base).href
      const pending = new Promise((resolve, reject) => {
        script.onload = () =>
          factories.has(name)
            ? resolve(factories.get(name))
            : reject(new Error('Missing app module'))
        script.onerror = () => reject(new Error('Could not load ' + name))
        document.head.append(script)
      })
      libraries.set(
        name,
        pending.catch((error) => {
          libraries.delete(name)
          script.remove()
          throw error
        }),
      )
    }
    return libraries.get(name)
  }

  class Demo {
    constructor(root) {
      this.root = root
      this.family = root.dataset.walkthrough
      this.key = root.dataset.scene
      this.preview = root.querySelector('.walk-preview')
      this.button = root.querySelector('.walk-open')
      this.auto = !reduced.matches
      this.index = 0
      this.visible = false
      this.root.querySelector('.walk-reset').onclick = () => this.reset()
      this.button.onclick = () => expand(this)
      this.status()
    }
    active() {
      return (
        !document.hidden &&
        (current === this || (!current && this.visible && this.preview.offsetWidth > 0))
      )
    }
    async mount() {
      if (this.loading || this.app) return
      this.loading = true
      try {
        const create = await library(this.family)
        this.factory = create
        this.build()
      } catch (err) {
        this.failure(err)
      } finally {
        this.loading = false
      }
    }
    build() {
      this.failed = false
      this.index = 0
      this.app?.destroy?.()
      this.app = null
      this.surface?.remove()
      const surface = document.createElement('div')
      this.surface = surface
      this.setLayout()
      surface.className = 'walk-surface'
      surface.setAttribute('role', 'group')
      surface.setAttribute('aria-label', this.root.dataset.title)
      const parent = current === this ? holder : this.preview
      parent.append(surface)
      // Pause on interaction and ignore gestures that scroll the page.
      const interact = (i) => {
        if (this.surface !== surface) return
        if (Number.isInteger(i)) this.index = i
        this.auto = false
        this.status()
        this.schedule()
      }
      const takeControl = () => {
        if (this.auto) interact()
      }
      surface.addEventListener('focusin', takeControl)
      surface.addEventListener('click', takeControl, true)
      surface.addEventListener(
        'pointerdown',
        (event) => {
          // A tap fires click. A swipe to scroll the page cancels it.
          if (event.pointerType !== 'touch') takeControl()
        },
        true,
      )
      surface.addEventListener(
        'wheel',
        () => {
          if (this === current) takeControl()
        },
        { passive: true },
      )
      surface.addEventListener(
        'keydown',
        (e) => {
          if (this.auto && e.key !== 'Escape') interact()
        },
        true,
      )
      this.app = this.factory(surface, this.key, {
        base,
        logo,
        caption: this.root.querySelector('.walk-name'),
        interact,
        report: (i) => {
          if (this.surface !== surface || this.index === i) return
          this.index = i
          this.status()
        },
        dashboard: (options) =>
          window.RavityDashboard(surface, logo, { ...options, family: this.family, key: this.key }),
      })
      this.app.select(0)
      this.resize()
      surface.classList.add('ready')
      this.preview.querySelector('img').setAttribute('aria-hidden', 'true')
      if (current === this) showSteps(this)
      this.status()
      this.schedule()
    }
    failure(error) {
      console.warn('Demo unavailable: ' + this.key, error)
      this.surface?.remove()
      this.surface = null
      this.app = null
      this.auto = false
      this.failed = true
      this.preview.querySelector('img').removeAttribute('aria-hidden')
      this.status()
    }
    setLayout() {
      const expanded = current === this
      const portrait = expanded
        ? holder.hasAttribute('data-portrait')
        : this.preview.clientHeight > this.preview.clientWidth && this.preview.clientWidth > 0
      this.surface.toggleAttribute('data-portrait', portrait)
    }
    resize() {
      if (!this.surface?.offsetWidth) return
      this.setLayout()
      this.app?.resize?.()
    }
    status() {
      const hosts = current === this ? [this.root, viewer] : [this.root]
      for (const host of hosts) {
        host.dataset.auto = String(this.auto)
        host.dataset.step = String(this.index)
        const reset = host.querySelector('.walk-reset')
        reset.title = this.failed ? 'Reload demo' : 'Reset demo'
        reset.setAttribute('aria-label', reset.title)
      }
      if (current === this)
        [...steps.children].forEach((btn, i) =>
          btn.setAttribute('aria-pressed', String(i === this.index)),
        )
    }
    // Continuous models own their clock. The host controls visibility and playback.
    schedule() {
      clearTimeout(this.timer)
      const active = this.active()
      if (this.app?.setPlayback) {
        this.app.setPlayback(active, this.auto)
        return
      }
      if (!active) return
      if (!this.app) {
        if (!this.failed) this.mount()
        return
      }
      if (this.auto && this.app.steps.length > 1) {
        this.timer = setTimeout(() => {
          if (this.active() && this.auto) this.go((this.index + 1) % this.app.steps.length, true)
        }, 5200)
      }
    }
    go(i, automatic = false) {
      if (!this.app) return
      this.auto = automatic
      this.index = i
      this.app.select(i)
      this.status()
      this.schedule()
    }
    reset() {
      clearTimeout(this.timer)
      this.auto = !reduced.matches
      if (this.app?.reset?.()) {
        this.index = 0
        this.status()
        this.schedule()
        return
      }
      if (!this.factory) {
        this.mount()
        return
      }
      try {
        this.build()
      } catch (err) {
        this.failure(err)
      }
    }
  }
  const visible = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const demo = demos.get(e.target)
        demo.visible = e.isIntersecting && e.intersectionRatio > 0
        if (demo.visible) demo.resize()
        demo.schedule()
      }
    },
    { threshold: [0, 0.01] },
  )
  const sizes = new ResizeObserver((entries) => {
    for (const e of entries) {
      const demo = demos.get(e.target)
      if (current !== demo) demo.resize()
    }
  })
  for (const root of document.querySelectorAll('[data-walkthrough]')) {
    const demo = new Demo(root)
    demos.set(demo.preview, demo)
    visible.observe(demo.preview)
    sizes.observe(demo.preview)
  }
  function refresh() {
    for (const demo of demos.values()) demo.schedule()
  }
  document.addEventListener('visibilitychange', refresh)
  window.addEventListener('pageshow', refresh)
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return
    for (const demo of demos.values()) {
      demo.auto = false
      demo.status()
      demo.schedule()
    }
  })

  function showSteps(demo) {
    steps.replaceChildren()
    for (const [i, text] of (demo.app?.steps || []).entries()) {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.textContent = text
      btn.onclick = () => demo.go(i)
      steps.append(btn)
    }
  }
  function sizeStage() {
    if (!current || !stage.clientWidth || !stage.clientHeight) return
    if (current.family === 'assembly') {
      holder.style.width = stage.clientWidth + 'px'
      holder.style.height = stage.clientHeight + 'px'
      holder.toggleAttribute('data-closeup', magnified)
      current.resize()
      return
    }
    const portrait =
      !magnified && stage.clientWidth < 680 && stage.clientHeight >= 1.2 * stage.clientWidth
    holder.toggleAttribute('data-portrait', portrait)
    const fit = Math.min(stage.clientWidth, stage.clientHeight * 1.5)
    const width = magnified ? Math.min(3000, Math.max(840, fit * 1.5)) : Math.floor(fit)
    holder.style.width = width + 'px'
    holder.style.height = (portrait ? stage.clientHeight : width / 1.5) + 'px'
    current.resize()
  }
  new ResizeObserver(sizeStage).observe(stage)
  function magnify(enabled) {
    magnified = enabled
    const label = enabled ? 'Fit demo to screen' : 'Zoom in'
    zoom.setAttribute('aria-label', label)
    zoom.title = label
    zoom.setAttribute('aria-pressed', String(enabled))
    sizeStage()
    stage.scrollLeft = stage.scrollTop = 0
  }
  function expand(demo) {
    if (current) return
    current = demo
    outside = [...document.body.children].filter(
      (el) => el !== viewer && !el.inert && el.tagName !== 'SCRIPT',
    )
    viewer.hidden = false
    viewer.dataset.walkType = demo.family
    document.documentElement.classList.add('walk-is-open')
    outside.forEach((el) => {
      el.inert = true
    })
    heading.textContent = demo.root.dataset.title
    const poster = demo.preview.querySelector('img').cloneNode()
    poster.loading = 'eager'
    holder.replaceChildren(poster)
    if (demo.surface) holder.append(demo.surface)
    showSteps(demo)
    demo.status()
    magnify(false)
    refresh()
    dismiss.focus({ preventScroll: true })
    if (viewer.requestFullscreen && document.fullscreenEnabled && !document.fullscreenElement)
      viewer.requestFullscreen({ navigationUI: 'hide' }).catch(() => {
        /* The viewport dialog remains open. */
      })
  }
  function close() {
    if (!current) return
    const demo = current
    current = null
    native = false
    const exit =
      document.fullscreenElement === viewer ? document.exitFullscreen().catch(() => {}) : null
    holder.removeAttribute('data-portrait')
    holder.removeAttribute('data-closeup')
    if (demo.surface) {
      demo.preview.append(demo.surface)
    }
    holder.replaceChildren()
    steps.replaceChildren()
    viewer.hidden = true
    document.documentElement.classList.remove('walk-is-open')
    outside.forEach((el) => {
      el.inert = false
    })
    outside = []
    demo.resize()
    refresh()
    function restore() {
      if (
        !current &&
        (document.activeElement === document.body ||
          viewer.contains(document.activeElement) ||
          !document.activeElement)
      )
        demo.button.focus({ preventScroll: true })
    }
    restore()
    exit?.then(restore)
  }
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement === viewer) {
      if (!current) {
        document.exitFullscreen().catch(() => {})
        return
      }
      native = true
      sizeStage()
    } else if (native) close()
  })
  zoom.onclick = () => magnify(!magnified)
  dismiss.onclick = close
  resetButton.onclick = () => current?.reset()
  stage.onclick = (e) => {
    if (e.target === stage) close()
  }
  // Let native tab order traverse the app's shadow tree. Only wrap at the two edges.
  document.addEventListener('keydown', (e) => {
    if (!current || e.defaultPrevented) return
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
      return
    }
    if (e.key !== 'Tab') return
    const last = steps.lastElementChild || current.app?.lastControl || dismiss
    const edge = e.shiftKey ? resetButton : last
    if (document.activeElement === edge) {
      e.preventDefault()
      ;(e.shiftKey ? last : resetButton).focus()
    }
  })
})()
