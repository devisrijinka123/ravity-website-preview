'use strict'
;(() => {
  // The photos are crops of the two Jack White photographs credited in CREDITS.md.
  const parts = [
    {
      name: 'Rear bumper',
      view: 0,
      x: 26,
      y: 56,
      note: 'Check the left corner of the bumper for a possible scratch.',
    },
    {
      name: 'Rear lights',
      view: 0,
      x: 69,
      y: 47,
      note: 'Inspect the light housing for cracks or a chipped lens.',
    },
    {
      name: 'Left door',
      view: 1,
      x: 37,
      y: 57,
      note: 'Check the door panel for dents and paint damage.',
    },
    {
      name: 'Rear wheel',
      view: 1,
      x: 56,
      y: 67,
      note: 'Look for scuffs on the rim and cuts in the tyre sidewall.',
    },
  ]
  const views = ['Rear view', 'Left side']
  const paths = {
    reset: 'M3 4v6h6M3.5 10a9 9 0 1 1 1.4 7',
    flag: 'M5 21V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0',
    check: 'm4 12 5 5L20 6',
    alert: 'M12 8v5m0 3v.4M10.4 4.3 2 18q-.8 2 1.8 2h16.4q2.6 0 1.8-2L13.6 4.3q-1.6-2.4-3.2 0Z',
    camera:
      'M3 7h4l2-3h6l2 3h4q1 0 1 1v11q0 1-1 1H3q-1 0-1-1V8q0-1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
    next: 'm9 6 6 6-6 6',
  }
  const icon = (id, size = 17) =>
    `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`
  const css = `
    .rd-body{grid-template-columns:546px 1fr}
    .vehicle{margin-right:8px;color:#4a5d74}
    .photo{position:relative;border-radius:10px;isolation:isolate;overflow:hidden;background:#182227;color:white}
    .photo img,.vignette{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    .photo img{transition:opacity .36s,transform .56s cubic-bezier(.2,.75,.28,1);opacity:0;object-fit:cover}
    .photo img.show{opacity:1}
    .vignette{background:linear-gradient(#10171c57,transparent 22%,transparent 72%,#10171c78)}
    .shot,.zooms{position:absolute;display:flex;align-items:center;backdrop-filter:blur(14px);background:#11181dba;border:1px solid #ffffff29;border-radius:22px;font-size:14px;font-weight:510}
    .shot{top:20px;left:20px;gap:8px;padding:7px 13px}
    .zooms{bottom:22px;left:50%;transform:translateX(-50%);gap:4px;padding:4px}
    .zooms button{height:35px;width:49px;text-align:center;border-radius:24px}
    .zooms button:hover{background:#ffffff30}
    .zooms button[aria-pressed=true]{color:#12181c;background:#ffffff}
    .target{position:absolute;display:grid;place-items:center;width:42px;height:42px;transform:translate(-50%,-50%);transition:left .56s cubic-bezier(.2,.75,.28,1),top .56s cubic-bezier(.2,.75,.28,1)}
    .target:before{content:"";width:14px;height:14px;border-radius:50%;background:white;box-shadow:0 0 0 5px #ffffff44,0 2px 10px #09121c77}
    .target:hover:before{box-shadow:0 0 0 9px #ffffff55}
    .target[aria-pressed=true]{width:76px;height:60px;border-radius:8px;border:2px solid #ffffff;background:#ffffff11;box-shadow:0 1px 4px #09121c44}
    .target[aria-pressed=true]:before{border:2px solid white;background:var(--pin);box-shadow:0 0 0 7px #ffffff33}
    .target[aria-pressed=true].warning{border-color:#ff539b;background:#ff368a20}
    .target:not([aria-pressed=true]) span{display:none}
    .target span{position:absolute;left:50%;bottom:calc(100% + 25px);transform:translateX(-50%);background:#11191eef;white-space:nowrap;border-radius:6px;font-size:14px;padding:7px 12px;line-height:1.3;font-weight:560}
    .target span:after{content:"";position:absolute;top:100%;left:50%;width:1px;height:24px;background:white}
    .target.warning span,.target.warning span:after{background:#e72c7a}
    .target[aria-pressed=true] span{animation:reveal .35s ease-out}
    @keyframes reveal{from{opacity:0;translate:0 6px}}
    .panel{padding:20px;display:flex;flex-direction:column}
    .head,.item,.status,.actions,.count,.question{display:flex;align-items:center}
    .head{justify-content:space-between}
    .head h3{font-size:19px}
    .count{font-size:13px;color:#495c73}
    .progress{height:4px;border-radius:4px;background:#ecf0f4;margin:13px 0 18px;overflow:hidden}
    .progress i{display:block;height:100%;border-radius:inherit;background:#273a40;transition:width .4s}
    .items{display:grid;gap:4px}
    .item{height:50px;gap:10px;padding:0 11px 0 13px;border-radius:7px;font-weight:520;border:1px solid transparent;font-size:15px}
    .item:hover{background:#f5f7f9}
    .item[aria-pressed=true]{background:#f0f3f7;border-color:#d5dae0}
    .item>svg{color:#8493a6}
    .item[aria-pressed=true]>svg{color:var(--ink)}
    .number{font-size:13px;color:var(--muted)}
    .status{font-weight:480;font-size:13px;gap:5px;margin-left:auto;color:var(--muted)}
    [data-status=Clear]{color:#1e7670}
    [data-status=Review],[data-status=Flagged]{color:#c61861}
    .detail{margin-top:auto;padding-top:18px;border-top:1px solid var(--line)}
    .question{gap:7px;font-size:17px;letter-spacing:-.025em;font-weight:590}
    .detail p{margin-top:7px;height:58px;color:#4c5f76;line-height:1.5;font-size:14px;max-width:290px}
    .actions{gap:8px}
    .actions button{height:42px;flex:1}
    .actions .check{background:#192126;color:#ffffff;border-color:#192126}
    .actions .check:hover{background:#34444d}
    .actions .flag[aria-pressed=true]{background:#ffedf4;color:#b8175a;border-color:#f5b1cd}
    .actions .check[aria-pressed=true]{background:#1d746e;border-color:#1d746e}
  `
  window.RavityWalkthroughs.register('inspection', (surface, key, { dashboard, interact, base }) => {
    const { body, controls, resize, destroy } = dashboard({
      section: 'Inspection',
      title: 'Post-delivery inspection',
      css,
    })
    const order = key === 'bumper-review' ? [0, 1, 2, 3] : [2, 3, 0, 1]
    const zooms = [1, 1.5, 2]
    const initial = ['Review', 'Clear', 'Pending', 'Pending']
    let status = [...initial],
      current = order[0],
      zoom = 1
    controls.innerHTML = `<span class="vehicle">Vehicle 07</span><button class="control">${icon('reset', 16)} Reset</button>`
    body.innerHTML = `
      <div class="photo">
        <img alt="Vehicle 07 seen from behind"><img alt="Left door and rear wheel of Vehicle 07">
        <div class="vignette"></div>
        <div class="shot">${icon('camera')}<span></span></div>
        ${parts.map((p) => `<button class="target" aria-label="Inspect ${p.name.toLowerCase()}"><span>${p.name}</span></button>`).join('')}
        <div class="zooms" role="group" aria-label="Photo zoom">
          ${zooms.map((z) => `<button aria-label="Zoom to ${z * 100}%">${z}×</button>`).join('')}
        </div>
      </div>
      <div class="panel">
        <div class="head"><h3>Inspection checklist</h3><span class="count" aria-live="polite"></span></div>
        <div class="progress"><i></i></div>
        <div class="items">${parts.map((p, i) => `<button class="item"><span class="number">0${i + 1}</span>${p.name}<span class="status"></span>${icon('next', 15)}</button>`).join('')}</div>
        <div class="detail">
          <div aria-live="polite"><div class="question"></div><p></p></div>
          <div class="actions"><button class="control flag"></button><button class="control check"></button></div>
        </div>
      </div>`
    const one = (s) => body.querySelector(s)
    const all = (s) => Array.from(body.querySelectorAll(s))
    const photos = all('img'),
      pins = all('.target'),
      rows = all('.item'),
      scales = all('.zooms button')
    photos.forEach((photo, i) => {
      photo.src = new URL('walkthroughs/inspection-' + (i ? 'side' : 'rear') + '.webp', base).href
    })
    const press = (el, value) => el.setAttribute('aria-pressed', String(value))
    const update = () => {
      const part = parts[current]
      const x = Math.min(100 - 100 / zoom, Math.max(0, part.x - 50 / zoom))
      const y = Math.min(100 - 100 / zoom, Math.max(0, part.y - 50 / zoom))
      photos.forEach((photo, i) => {
        photo.classList.toggle('show', i === part.view)
        if (i === part.view)
          photo.style.transform = `translate(${(50 - x) * zoom - 50}%,${(50 - y) * zoom - 50}%) scale(${zoom})`
      })
      one('.shot span').textContent = views[part.view]
      const count = status.filter((s) => s === 'Clear' || s === 'Flagged').length
      one('.count').textContent = count + ' of 4 reviewed'
      one('.progress i').style.width = count * 25 + '%'
      scales.forEach((button, i) => press(button, zooms[i] === zoom))
      parts.forEach((p, i) => {
        const state = status[i],
          warning = state === 'Review' || state === 'Flagged'
        const pin = pins[i],
          posX = (p.x - x) * zoom,
          posY = (p.y - y) * zoom
        pin.hidden = p.view !== part.view || posX < 5 || posX > 95 || posY < 8 || posY > 90
        pin.style.left = posX + '%'
        pin.style.top = posY + '%'
        pin.style.setProperty('--pin', warning ? '#ef3582' : '#20807a')
        pin.classList.toggle('warning', warning)
        press(pin, i === current)
        press(rows[i], i === current)
        const badge = rows[i].querySelector('.status')
        badge.dataset.status = state
        badge.innerHTML =
          (state === 'Pending'
            ? ''
            : icon(state === 'Review' ? 'alert' : state === 'Flagged' ? 'flag' : 'check', 15)) + state
      })
      one('.question').textContent = part.name
      one('.detail p').textContent = part.note
      const flagged = status[current] === 'Flagged',
        checked = status[current] === 'Clear'
      press(one('.flag'), flagged)
      press(one('.check'), checked)
      one('.flag').innerHTML = icon('flag') + (flagged ? 'Unflag' : 'Flag issue')
      one('.check').innerHTML = icon('check') + (checked ? 'Undo check' : 'Mark clear')
    }
    const select = (i) => {
      current = order[i]
      zoom = current === 0 && key === 'bumper-review' ? 1.5 : 1
      update()
    }
    const inspect = (i) => {
      interact(order.indexOf(i))
      if (current === i) zoom = zoom === 1 ? 2 : 1
      else {
        current = i
        zoom = 1
      }
      update()
    }
    rows.forEach((row, i) => {
      row.onclick = pins[i].onclick = () => inspect(i)
    })
    scales.forEach((button, i) => {
      button.onclick = () => {
        interact()
        zoom = zooms[i]
        update()
      }
    })
    const mark = (value) => {
      interact()
      status[current] = status[current] === value ? (current === 0 ? 'Review' : 'Pending') : value
      update()
    }
    one('.flag').onclick = () => mark('Flagged')
    one('.check').onclick = () => mark('Clear')
    controls.querySelector('button').onclick = () => {
      interact(0)
      status = [...initial]
      select(0)
    }
    return { steps: order.map((i) => parts[i].name), select, resize, destroy }
  })
})()
