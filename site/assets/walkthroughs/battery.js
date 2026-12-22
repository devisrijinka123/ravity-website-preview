'use strict'
// The battery, cells, rails and terminals share a single isometric projection.
window.RavityWalkthroughs.register('battery', (surface, key, { dashboard, interact }) => {
  const prognosis = key === 'battery-prognosis',
    history = key === 'pack-history'
  const views = prognosis
    ? ['Capacity', 'Temperature', 'Voltage']
    : history
      ? ['Lifecycle', 'Identification', 'Specifications', 'Carbon footprint']
      : ['Identification', 'Specifications', 'Lifecycle', 'Carbon footprint']
  const { body, controls, resize, destroy } = dashboard({
    section: prognosis ? 'Engineering' : 'Compliance',
    title: prognosis ? 'Battery prognosis' : history ? 'Pack history' : 'Battery passport',
    css: `
    .rd-body{grid-template-columns:518px 382px;grid-template-rows:350px 144px}
    .battery-head,.module-controls,.bay-foot,.data-row,.chart-head,.moment,.readout,.key-label{display:flex;align-items:center;justify-content:space-between}
    .key-label{gap:7px}
    .pack{position:relative;isolation:isolate;overflow:hidden;padding:17px 19px}
    .battery-head{height:29px}
    .pack-id,.key-label,.bay-foot,.readout small,.moment,.period{font-size:13px;font-weight:460;color:var(--muted)}
    .pack-id,.unit-code{font-family:Plex,ui-monospace,monospace;font-size:13px;letter-spacing:0}
    .key-label svg{width:17px;height:17px}
    .pack-frame{position:absolute;left:1px;right:1px;top:47px;bottom:38px;background:radial-gradient(#dee2e7 .74px,transparent .88px) 1px 1px/15px 15px}
    .pack-frame svg{height:100%;width:100%;display:block;overflow:visible}
    .pack-frame .bay{cursor:pointer;touch-action:manipulation;outline:0}
    .bay .cover{opacity:0;transition:opacity .16s}
    .bay:hover .cover,.bay:focus-visible .cover{opacity:1}
    .bay:focus-visible .cover{stroke:#141a1e;stroke-width:5}
    .bay[aria-pressed=true] .base{opacity:0}
    .unit-lift{pointer-events:none;animation:lift .53s cubic-bezier(.2,.69,.17,1)}
    .guide{pointer-events:none;animation:grow .47s cubic-bezier(.2,.62,.29,1);transform-box:fill-box;transform-origin:bottom}
    @keyframes lift{from{transform:translateY(66px)}}
    @keyframes grow{from{transform:scaleY(0)}}
    .bay-foot{position:absolute;bottom:9px;left:19px;right:17px;height:29px}
    .mini-bars{display:flex;gap:4px;align-items:center}
    .mini-bars button{width:17px;display:grid;place-items:center;height:29px}
    .mini-bars button:after{content:"";height:6px;background:#dbe0e5;width:100%;border-radius:2px;transition:background-color .2s,height .2s}
    .mini-bars button:hover:after{background:#919eaf;height:9px}
    .mini-bars button[aria-pressed=true]:after{background:var(--accent);height:9px}
    .reading{padding:17px 19px 9px;overflow:hidden}
    .module-controls{gap:7px}
    .arrow{border:1px solid #dce1e6;background:white;display:grid;place-items:center;width:28px;height:28px;border-radius:6px}
    .arrow:hover{background:#f3f5f8}
    .arrow svg{display:block}
    .readout{margin-top:12px;min-height:74px;gap:6px;align-items:center}
    .readout strong{font-size:35px;line-height:1.2;letter-spacing:-.049em;font-weight:535}
    .readout small{display:block;margin-bottom:3px}
    .readout em{font-size:19px;font-weight:480;font-style:normal;color:var(--muted);margin-left:4px}
    .meter{display:grid;place-items:center;width:78px;height:78px;position:relative}
    .meter svg{position:absolute;inset:0}
    .meter b{font-size:14px;font-weight:580;letter-spacing:-.03em}
    .meter path{animation:meter .62s ease-out}
    @keyframes meter{from{stroke-dasharray:0 100}}
    .reading dl{margin-top:12px}
    .data-row{border-top:1px solid #ebeff3;height:38px;font-size:14px}
    .data-row dt{color:var(--muted)}
    .data-row dd{font-weight:530;letter-spacing:-.015em;text-align:right}
    .details{animation:reveal .3s ease-out}
    @keyframes reveal{from{opacity:.17;transform:translateY(4px)}}
    .wide{grid-column:1/-1;padding:13px 19px 8px;overflow:hidden}
    .chart-head{height:22px}
    .moment{gap:10px}
    .moment b{font-size:14px;font-weight:590;color:#222b32}
    .series{margin-top:6px;display:block;position:relative;height:91px}
    .series svg{display:block;width:100%;height:100%}
    .series button{position:absolute;top:0;bottom:0;width:7.6%;margin-left:-3.8%;text-align:center;color:#4a5d74;font-size:12px;display:flex;align-items:flex-end;justify-content:center}
    .series button:hover,.series button[aria-pressed=true]{color:#da1b6b;font-weight:590}
    .series button:before{content:"";position:absolute;left:50%;top:var(--pos);height:8px;width:8px;background:#ffffff;border:2px solid var(--accent);border-radius:50%;transform:translate(-50%,-50%);transition:box-shadow .2s,background-color .2s}
    .series button[aria-pressed=true]:before,.series button:hover:before{background:var(--accent);box-shadow:0 0 0 5px #f7479023}
    .curve{animation:draw .67s ease-out}
    @keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
    .timeline,.carbon-row{display:flex;align-items:stretch;gap:0;margin-top:12px}
    .timeline button,.carbon-row button{flex:1;min-width:0;position:relative;padding:5px 0 4px}
    .timeline button:before{content:"";position:absolute;left:7px;right:-7px;top:13px;height:2px;background:#dee2e7}
    .timeline button:nth-child(-n+3):before{background:#f481b1}
    .timeline button:last-child:before{display:none}
    .milestone{height:13px;width:13px;display:block;border:2px solid #ffffff;border-radius:50%;background:var(--accent);box-shadow:0 0 0 1px var(--accent);margin:2px 1px 11px;position:relative;transition:box-shadow .2s}
    .timeline button:last-child .milestone{background:#ffffff;border-color:#c1c9d2;box-shadow:none}
    .timeline button[aria-pressed=true] .milestone,.timeline button:hover .milestone{box-shadow:0 0 0 5px #f748912b}
    .timeline button[aria-pressed=true] .milestone{background:var(--accent);border-color:white}
    .timeline button[aria-pressed=true] b{color:#d11a66}.timeline button:hover b{text-decoration:underline;text-underline-offset:3px}
    .timeline b,.carbon-row b{font-weight:550;font-size:14px;display:block}
    .timeline span,.carbon-row span{font-size:13px;color:var(--muted);margin-top:4px;display:block}
    .breakdown{height:14px;display:flex;gap:3px;margin-top:16px;border-radius:4px;overflow:hidden}
    .breakdown button{background:var(--color);opacity:.54;transition:opacity .18s}
    .breakdown button[aria-pressed=true],.breakdown button:hover{opacity:1}
    .carbon-row{margin-top:8px}
    .carbon-row b{display:flex;gap:6px;align-items:center;color:var(--muted)}
    .carbon-row button[aria-pressed=true] b,.carbon-row button:hover b{color:var(--ink)}
    .carbon-row b:before{content:"";display:block;width:9px;height:9px;border-radius:2px;background:var(--color)}
    .carbon-row span{color:var(--ink);font-size:14px;font-weight:540;margin-left:15px}
    .period{font-size:12.5px}
    .event{min-height:84px;padding-top:13px}
    .event strong{font-size:23px;font-weight:560;letter-spacing:-.04em}
    .event p{color:var(--muted);font-size:14px;line-height:1.43;margin-top:6px}
    .record dl{margin-top:10px}
    .record .data-row{height:39px}.event+dl .data-row{height:35px}
    `,
  })
  const n2 = (n) => String(n).padStart(2, '0')
  const rowList = (items) =>
    '<dl>' +
    items.map(([k, v]) => `<div class="data-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('') +
    '</dl>'
  const polygon = (p, c, edge = '#425367', w = 0.94) =>
    `<polygon points="${p.join(' ')}" fill="${c}" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round"/>`
  function assembly() {
    const project = (x, y, z = 0) => [
      +(315 + (x - y) * 0.943).toFixed(2),
      +(128 + (x + y) * 0.417 - z).toFixed(2),
    ]
    const plate = (x, y, z, w, d, c, e, s) =>
      polygon(
        [
          [x, y],
          [x + w, y],
          [x + w, y + d],
          [x, y + d],
        ].map(([a, b]) => project(a, b, z)),
        c,
        e,
        s,
      )
    const wire = (a, b, c, w = 1) =>
      `<path d="M${project(...a)}L${project(...b)}" fill="none" stroke="${c}" stroke-width="${w}"/>`
    const alloy = ['url(#alloy)', '#a2adbb', '#657e9d'],
      frame = ['url(#trim)', '#4b5e76', '#34434d'],
      black = ['#29343c', '#202e36', '#141e26'],
      copper = ['#fe529a', '#e31d6f', '#b11657']
    const block = (x, y, z, w, d, h, colors, edge) => {
      const a = project(x, y + d, z),
        b = project(x + w, y + d, z),
        c = project(x + w, y, z)
      const A = project(x, y + d, z + h),
        B = project(x + w, y + d, z + h),
        C = project(x + w, y, z + h)
      return (
        polygon([a, b, B, A], colors[1], edge) +
        polygon([b, c, C, B], colors[2], edge) +
        plate(x, y, z + h, w, d, colors[0], edge)
      )
    }
    const screw = (x, y, z, r = 3.1) => {
      const [a, b] = project(x, y, z)
      return `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * 0.543}" fill="#34434b" stroke="#e8eff3" stroke-width=".83"/>`
    }
    let frameArt =
      block(3, 3, -8, 508, 290, 8, black) +
      block(0, 0, 0, 514, 296, 14, frame) +
      block(-3, -3, 14, 520, 302, 4, alloy)
    frameArt +=
      block(6, 6, 18, 502, 284, 3, black) +
      block(5, 5, 20, 11, 286, 8, alloy) +
      block(5, 5, 20, 504, 10, 8, alloy)
    let module = block(0, 0, 21, 114, 80, 36, black, '#212d35') + block(0, 0, 21, 5, 80, 42, frame)
    for (let i = 0; i < 8; i++) {
      const x = 4 + i * 13.25
      module += block(
        x,
        2,
        23,
        12.75,
        76,
        39,
        i % 2 ? ['url(#cell)', '#7a8b9f', '#475863'] : ['url(#alloy)', '#94a2b2', '#384951'],
        '#394851',
      )
      module += wire([x + 1.3, 3, 62], [x + 1.3, 77, 62], '#fcfdfe', 1.38)
      module += wire([x + 4.2, 13, 62], [x + 4.2, 67, 62], '#8c9aac', 0.74)
    }
    module +=
      block(109, 0, 21, 5, 80, 42, frame) +
      block(1, 78, 25, 112, 3, 8, frame) +
      block(1, 78, 51, 112, 3, 9, frame)
    module += block(1, 36, 62, 112, 8, 1.6, black)
    for (let i = 0; i < 4; i++) {
      const x = 10.5 + i * 26.5
      for (const y of [9, 71]) {
        module += block(x - 3.6, y - 3.4, 62, 20.4, 6.8, 1.8, y === 9 ? copper : alloy, '#596f8b')
        module += screw(x, y, 64, 2.4) + screw(x + 13.25, y, 64, 2.4)
      }
    }
    let rail = block(5, 281, 20, 504, 10, 13, alloy) + block(499, 5, 20, 10, 286, 13, alloy)
    for (let j = 0; j < 8; j++) {
      const y = 14 + j * 37
      rail +=
        block(514, y, 2, 10, 12, 13, frame) +
        screw(519, y + 6, 15) +
        screw(504, y, 33) +
        screw(504, y + 17, 33)
    }
    for (let j = 0; j < 10; j++) {
      const x = 14 + j * 51
      rail +=
        block(x, 296, 2, 14, 10, 13, frame) +
        screw(x + 7, 301, 15) +
        screw(x, 286, 33) +
        screw(x + 25, 286, 33)
    }
    rail += block(30, 291, 14, 76, 14, 20, black) + block(420, 292, 15, 42, 16, 15, black)
    for (const x of [36, 69])
      rail += block(x, 300, 16, 25, 20, 15, copper) + block(x + 4, 312, 17, 17, 13, 12, black)
    let slots = '',
      wells = ''
    const coords = (i) => project(21 + (i % 4) * 119, 20 + Math.floor(i / 4) * 86)
    const top = [
      [0, 0],
      [114, 0],
      [114, 80],
      [0, 80],
    ].map((p) => project(...p, 65))
    const label = (n, active) =>
      `<g transform="translate(${project(57, 40, 65)}) matrix(.943 .417 -.943 .417 0 0)"><rect x="-18" y="-12" width="36" height="24" rx="2" fill="${active ? '#ef3381' : '#eef2f4'}" stroke="#4f637c"/><text text-anchor="middle" y="6.4" font-size="19" font-weight="660" fill="${active ? 'white' : '#23333c'}">${n2(n)}</text></g>`
    for (let i = 0; i < 12; i++) {
      const [x, y] = coords(i),
        transform = `translate(${x - 315} ${y - 128})`
      wells += `<g transform="${transform}">${plate(0, 0, 21, 114, 80, '#152129', '#6b83a0')}${Array.from({ length: 10 }, (_, a) => wire([7 + 11 * a, 6, 21], [7 + 11 * a, 74, 21], '#35444d', 2)).join('')}</g>`
      slots += `<g class="bay" transform="${transform}" tabindex="0" role="button" aria-label="Module ${n2(i + 1)}" data-module="${i}"><g class="base"><use href="#module"/>${label(i + 1, false)}</g><polygon points="${top.join(' ')}" fill="#ff358926" stroke="#e9337f" stroke-width="3" class="cover"/></g>`
    }
    const gradient = (name, colors) =>
      `<linearGradient id="${name}" x1="0" x2=".96" y1="0" y2=".55">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
    const svg = `<svg viewBox="0 0 832 494" role="group" aria-label="Battery pack with twelve selectable modules">
      <defs>${gradient('cell', ['#b1bbc7', '#d7e0e5', '#8c9aab'])}${gradient('alloy', ['#edf2f5', '#c4d0d7', '#f7f9fb', '#a6b5bf'])}${gradient('trim', ['#617997', '#aebec6', '#6d84a1'])}
      <filter id="soft" x="-20%" width="140%" y="-30%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>
      <g id="module">${module}</g></defs>
      <g filter="url(#soft)" opacity=".26">${plate(5, 12, -12, 510, 292, '#0d2532', 'none')}</g>
      ${frameArt}${wells}${slots}${rail}<g class="picked" pointer-events="none"></g></svg>`
    const lift = (i) => {
      const [x, y] = coords(i)
      const lines = top
        .map(
          ([x, y]) =>
            `<path d="M${x},${y - 66}v111" stroke="#ee3984" stroke-opacity=".8" stroke-dasharray="5 5" stroke-width="1.8"/>`,
        )
        .join('')
      return `<g transform="translate(${x - 315} ${y - 128})"><g class="guide">${lines}</g><g transform="translate(0 -66)"><g class="unit-lift"><use href="#module"/>${polygon(top, '#ff429113', '#ef3080', 3.2)}${label(i + 1, true)}</g></g></g>`
    }
    return { svg, lift }
  }
  const model = assembly()
  const arrow = (d) =>
    `<button class="arrow" data-dir="${d}" aria-label="${d === 1 ? 'Next' : 'Previous'} module"><svg width="16" height="16" viewBox="0 0 16 16"><path d="${d === 1 ? 'M6 3.5 10.5 8 6 12.5' : 'M10 3.5 5.5 8 10 12.5'}" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg></button>`
  controls.innerHTML = `<div class="segments" role="group" aria-label="Battery views">${views.map((s, i) => `<button data-view="${i}">${s}</button>`).join('')}</div>`
  body.innerHTML = `<section class="panel pack">
    <div class="battery-head"><h3>Module assembly</h3><div class="key-label"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="4.8" width="15.5" height="10.5" rx="1.8"/><path d="M19 8v4M4 7v6M7 7v6M10 7v6M13 7v6"/></svg><span class="pack-id">BP-345234</span></div></div>
    <div class="pack-frame">${model.svg}</div>
    <div class="bay-foot"><span class="which"></span><div class="mini-bars" role="group" aria-label="Select a module">${Array.from({ length: 12 }, (_, i) => `<button data-module="${i}" aria-label="Select module ${n2(i + 1)}"></button>`).join('')}</div></div>
  </section>
  <section class="panel reading">
    <div class="battery-head"><h3 class="module-name"></h3><div class="module-controls">${arrow(-1)}${arrow(1)}</div></div>
    <div class="record-body"></div>
  </section>
  <section class="panel wide"></section>`
  let active = 2,
    step = 0,
    month = 11,
    event = 3,
    source = 0
  const names = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
  const months = names.map((n, i) => n + ' ' + (i < 5 ? '2024' : '2025'))
  const events = [
    [
      'Manufactured',
      '18 Jan 2024',
      'Pack assembled',
      '96 cells were assembled into 12 modules and passed the factory capacity test.',
      '0',
      '150.0',
      '100',
    ],
    [
      'Installed',
      '02 Feb 2024',
      'Vehicle installation',
      'Pack BP-345234 was paired with vehicle EV-0182 and entered fleet service.',
      '1',
      '150.0',
      '100',
    ],
    [
      'Inspected',
      '14 Jan 2025',
      'Annual inspection',
      'The service team checked cell balance, insulation and cooling.',
      '183',
      '147.9',
      '98.6',
    ],
    [
      'In service',
      '12 Jul 2025',
      'Latest reading',
      'The pack completed a full charge at a measured capacity of 144.6 Ah.',
      '312',
      '144.6',
      '96.4',
    ],
    [
      'Second life',
      'Pending review',
      'Reuse assessment',
      'A capacity test after retirement will assess suitability for stationary storage.',
      '—',
      '—',
      '—',
    ],
  ]
  const emissions = [
    ['Raw materials', 1976, '#344a58', 'Cathode, anode, electrolyte and enclosure materials.'],
    ['Cell production', 778, '#718d9b', 'Cell preparation, assembly, formation and testing.'],
    ['Pack assembly', 324, '#ed3c86', 'Pack housing, thermal management and integration.'],
    ['Transport', 162, '#a0acba', 'Inbound components and delivery of the assembled pack.'],
  ]
  const value = (v) => v.toLocaleString('en-US')
  const ranges = [
    {
      title: 'Usable capacity',
      unit: 'Ah',
      ticks: [150, 147, 144],
      digits: 1,
      series: [150, 149.8, 149.1, 148.3, 148.3, 147.9, 147.3, 147, 146.4, 145.8, 145.2, 144.6],
    },
    {
      title: 'Module temperature',
      unit: '°C',
      ticks: [35, 27, 19],
      digits: 1,
      series: [30.4, 28.2, 29.8, 27, 25.5, 23.2, 22.1, 24.5, 27.2, 28.3, 26.7, 26.1],
    },
    {
      title: 'Mean cell voltage',
      unit: 'V',
      ticks: [3.8, 3.7, 3.6],
      digits: 2,
      series: [3.76, 3.74, 3.72, 3.73, 3.75, 3.72, 3.69, 3.71, 3.68, 3.7, 3.66, 3.68],
    },
  ]
  const readings = (j, m) => {
    const delta = [0.22, -0.33, 0, 0.44, 0.28, -0.13, 0.12, -0.16, 0.31, 0.18, -0.29, 0.39][active]
    const v =
      ranges[j].series[m] +
      (j === 0 ? (delta * m) / 11 : j === 1 ? delta * 4.3 + Math.sin(m * 1.72) * delta : delta * 0.047)
    return Number(v.toFixed(ranges[j].digits))
  }
  const record = body.querySelector('.record-body'),
    wide = body.querySelector('.wide')
  const cells = () => `${n2(1 + 8 * active)}–${n2(8 + 8 * active)}`
  const code = () => 'M' + n2(active + 1)
  function healthReading(animated = true) {
    const info = ranges[step],
      capacity = readings(0, month),
      soh = (capacity / 1.5).toFixed(1)
    const metrics = [
      ['Cell group', cells()],
      ['Charge cycles', [87, 106, 126, 142, 164, 183, 204, 224, 247, 267, 291, 312][month]],
      ['Rated capacity', '150 Ah'],
      ['Usable capacity', capacity.toFixed(1) + ' Ah'],
      ['Temperature', readings(1, month).toFixed(1) + ' °C'],
      ['Mean cell voltage', readings(2, month).toFixed(2) + ' V'],
    ].filter((_, i) => i !== step + 3)
    record.innerHTML = `<div class="${animated ? 'details' : ''}">
      <div class="readout"><div><small>${info.title}</small><strong>${readings(step, month).toFixed(info.digits)}</strong><em>${info.unit}</em></div>
      <div class="meter" aria-label="State of health ${soh}%"><svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="34" stroke="#ebeff3" fill="none" stroke-width="6"/>
      <path d="M40 6a34 34 0 1 1-.01 0" stroke="#2baba3" stroke-linecap="round" stroke-width="6" stroke-dasharray="${soh} 100" pathLength="100" fill="none" style="${animated ? '' : 'animation:none'}"/></svg>
      <b style="text-align:center">${soh}%<span style="display:block;color:#526781;font-size:11px;font-weight:490">Health</span></b></div></div>${rowList(metrics)}</div>`
  }
  function graph() {
    const info = ranges[step],
      ticks = info.ticks
    const pts = names.map((_, i) => [
      49 + i * 71.5,
      9 + (54 * (ticks[0] - readings(step, i))) / (ticks[0] - ticks[2]),
    ])
    const path = 'M' + pts.join('L')
    wide.innerHTML = `<div class="chart-head"><h3>${['Capacity history', 'Temperature history', 'Cell voltage history'][step]}</h3><div class="moment"></div></div>
      <div class="series" role="group" aria-label="Monthly readings"><svg viewBox="0 0 872 91" aria-hidden="true">
      <defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fa3386" stop-opacity=".16"/><stop offset="1" stop-color="#fa3386" stop-opacity=".015"/></linearGradient></defs>
      ${ticks.map((n, i) => `<text x="0" y="${13 + 27 * i}" font-size="12" fill="#576d87">${n}</text><path d="M38 ${9 + 27 * i}H854" stroke="#e1e7ee"/>`).join('')}
      <path d="${path}V66H49Z" fill="url(#fill)"/>
      <path d="${path}" stroke="#ed3b85" stroke-width="2" stroke-linejoin="round" fill="none" class="curve" stroke-dasharray="1" pathLength="1"/>
      <path class="sample-mark" d="M0 3V69" stroke="#e94d8e" stroke-opacity=".6" stroke-dasharray="3 3"/></svg>
      ${pts.map(([x, y], i) => `<button data-month="${i}" style="left:${x / 8.72}%;--pos:${y}px" aria-label="${months[i]}, ${readings(step, i).toFixed(info.digits)} ${info.unit}">${names[i]}</button>`).join('')}</div>`
    sample()
  }
  function sample() {
    wide.querySelector('.moment').innerHTML =
      `<span>${months[month]}</span><b>${readings(step, month).toFixed(ranges[step].digits)} ${ranges[step].unit}</b>`
    wide.querySelector('.sample-mark').setAttribute('transform', `translate(${49 + 71.5 * month} 0)`)
    wide
      .querySelectorAll('[data-month]')
      .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.month === month))
  }
  const stage = (i) =>
    `<button data-event="${i}"><i class="milestone"></i><b>${events[i][0]}</b><span>${events[i][1]}</span></button>`
  function timeline() {
    wide.innerHTML = `<div class="chart-head"><h3>Lifecycle history</h3><span class="period">BP-345234</span></div><div class="timeline" role="group" aria-label="Pack lifecycle events">${events.map((e, i) => stage(i)).join('')}</div>`
    wide
      .querySelectorAll('[data-event]')
      .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.event === event))
  }
  function carbon() {
    wide.innerHTML = `<div class="chart-head"><h3>Carbon footprint by source</h3><div class="moment">Total <b>3,240 kg CO₂e</b></div></div>
    <div class="breakdown">${emissions.map(([name, v, color], i) => `<button data-source="${i}" aria-label="${name}, ${value(v)} kilograms CO₂e" style="flex:${v};--color:${color}"></button>`).join('')}</div>
    <div class="carbon-row" role="group" aria-label="Emission sources">${emissions.map(([name, v, color], i) => `<button data-source="${i}" style="--color:${color}"><b>${name}</b><span>${value(v)} kg CO₂e</span></button>`).join('')}</div>`
  }
  function passport() {
    const view = views[step],
      [name, date, title, copy, cycles, amp, health] = events[event],
      serial = '345234-' + code()
    let html
    if (view === 'Identification')
      html = rowList([
        ['Pack ID', 'BP-345234'],
        ['Manufacturer ID', 'MFR-0417'],
        ['Production date', '18 Jan 2024'],
        ['Pack model', 'Series 53'],
        ['Application', 'Passenger EV'],
        ['Module serial', serial],
        ['Cell group', cells()],
      ])
    if (view === 'Specifications')
      html = rowList([
        ['Chemistry', 'NMC'],
        ['Nominal pack voltage', '355.2 V'],
        ['Rated energy', '53.28 kWh'],
        ['Rated capacity', '150 Ah'],
        ['Pack weight', '384 kg'],
        ['Dimensions', '1,740 × 1,000 × 142 mm'],
        ['Cells in ' + code(), cells() + ' of 96'],
      ])
    if (view === 'Lifecycle')
      html =
        `<div class="event"><strong>${title}</strong><p>${copy}</p></div>` +
        rowList([
          ['Recorded', date],
          ['Charge cycles', cycles],
          ['Pack capacity', event === 4 ? 'Pending' : amp + ' Ah'],
          ['State of health', event === 4 ? 'Pending' : health + '%'],
          ['Module serial', serial],
        ])
    if (view === 'Carbon footprint') {
      const [category, amount, , description] = emissions[source]
      html =
        `<div class="event"><strong>${category}</strong><p>${description}</p></div>` +
        rowList([
          ['Source emissions', value(amount) + ' kg CO₂e'],
          ['Share of pack total', ((100 * amount) / 3240).toFixed(1) + '%'],
          ['Pack intensity', '60.8 kg CO₂e/kWh'],
          ['Share per module', (amount / 12).toFixed(1) + ' kg CO₂e'],
          ['Allocation', 'By rated energy'],
        ])
      wide
        .querySelectorAll('[data-source]')
        .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.source === source))
    }
    record.innerHTML = `<div class="details record">${html}</div>`
  }
  function moduleChange(index) {
    active = (index + 12) % 12
    body.querySelector('.which').textContent = 'Module ' + n2(active + 1) + ' of 12'
    body
      .querySelectorAll('[data-module]')
      .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.module === active))
    body.querySelector('.picked').innerHTML = model.lift(active)
  }
  function select(index) {
    step = index
    controls
      .querySelectorAll('[data-view]')
      .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.view === step))
    body.querySelector('.module-name').textContent = prognosis
      ? 'Module ' + n2(active + 1)
      : views[step] + ' · ' + code()
    if (prognosis) {
      healthReading()
      graph()
    } else {
      if (views[step] === 'Carbon footprint') carbon()
      else timeline()
      passport()
    }
  }
  function activate(el) {
    const d = el.dataset
    if ('view' in d) {
      interact(+d.view)
      select(+d.view)
    } else if ('module' in d || 'dir' in d) {
      interact()
      moduleChange('dir' in d ? active + Number(d.dir) : +d.module)
      select(step)
    } else if ('month' in d) {
      interact()
      month = +d.month
      sample()
      healthReading(false)
    } else if ('event' in d) {
      event = +d.event
      const target = views.indexOf('Lifecycle')
      interact(target)
      if (step !== target) {
        select(target)
        wide.querySelector('[data-event="' + event + '"]').focus({ preventScroll: true })
      } else {
        wide
          .querySelectorAll('[data-event]')
          .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.event === event))
        passport()
      }
    } else if ('source' in d) {
      interact()
      source = +d.source
      passport()
    }
  }
  const click = (e) => {
    const target = e.target.closest('button,[data-module]')
    if (target) activate(target)
  }
  controls.addEventListener('click', click)
  body.addEventListener('click', click)
  body.addEventListener('keydown', (e) => {
    const item = e.target.closest('button,[data-module]')
    if (!item) return
    const bay = item.classList.contains('bay')
    if (bay && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      activate(item)
      return
    }
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return
    const field = Object.keys(item.dataset)[0]
    if (!['module', 'month', 'source', 'event'].includes(field)) return
    const group = Array.from(item.parentElement.querySelectorAll('[data-' + field + ']'))
    const diff =
      (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) *
      (bay && ['ArrowUp', 'ArrowDown'].includes(e.key) ? 4 : 1)
    const target =
      group[
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? group.length - 1
            : (group.indexOf(item) + diff + group.length) % group.length
      ]
    e.preventDefault()
    target.focus({ preventScroll: true })
    activate(target)
  })
  moduleChange(active)
  return { steps: views, select, resize, destroy }
})
