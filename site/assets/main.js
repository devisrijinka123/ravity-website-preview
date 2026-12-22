'use strict'
;(() => {
  const all = (sel, scope = document) => Array.from(scope.querySelectorAll(sel))
  const one = (sel, scope = document) => scope.querySelector(sel)
  const body = document.body
  const header = one('.mast'),
    menu = one('#hamburger'),
    nav = one('#mainnav'),
    shade = one('.shade')
  const triggers = all('.nav-group > button')
  const mobile = matchMedia('(max-width:1023px)')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const motion = one('[data-motion]')
  if (motion && 'WebGL2RenderingContext' in window) {
    const host = motion.closest('[data-hero]')
    const url = new URL('drive/film.js', document.currentScript.src)
    let loaded = false
    function loadRenderer() {
      if (loaded) return
      loaded = true
      const script = document.createElement('script')
      script.src = url
      script.onerror = () => {
        motion.hidden = true
      }
      document.head.append(script)
    }
    const model = one('[data-vehicle]')
    if (model && !navigator.connection?.saveData) {
      const onScroll = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          loadRenderer()
          onScroll.disconnect()
        },
        { rootMargin: '260px' },
      )
      onScroll.observe(model)
    }
    function play(enabled) {
      host.dataset.playing = String(enabled)
      motion.setAttribute('aria-label', enabled ? 'Pause animation' : 'Play animation')
      if (enabled) loadRenderer()
      host.dispatchEvent(new Event('reel'))
    }
    motion.hidden = false
    motion.onclick = () => play(host.dataset.playing !== 'true')
    reduced.addEventListener('change', () => play(!reduced.matches))
    play(!reduced.matches && !navigator.connection?.saveData)
  }
  let hideTimer, fromHover
  function syncScroll() {
    body.classList.toggle('scrolled', window.scrollY > 28)
  }
  syncScroll()
  addEventListener('scroll', syncScroll, { passive: true })
  function show(group = null, open = false) {
    clearTimeout(hideTimer)
    fromHover = null
    triggers.forEach((b) => {
      const active = group === b
      b.setAttribute('aria-expanded', active)
      document.getElementById(b.getAttribute('aria-controls')).hidden = !active
    })
    const showing = mobile.matches ? open : !!group
    body.classList.toggle('menu-open', showing)
    shade.hidden = !showing
    menu.setAttribute('aria-label', showing ? 'Close menu' : 'Open menu')
    menu.setAttribute('aria-expanded', showing)
  }
  menu.onclick = () => {
    show(null, !body.classList.contains('menu-open'))
    if (!shade.hidden) triggers[0].focus()
  }
  shade.onclick = () => show()
  triggers.forEach((b) => {
    const toggle = () =>
      show(b !== fromHover && b.getAttribute('aria-expanded') === 'true' ? null : b, true)
    b.onclick = toggle
    b.onkeydown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        show(b, true)
        one('a', b.parentElement).focus()
      }
    }
    b.parentElement.addEventListener('pointerenter', (e) => {
      if (!mobile.matches && e.pointerType === 'mouse') {
        clearTimeout(hideTimer)
        hideTimer = setTimeout(() => {
          show(b)
          fromHover = b
        }, 155)
      }
    })
    b.parentElement.addEventListener('pointerleave', (e) => {
      if (!mobile.matches && e.pointerType === 'mouse') {
        clearTimeout(hideTimer)
        hideTimer = setTimeout(() => show(), 200)
      }
    })
  })
  mobile.addEventListener('change', () => show())
  header.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) show()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !shade.hidden) {
      const back = mobile.matches
        ? menu
        : triggers.find((b) => b.getAttribute('aria-expanded') === 'true')
      show()
      back?.focus()
    }
  })
  // Keep the static export usable both as a folder and over HTTP.
  if (location.protocol !== 'file:')
    all('a[href*="index.html"]').forEach((a) => (a.href = a.href.replace(/index\.html(?=#|$)/, '')))
  all('[data-carousel]').forEach((root) => {
    const slides = all('[data-slide]', root),
      art = all('.scene', root)
    if (slides.length < 2) return
    let current = 0,
      start
    function move(delta) {
      const linkPosition = all('a', slides[current]).indexOf(document.activeElement)
      current = (current + delta + slides.length) % slides.length
      slides.forEach((item, i) => {
        item.hidden = i !== current
        item.inert = item.hidden
        if (art[i]) art[i].hidden = item.hidden
      })
      if (linkPosition >= 0) all('a', slides[current])[linkPosition]?.focus({ preventScroll: true })
      one('[data-count]', root).textContent = String(current + 1).padStart(2, '0')
      root.style.setProperty('--index', current)
      if (root.hasAttribute('data-hero')) {
        root.dataset.cue = current
        root.dispatchEvent(new Event('reel'))
      }
    }
    one('[data-next]', root).onclick = () => move(1)
    one('[data-prev]', root).onclick = () => move(-1)
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') e.preventDefault()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    })
    root.addEventListener(
      'touchstart',
      (e) => {
        start = e.touches.length === 1 ? e.touches[0] : null
      },
      { passive: true },
    )
    root.addEventListener(
      'touchcancel',
      () => {
        start = null
      },
      { passive: true },
    )
    root.addEventListener(
      'touchend',
      (e) => {
        if (!start) return
        const dx = e.changedTouches[0].clientX - start.clientX,
          dy = e.changedTouches[0].clientY - start.clientY
        if (Math.abs(dx) > Math.max(55, 2 * Math.abs(dy))) move(dx < 0 ? 1 : -1)
        start = null
      },
      { passive: true },
    )
  })
  const stills = all('.impact-stills img')
  all('.outcome').forEach((row, i) => {
    const choose = () => stills.forEach((im, j) => im.classList.toggle('current', i === j))
    row.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') choose()
    })
    row.addEventListener('focus', choose)
  })
  all('.layer-layout').forEach((root) => {
    const keys = all('.layer-button', root),
      parts = all('[data-art]', root)
    keys.forEach(
      (btn, i) =>
        (btn.onclick = () => {
          const collapse = btn.getAttribute('aria-expanded') === 'true'
          keys.forEach((b, j) => {
            b.setAttribute('aria-expanded', !collapse && i === j)
            document.getElementById(b.getAttribute('aria-controls')).hidden = collapse || i !== j
            parts[j].hidden = i !== j
          })
        }),
    )
  })
  all('[data-tabs]').forEach((set) => {
    const tabs = all('[role=tab]', set).filter((t) => t.closest('[data-tabs]') === set)
    const narrow = matchMedia('(max-width:799px)')
    const vertical = () => set.classList.contains('features') && narrow.matches
    function orientation() {
      one('[role=tablist]', set).setAttribute(
        'aria-orientation',
        vertical() ? 'vertical' : 'horizontal',
      )
    }
    narrow.addEventListener('change', orientation)
    orientation()
    function select(index) {
      tabs.forEach((t, i) => {
        t.tabIndex = i === index ? 0 : -1
        t.setAttribute('aria-selected', i === index)
        const panel = document.getElementById(t.getAttribute('aria-controls'))
        panel.hidden = i !== index
      })
      const tab = tabs[index],
        bar = tab.parentElement
      if (bar.scrollWidth > bar.clientWidth)
        bar.scrollTo({
          left: tab.offsetLeft - (bar.offsetWidth - tab.offsetWidth) / 2,
          behavior: reduced.matches ? 'instant' : 'smooth',
        })
    }
    // A shared link can point inside an initially hidden capability.
    function revealFeature() {
      const target = document.getElementById(location.hash.slice(1))
      if (!target?.matches('.feature-split') || target.closest('[data-tabs]') !== set) return
      const panel = target.closest('[role=tabpanel]')
      const index = tabs.findIndex((tab) => tab.getAttribute('aria-controls') === panel?.id)
      if (index < 0) return
      select(index)
      const position = () => {
        if (location.hash !== '#' + target.id || panel.hidden) return
        const top = target.getBoundingClientRect().top
        const headerHeight = header.offsetHeight
        const inset = Math.max(
          headerHeight + 6,
          (innerHeight - target.offsetHeight + headerHeight) / 2,
        )
        window.scrollBy({ top: top - inset, behavior: 'instant' })
      }
      if (document.readyState === 'complete') requestAnimationFrame(position)
      else window.addEventListener('load', position, { once: true })
    }
    if (set.querySelector('.feature-split[id]')) {
      revealFeature()
      addEventListener('hashchange', revealFeature)
    }
    tabs.forEach((tab, i) => {
      tab.onclick = () => select(i)
      tab.onkeydown = (e) => {
        const to = {
          ArrowUp: vertical() ? (i + tabs.length - 1) % tabs.length : null,
          ArrowDown: vertical() ? (i + 1) % tabs.length : null,
          ArrowLeft: (i + tabs.length - 1) % tabs.length,
          ArrowRight: (i + 1) % tabs.length,
          End: tabs.length - 1,
          Home: 0,
        }[e.key]
        if (to != null) {
          e.preventDefault()
          select(to)
          tabs[to].focus()
        }
      }
    })
  })
  const modal = one('#viewer')
  const stage = one('[data-stage]')
  const zoomButton = one('[data-zoom]')
  let trigger = null
  function zoom(enabled, atX = 0.5, atY = 0.5) {
    stage.classList.toggle('zoomed', enabled)
    zoomButton.setAttribute('aria-label', enabled ? 'Zoom out' : 'Zoom in')
    stage.tabIndex = enabled ? 0 : -1
    if (enabled) {
      stage.scrollLeft = stage.scrollWidth * atX - stage.clientWidth / 2
      stage.scrollTop = stage.scrollHeight * atY - stage.clientHeight / 2
      stage.focus({ preventScroll: true })
    } else {
      stage.scrollTo(0, 0)
    }
  }
  function showMedia() {
    const poster = one('img', trigger)
    zoom(false)
    const media = document.createElement('img')
    media.alt = poster?.alt || trigger.dataset.title
    media.draggable = false
    media.onclick = (event) => {
      const r = media.getBoundingClientRect()
      zoom(
        !stage.classList.contains('zoomed'),
        (event.clientX - r.left) / r.width,
        (event.clientY - r.top) / r.height,
      )
    }
    media.src = trigger.dataset.view
    stage.replaceChildren(media)
    zoomButton.hidden = false
    one('[data-concept]').hidden = !trigger.matches('.screen:not(.illustration)')
  }
  zoomButton.onclick = () => zoom(!stage.classList.contains('zoomed'))
  all('[data-view]').forEach(
    (b) =>
      (b.onclick = () => {
        trigger = b
        one('#viewtitle').textContent = b.dataset.title
        showMedia()
        modal.showModal()
        one('[data-close]').focus({ preventScroll: true })
      }),
  )
  one('[data-close]').onclick = () => modal.close()
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close()
  })
  modal.addEventListener('close', () => {
    if (modal.open) return
    stage.replaceChildren()
    zoom(false)
    trigger = null
  })

  all('.road-scene').forEach((el) => {
    const route = one('.route-path', el),
      car = one('.road-car', el),
      length = route.getTotalLength()
    let start, raf
    function render(frame) {
      start ??= frame
      const t = Math.min(1, (frame - start) / 4500)
      const fraction = 0.18 + 0.29 * (1 - (1 - t) ** 1.3)
      const p = route.getPointAtLength(length * fraction),
        q = route.getPointAtLength(length * fraction + 2)
      car.setAttribute(
        'transform',
        'translate(' +
          p.x +
          ' ' +
          p.y +
          ') rotate(' +
          (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI +
          ')',
      )
      route.style.strokeDasharray = fraction + ' 1'
      if (t < 1) raf = requestAnimationFrame(render)
    }
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      if (entry.isIntersecting && !reduced.matches) {
        start = null
        raf = requestAnimationFrame(render)
      }
    }).observe(el)
  })
})()
