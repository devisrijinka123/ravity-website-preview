'use strict'
;(() => {
  const vehicle = document.querySelector('[data-vehicle]')
  if (vehicle) {
    const tip = vehicle.parentElement.querySelector('.rotation-tip')
    // Leave the static fallback out of the tab sequence if WebGL is unavailable.
    function updateControls() {
      const live = vehicle.style.backgroundImage === 'none'
      tip.hidden = !live
      vehicle.tabIndex = live ? 0 : -1
      if (live) {
        vehicle.setAttribute(
          'aria-description',
          'Drag or use the left and right arrow keys to rotate the model.',
        )
        vehicle.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight')
      } else {
        vehicle.removeAttribute('aria-description')
        vehicle.removeAttribute('aria-keyshortcuts')
      }
    }
    new MutationObserver(updateControls).observe(vehicle, {
      attributes: true,
      attributeFilter: ['style'],
    })
    updateControls()
  }

  const headings = [...document.querySelectorAll('.layer-button')]
  headings.forEach((heading, index) => {
    heading.addEventListener('keydown', (event) => {
      const to = {
        ArrowDown: (index + 1) % headings.length,
        ArrowUp: (index + headings.length - 1) % headings.length,
        Home: 0,
        End: headings.length - 1,
      }[event.key]
      if (typeof to === 'number') {
        event.preventDefault()
        headings[to].focus()
      }
    })
  })

  const root = document.querySelector('.solutions-show')
  if (!root) return

  const links = [...root.querySelectorAll('.row-link')]
  const previews = [...root.querySelectorAll('.team-example')]
  const [previous, next] = root.querySelectorAll('.preview-controls button')
  let current = 0
  let intent

  function cancelIntent() {
    clearTimeout(intent)
    intent = null
  }

  function select(index) {
    cancelIntent()
    if (current === index) return
    const moveFocus = previews[current].contains(document.activeElement)
    previews[current].hidden = true
    links[current].removeAttribute('data-active')
    current = index
    previews[current].hidden = false
    links[current].setAttribute('data-active', '')
    if (moveFocus) previews[current].querySelector('button').focus({ preventScroll: true })
  }

  // A deliberate pause avoids cycling through adjacent previews on the way
  // from a team name to the walkthrough.
  links.forEach((link, i) => {
    link.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse' || current === i || intent) return
      previews[i].querySelector('img').loading = 'eager'
      intent = setTimeout(() => select(i), 110)
    })
    link.addEventListener('pointerleave', cancelIntent)
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) select(i)
    })
  })

  function move(by) {
    select((current + by + previews.length) % previews.length)
  }
  previous.onclick = () => move(-1)
  next.onclick = () => move(1)
  root.querySelector('.demo-preview').addEventListener('keydown', (event) => {
    if (event.target.closest('.walk-surface')) return
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    move(event.key === 'ArrowRight' ? 1 : -1)
  })
})()
