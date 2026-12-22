'use strict'
// Service views share the same fault records and trip playback controls.
window.RavityWalkthroughs.register('service', (surface, key, { dashboard, interact }) => {
  const warranty = key === 'warranty',
    alerts = key === 'alerts',
    failure = key === 'failure-alert'
  const { body, controls, root, resize, destroy } = dashboard({
    section: warranty || failure ? 'Quality intelligence' : 'Fleet management',
    title: warranty ? 'Warranty and recall' : failure ? 'Failure prediction' : 'Predictive maintenance',
    css: `
    .row{display:flex;align-items:center;justify-content:space-between;gap:6px}
    .small,small{font-size:13px;color:var(--muted)}
    .meta{font-size:12px;color:#52667f;text-transform:uppercase;letter-spacing:.06em}
    .tag{display:inline-flex;gap:6px;align-items:center;padding:4px 9px;font-weight:520;border-radius:5px;font-size:13px;color:#4d636d;background:#eef3f5}
    .tag:before{content:"";width:6px;height:6px;background:#8191a4;border-radius:50%}
    .tag.high{color:#b51658;background:#ffe5f0}.high:before{background:var(--accent)}
    .tag.low{color:#1f7e77;background:#e5f9f7}.low:before{background:#2fbbb2}
    .line{border-top:1px solid var(--line);padding:11px 0}
    .detail{margin-top:13px}
    .feature{font-size:22px;line-height:1.2;margin:14px 0 5px;font-weight:560;letter-spacing:-.04em}
    .list{padding:0;overflow:hidden}
    .list>h3,.list>.row{padding:15px 16px}
    .entry{display:grid;text-align:left;align-items:center;width:100%;gap:4px;padding:0 16px;border-top:1px solid var(--line);transition:background .18s}
    .entry .tag{justify-self:start}
    .entry button:hover{text-decoration:underline}
    button.entry:hover{background:#f5f7f9}
    .entry[aria-pressed=true]{background:#f4f6f9;box-shadow:inset 3px 0 var(--accent)}
    .entry[aria-pressed=true] .arrow{color:var(--accent)}
    .entry.meta{height:37px;background:#f7f8fa}
    .arrow{color:#8997a9;font-size:21px;font-weight:400;text-align:right}
    .reveal{animation:appear .28s ease-out}
    @keyframes appear{from{opacity:.55;transform:translateY(3px)}}
    .dual{display:grid;grid-template-columns:1fr 300px;gap:12px;min-height:0}
    .tabular{font-family:'IBM Plex Mono',monospace;font-size:13px;letter-spacing:-.02em}
    .fault .entry{grid-template-columns:95px 80px 1fr 100px 12px}
    .fault button.entry{height:calc(322px / var(--rows))}
    .fault .row{height:55px}
    .fault .meta button{font:inherit;text-transform:uppercase;letter-spacing:inherit}
    .kpi{font-size:32px;font-weight:540;letter-spacing:-.055em;line-height:1.1}
    .bar{background:#ebeff4;height:6px;border-radius:2px;margin:6px 0 13px}
    .bar i{display:block;height:100%;border-radius:inherit;transition:width .45s ease}
    .campaigns .entry{grid-template-columns:1fr 106px 90px 17px}
    .campaigns button.entry{height:45px}
    .campaigns h3{padding-block:13px}
    #side .line{padding:8px 0}
    .plot{position:relative;margin-top:9px}
    .plot svg{width:100%;height:auto;overflow:visible;display:block}
    .plot text{fill:#556a84;font-size:12px}
    .plot input{position:absolute;left:32px;top:0;height:100%;width:calc(100% - 44px);cursor:crosshair;opacity:0;margin:0;touch-action:pan-y}
    .plot:focus-within{outline:2px solid #d01a66;outline-offset:3px}
    .keys{display:flex;gap:14px;color:#495b72;font-size:13px}
    .keys span{display:flex;align-items:center;gap:6px}
    .keys span:before{content:"";width:18px;border-top:2px solid var(--accent)}
    .keys span+span:before{border-top:2px dashed #7b8ca0}
    .atlas{padding:0;overflow:hidden;position:relative}
    .atlas svg{display:block;width:100%;height:100%}
    .atlas .vehicle{transition:transform .42s ease}
    .atlas button{position:absolute;transform:translate(-50%,-50%);width:32px;height:32px;border-radius:50%;display:grid;place-items:center}
    .atlas button:before{content:'';width:13px;height:13px;border-radius:50%;background:#334047;border:2px solid white;box-shadow:0 1px 3px #00000033}
    .atlas button[aria-pressed=true]:before,.atlas button:hover:before{width:17px;height:17px;background:var(--accent);box-shadow:0 0 0 7px #ff3b8d38}
    .atlas button span{position:absolute;bottom:32px;background:#1a2226;color:white;border-radius:4px;padding:5px 9px;white-space:nowrap;opacity:0;pointer-events:none;font-size:13px}
    .atlas button[aria-pressed=true] span,.atlas button:hover span,.atlas button:focus-visible span{opacity:1}
    .atlas button:hover,.atlas button:focus-visible{z-index:2}
    .atlas .coordinate{background:#ffffffee;padding:7px 11px;position:absolute;bottom:10px;left:10px;border-radius:5px;display:flex;gap:15px;align-items:center}
    .coordinate i{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent);margin-right:7px}
    .coordinate span+span i{background:#15272e}
    .incidents button.entry{height:65px;grid-template-columns:1fr 50px 14px}
    .incidents strong{display:block;font-size:15px;margin-bottom:3px}
    .incidents .entry[aria-pressed=true] small{color:#c0185e}
    .incidents .row{height:51px}
    .timeline .plot{margin-top:6px}
    .current{color:#b7175a;font-weight:560}
    .timer{font-size:15px;margin-left:15px}
    .slider{transition:transform .3s ease}
    .trend rect{animation:rise .35s ease-out;transform-origin:bottom;transform-box:fill-box}
    @keyframes rise{from{transform:scaleY(.5)}}
    .atlas button[aria-pressed=true] span{animation:appear .3s ease-out}
    .campaigns .entry{font-size:13.5px}
    .slider circle{transition:cy .3s ease}
    .hovering .slider circle{transition:none}
    .hovering .slider,.hovering .vehicle{transition:none}
    .trend{border-top:1px solid var(--line);padding-top:15px}
    .trend svg{display:block;width:100%;margin-top:10px}
    .compact button{padding:5px 11px;font-size:13px}
    `,
  })
  const metrics = (pairs) =>
    '<div class="metrics">' +
    pairs.map(([name, value]) => `<div><span>${name}</span><strong>${value}</strong></div>`).join('') +
    '</div>'
  const details = (pairs) =>
    '<div class="detail">' +
    pairs
      .map(
        ([name, value]) =>
          `<div class="row line"><span class="muted">${name}</span><strong>${value}</strong></div>`,
      )
      .join('') +
    '</div>'
  const segments = (action, labels, active) =>
    `<div class="segments" role="group" aria-label="${action}">${labels.map((label, i) => `<button data-action="${action}" data-index="${i}" aria-pressed="${active === i}">${label}</button>`).join('')}</div>`
  const badge = (value) => `<span class="tag ${value.toLowerCase()}">${value}</span>`
  const arrow = '<span class="arrow" aria-hidden="true">›</span>'
  const fmt = (x) => x.toLocaleString('en-US')
  const times = [
    '08:45',
    '08:16',
    '07:55',
    '07:32',
    '06:51',
    '06:20',
    '05:42',
    '05:15',
    '04:56',
    '04:20',
    '03:47',
    '02:39',
  ]
  const faults = [
    ['P2269', 'Water detected in fuel', 'Fuel system'],
    ['P0219', 'Engine overspeed', 'Powertrain'],
    ['P2281', 'Intake air leak', 'Air intake'],
    ['P0217', 'Coolant over temperature', 'Cooling'],
    ['P0562', 'Battery voltage low', 'Electrical'],
    ['P0500', 'Speed sensor signal', 'Transmission'],
  ]
  const records = [739, 542, 158, 226, 489, 367, 652, 481, 302, 704, 713, 626].map((vehicle, i) => ({
    vehicle,
    id: i,
    time: times[i],
    priority: ['High', 'Medium', 'Low'][i % 3],
    fault: faults[[0, 1, 2, 3, 4, 5, 1, 0, 3, 4, 5, 2][i]],
    status: ['Under review', 'Service booked', 'Monitoring', 'Assigned'][i % 4],
  }))
  const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
  const claims = [344, 327, 263, 290, 218, 210, 198, 154, 176, 146, 162, 136]
  const previous = [282, 302, 318, 308, 326, 319, 340, 301, 269, 280, 304, 315]
  const recalls = [
    ['Battery voltage variation', 216, 'High', 'Electrical', 'Under review', 84],
    ['Shift timing deviation', 84, 'Medium', 'Transmission', 'Assigned', 56],
    ['Brake sensor signal', 37, 'Low', 'Brakes', 'Monitoring', 26],
  ]
  let selected = 0,
    filter = 0,
    sort = 0,
    mode = 0,
    point = 11
  // The slider is also the pointer target for dragging across a chart.
  function plot(width, height, series, labels, max, spacing, comparison) {
    const x = (i) => 40 + ((width - 60) * i) / (series.length - 1),
      y = (value) => height - 24 - (value * (height - 36)) / max
    const path = (data) => data.map((value, i) => `${x(i)},${y(value)}`).join(' ')
    const color = comparison ? '#ed3b85' : '#273a43'
    const svg = `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true">
      <defs><linearGradient id="tint" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".16"/><stop offset="1" stop-color="${color}" stop-opacity=".015"/></linearGradient></defs>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M40 ${y((i * max) / 4)}H${width - 20}" stroke="#e2e8ef"/><text x="27" y="${y((i * max) / 4) + 4}" text-anchor="end">${(i * max) / 4}</text>`).join('')}
      ${comparison ? `<polyline points="${path(comparison)}" fill="none" stroke="#7b8ca0" stroke-width="2" stroke-dasharray="5 4"/>` : ''}
      <polygon points="40,${y(0)} ${path(series)} ${width - 20},${y(0)}" fill="url(#tint)"/>
      <polyline points="${path(series)}" fill="none" stroke="${color}" stroke-linejoin="round" stroke-width="2.4"/>
      ${labels.map((label, i) => `<text x="${x(i * spacing)}" y="${height - 3}" text-anchor="middle">${label}</text>`).join('')}
      ${comparison ? series.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.4" fill="white" stroke="${color}" stroke-width="2"/>`).join('') : `<path d="M${x(events[selected][2])} 10V${y(0)}" stroke="#ef5d9a" stroke-width="2" stroke-dasharray="3 3"/>`}
      <g class="slider"><path d="M0 9V${y(0)}" stroke="#e32071"/><circle r="5.5" fill="#ed3b85" stroke="white" stroke-width="2"/></g>
      </svg>`
    return `<div class="plot" data-width="${width}" data-height="${height}" data-max="${max}">${svg}<input type="range" min="0" max="${series.length - 1}" step="1" value="${point}" aria-label="${warranty ? 'Month' : 'Trip time'}"></div>`
  }
  function warrantyView() {
    controls.innerHTML = segments('View', ['Warranty claims', 'Active recalls'], mode)
    body.style.gridTemplateRows = '78px 1fr'
    body.innerHTML =
      metrics([
        ['Vehicles in warranty', '15,847'],
        ['Claims this year', fmt(claims.reduce((a, b) => a + b))],
        ['Active recalls', '3'],
        ['Projected savings', '$2.4M'],
      ]) +
      `<div class="dual"><section class="panel"><div class="row"><h3>Monthly warranty claims</h3><div class="keys"><span>This year</span><span>Previous year</span></div></div>
      <div class="row" style="margin:24px 0 15px"><div><div class="small" id="month"></div><div class="kpi" id="total"></div></div><span class="tag low" id="change"></span></div>
      ${plot(566, 247, claims, months, 400, 1, previous)}</section>
      <div id="side" style="display:grid;gap:12px;grid-template-rows:${mode ? '222px 1fr' : '1fr'}">
      ${
        mode
          ? `<section class="campaigns panel list"><h3>Active recalls</h3>${recalls.map(([name, n], i) => `<button style="grid-template-columns:1fr auto 12px;height:56px" class="entry" data-action="Recall" data-index="${i}" aria-pressed="${i === selected}"><span>${name}</span><strong>${n}</strong>${arrow}</button>`).join('')}</section>
      <section class="panel reveal"><div class="row"><h3>${recalls[selected][3]}</h3>${badge(recalls[selected][2])}</div>${details(
        [
          ['Vehicles', recalls[selected][1]],
          ['Status', recalls[selected][4]],
          ['Inspected', recalls[selected][5]],
        ],
      )}</section>`
          : `<section class="panel"><h3>Claims by system</h3><div style="margin:24px 0 20px" class="small" id="period"></div>
      ${['Electrical', 'Transmission', 'Engine', 'Brakes', 'Other'].map((name, i) => `<div class="row"><span>${name}</span><strong class="count"></strong></div><div class="bar" style="height:9px;margin-bottom:24px"><i style="background:${['#ed3b85', '#32424b', '#667f9d', '#a6b1be', '#c7ced6'][i]};width:0"></i></div>`).join('')}</section>`
      }</div></div>`
    move(point)
  }
  function alertsView() {
    controls.innerHTML = segments('Priority', ['All priorities', 'High', 'Medium', 'Low'], filter)
    const shown = records.filter((r) => !filter || r.priority === ['', 'High', 'Medium', 'Low'][filter])
    const sorters = [
      (a, b) => a.id - b.id,
      (a, b) => a.vehicle - b.vehicle,
      (a, b) => a.fault[0].localeCompare(b.fault[0]),
      (a, b) =>
        ['High', 'Medium', 'Low'].indexOf(a.priority) - ['High', 'Medium', 'Low'].indexOf(b.priority),
    ]
    shown.sort(sorters[sort])
    const r = records[selected],
      page = Math.floor(shown.indexOf(r) / 6)
    const spark = [3, 5, 3, 7, 5, 9, 4, 6, 10, 8, 12, 11, 14, 12, 17, 18].map(
      (v, i) => 4 + ((v * (selected + 1)) % 17),
    )
    body.style.gridTemplateRows = '78px 1fr'
    body.innerHTML =
      metrics([
        ['Open alerts', records.length],
        ['High priority', 4],
        ['Under review', 3],
        ['Service booked', 3],
      ]) +
      `<div class="dual"><section class="panel list fault" style="--rows:${Math.min(shown.length, 6)}"><div class="row"><h3>Diagnostic alerts</h3><div class="compact">${shown.length > 6 ? segments('Page', ['1–6', '7–12'], page) : `<span class="small">${shown.length} alerts</span>`}</div></div>
      <div class="entry meta">${['Vehicle', 'DTC', 'Description', 'Priority'].map((name, i) => (i === 2 ? '<span>Description</span>' : `<button data-action="Sort" data-index="${[1, 2, 0, 3][i]}">${name} ${sort === [1, 2, 0, 3][i] ? '↑' : '↕'}</button>`)).join('')}</div>
      ${shown
        .slice(page * 6, page * 6 + 6)
        .map(
          (item) =>
            `<button class="entry" data-action="Alert" data-index="${item.id}" aria-pressed="${item.id === selected}"><strong>VH ${item.vehicle}</strong><span class="tabular">${item.fault[0]}</span><span>${item.fault[1]}</span>${badge(item.priority)}${arrow}</button>`,
        )
        .join('')}</section>
      <section class="panel reveal"><div class="row"><h3>VH ${r.vehicle}</h3>${badge(r.priority)}</div>
      <div class="feature" style="min-height:53px">${r.fault[1]}</div>
      ${details([
        ['Fault code', r.fault[0]],
        ['System', r.fault[2]],
        ['Detected', 'Today, ' + r.time],
        ['Status', r.status],
      ])}
      <div class="trend"><div class="row"><strong>Occurrences</strong><small>Last 16 days</small></div>
      <svg viewBox="0 0 266 65" role="img" aria-label="Fault occurrences over the last 16 days">${spark.map((v, i) => `<rect x="${i * 16.75}" y="${63 - v * 3}" height="${v * 3}" width="12" rx="2" fill="${i === 15 ? '#ef3b86' : '#a1adbb'}"><title>Day ${i + 1} · ${v} occurrences</title></rect>`).join('')}</svg></div></section></div>`
    return shown
  }
  const events = failure
    ? [
        ['Road roughness', 'Elevated', 44, 'Riverside', 'Road surface'],
        ['Battery voltage', '11.8 V', 68, 'East Park', 'Electrical'],
        ['Coolant temperature', '92 °C', 16, 'West End', 'Cooling'],
        ['Engine speed', '2,815 rpm', 28, 'Central', 'Powertrain'],
      ]
    : [
        ['Water detected in fuel', 'P2269', 60, 'Station Road', 'High'],
        ['Intake air leak', 'P2281', 20, 'Depot Street', 'Medium'],
        ['Engine overspeed', 'P0219', 40, 'Park Road', 'High'],
      ]
  const timeAt = (t) => {
    const minutes = (failure ? 840 : 510) + Math.floor(t / (failure ? 2 : 4))
    return [Math.floor(minutes / 60), minutes % 60, (t % (failure ? 2 : 4)) * (failure ? 30 : 15)]
      .map((v) => String(v).padStart(2, '0'))
      .join(':')
  }
  // Sampled at 30 s for the full journey and 15 s for the maintenance window.
  const speeds = failure
    ? [
        0, 5, 10, 13, 19, 27, 34, 43, 41, 36, 38, 43, 44, 40, 52, 50, 42, 35, 26, 16, 23, 32, 30, 37,
        41, 46, 45, 57, 51, 55, 61, 49, 43, 38, 32, 22, 16, 10, 0, 0, 8, 18, 29, 36, 29, 25, 28, 33, 36,
        45, 58, 49, 39, 36, 34, 37, 39, 42, 47, 41, 37, 36, 35, 31, 27, 32, 41, 34, 28, 20, 16, 22, 29,
        46, 51, 44, 41, 22, 17, 8, 0,
      ]
    : [
        0, 4, 17, 20, 44, 54, 54, 40, 27, 43, 37, 30, 25, 16, 10, 9, 2, 0, 0, 12, 24, 29, 21, 35, 44,
        48, 35, 38, 25, 29, 24, 13, 20, 17, 19, 44, 38, 48, 57, 62, 56, 52, 35, 24, 13, 17, 10, 13, 23,
        21, 14, 11, 0, 0, 4, 13, 18, 12, 18, 20, 29, 34, 30, 26, 20, 23, 37, 34, 38, 41, 43, 33, 22, 20,
        24, 16, 12, 9, 7, 0, 0,
      ]
  const engine = speeds.map((v, i) => (v ? Math.round(900 + v * 29 + 240 * Math.sin(i * 0.9)) : 820))
  engine[failure ? 28 : 40] = failure ? 2815 : 3682
  const distance = [0]
  for (let i = 1; i < speeds.length; i++)
    distance.push(distance[i - 1] + speeds[i - 1] / (failure ? 120 : 240))
  const names = failure
    ? ['West End', 'Riverside', 'Central', 'East Park', 'Green Park']
    : ['Depot Street', 'Park Road', 'North Campus', 'Station Road', 'Green Park']
  // Draw the local street plan and route in the same coordinate system as the event markers.
  const route =
    'M49 57L94 87L122 105L176 115L195 117L260 160L294 179L320 182L350 168L370 169L419 208L468 224L537 217'
  function map() {
    const roads = [
      'M-20 19L122 105L195 117L294 179L320 182L372 169L419 208L468 224L633 210',
      'M80 340L128 222L176 115L204 -10',
      'M254 335L276 246L294 179L330 80L365 -10',
      'M-10 242L132 221L209 179L346 97L607 45',
      'M355 330L405 245L471 85L517 -10',
      'M0 257L209 272L375 245L580 257',
      'M-10 81L96 89L234 65L455 87L614 137',
    ]
    return `<section class="panel atlas">
      <svg viewBox="0 0 570 312" preserveAspectRatio="none" aria-hidden="true">
        <defs>${[17, -27, 8]
          .map(
            (
              angle,
              i,
            ) => `<pattern id="grid${i}" width="93" height="69" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})"><rect width="93" height="69" fill="#e7ecf2"/>
        <path d="M0 0H93V69H0ZM26 0V69M59 0V69M0 19H93M26 38H93M0 49H26M59 58H93" fill="none" stroke="white" stroke-width="2"/>
        <path d="M4 5h13v6H4ZM35 25h14v9H35ZM68 44h19v6H68ZM31 46h8v14h-8ZM65 5h18v9H65Z" fill="#dce1e6"/></pattern>`,
          )
          .join('')}</defs>
        <path fill="url(#grid0)" d="M0 0h570v312H0Z"/>
        <path fill="url(#grid1)" d="M0 242L135 221L207 179L349 97L570 52V0H0Z"/>
        <path fill="url(#grid2)" d="M0 257L209 272L375 245L471 85L517 0H570V312H0Z"/>
        <path fill="#c6f1ee" d="M0 0H141L72 61L0 37ZM420 312L460 251L570 264V312ZM368 113L438 99L416 153L380 161ZM72 241L125 240L109 263L53 258Z"/>
        <path d="M-17 185C130 135 205 245 317 122S430 141 594 98" stroke="#c4d8df" stroke-width="17" fill="none"/>
        ${[9, 6].map((w, i) => roads.map((d) => `<path d="${d}" fill="none" stroke="${i ? '#ffffff' : '#d7dce2'}" stroke-width="${w}" stroke-linejoin="round"/>`).join('')).join('')}
        ${names.map((name, i) => `<text x="${[96, 250, 265, 491, 436][i]}" y="${[147, 237, 42, 121, 289][i]}" text-anchor="middle" fill="#556a84" font-size="11" font-weight="540" letter-spacing="1.1">${name.toUpperCase()}</text>`).join('')}
        <path d="${route}" stroke="#ffffff" stroke-width="8" fill="none"/>
        <path id="route" d="${route}" stroke-linejoin="round" stroke-linecap="round" stroke="#607895" stroke-width="4" fill="none"/>
        <path id="visited" d="${route}" stroke-linejoin="round" stroke-linecap="round" stroke="#1c2b33" stroke-width="4" fill="none" pathLength="100" stroke-dasharray="100"/>
        <circle cx="49" cy="57" r="6" stroke="white" stroke-width="2" fill="#25343c"/><circle cx="537" cy="217" r="6" stroke="#25343c" stroke-width="3" fill="white"/>
        <g class="vehicle"><circle r="10" fill="#1a2832" stroke="white" stroke-width="2"/><circle r="3" fill="white"/></g>
      </svg>
      <div class="coordinate small"><span><i></i>Selected alert</span><span><i></i>Vehicle route</span></div>
      ${events.map(([name, value, t], i) => `<button data-action="Event" data-index="${i}" aria-label="${name} at ${timeAt(t)}" aria-pressed="${i === selected}"><span>${timeAt(t).slice(0, 5)} · ${events[i][3]}</span></button>`).join('')}
    </section>`
  }
  const locate = (i) => {
    const path = body.querySelector('#route')
    return path.getPointAtLength((path.getTotalLength() * distance[i]) / distance[80])
  }
  function tripView() {
    const [name, code, t, location, priority] = events[selected]
    controls.innerHTML = failure
      ? '<span class="muted">RV-1042　 /　 Trip 577</span>'
      : segments(
          'Diagnostic code',
          events.map((e) => e[1]),
          selected,
        )
    body.style.gridTemplateRows = '314px 180px'
    const info = failure
      ? `<section class="panel list incidents"><div class="row"><h3>Vehicle alerts</h3><span class="small">30 Apr</span></div>
      ${events.map(([label, value, time], i) => `<button data-action="Event" data-index="${i}" class="entry" aria-pressed="${selected === i}"><span><strong>${label}</strong><small>${value}</small></span><span class="muted">${timeAt(time).slice(0, 5)}</span>${arrow}</button>`).join('')}</section>`
      : `<section class="panel reveal"><div class="row">${badge(priority)}<span class="tabular">DTC ${code}</span></div><div class="feature">${name}</div><span class="muted">Vehicle 5742</span>
      ${details([
        ['Detected', '12 Jul, ' + timeAt(t).slice(0, 5)],
        ['Location', location],
        ['Distance traveled', distance[t].toFixed(1) + ' km'],
        ['Speed at alert', speeds[t] + ' km/h'],
      ])}</section>`
    body.innerHTML = `<div class="dual" style="grid-template-columns:${failure ? '1fr 328px' : '328px 1fr'}">${failure ? map() + info : info + map()}</div>
      <section class="panel timeline"><div class="row"><div class="row"><h3>${mode ? 'Engine speed' : 'Vehicle speed'}</h3><span class="timer muted" id="time"></span><strong class="timer current" id="value"></strong></div>
      <div class="compact">${segments('Signal', ['Speed', 'RPM'], mode)}</div></div>
      ${plot(
        878,
        111,
        mode ? engine : speeds,
        Array.from({ length: 9 }, (_, i) => timeAt(i * 10).slice(0, failure ? 5 : 8)),
        mode ? 4000 : failure ? 80 : 64,
        10,
      )}</section>`
    body.querySelectorAll('.atlas button').forEach((el, i) => {
      const p = locate(events[i][2])
      el.style.left = (p.x / 570) * 100 + '%'
      el.style.top = (p.y / 312) * 100 + '%'
    })
    move(point)
  }
  function move(i) {
    point = i
    const chart = body.querySelector('.plot'),
      { width, height, max } = chart.dataset
    const series = warranty ? claims : mode ? engine : speeds
    const put = (id, text) => {
      body.querySelector('#' + id).textContent = text
    }
    chart.querySelector('.slider').style.transform =
      `translate(${40 + ((width - 60) * i) / (series.length - 1)}px,0)`
    chart
      .querySelector('.slider circle')
      .setAttribute('cy', height - 24 - (series[i] * (height - 36)) / max)
    const range = chart.querySelector('input')
    range.value = i
    if (warranty) {
      const delta = Math.round((claims[i] / previous[i] - 1) * 100)
      put('month', months[i] + ' claims')
      put('total', claims[i])
      put('change', (delta > 0 ? '+' : '') + delta + '% year over year')
      body.querySelector('#change').className = 'tag ' + (delta > 0 ? 'high' : 'low')
      range.setAttribute('aria-valuetext', months[i] + ', ' + claims[i] + ' claims')
      if (!mode) {
        put('period', months[i] + ' · ' + claims[i] + ' claims')
        const mix = [42 - (i % 4), 26 + (i % 4), 15 + (i % 3), 10 - (i % 3), 7],
          counts = mix.map((p) => Math.round((p * claims[i]) / 100))
        counts[4] += claims[i] - counts.reduce((a, b) => a + b)
        body.querySelectorAll('.count').forEach((node, j) => {
          node.textContent = counts[j]
          body.querySelectorAll('.bar i')[j].style.width = (counts[j] / claims[i]) * 100 + '%'
        })
      }
    } else {
      const value = fmt(series[i]) + (mode ? ' rpm' : ' km/h')
      put('time', timeAt(i))
      put('value', value)
      range.setAttribute('aria-valuetext', timeAt(i) + ', ' + value)
      const p = locate(i)
      body.querySelector('.vehicle').style.transform = `translate(${p.x}px,${p.y}px)`
      body
        .querySelector('#visited')
        .setAttribute('stroke-dashoffset', 100 - (distance[i] / distance[80]) * 100)
    }
  }
  const steps = warranty
    ? ['Monthly claims', 'Claim mix', 'Active recalls']
    : alerts
      ? ['All alerts', 'High priority', 'Under review']
      : failure
        ? ['Road surface', 'Battery', 'Coolant', 'Engine']
        : ['Fuel system', 'Air intake', 'Engine']
  let shown = []
  function render() {
    const old = body.querySelector('.slider')?.style.transform
    const oldCy = body.querySelector('.slider circle')?.getAttribute('cy')
    const oldPin = body.querySelector('.vehicle')?.style.transform
    if (warranty) warrantyView()
    else if (alerts) shown = alertsView()
    else tripView()
    if (old && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
      const cursor = body.querySelector('.slider')
      const dot = body.querySelector('.slider circle')
      const pin = body.querySelector('.vehicle')
      const duration = { duration: 380, easing: 'ease-out' }
      cursor.animate([{ transform: old }, { transform: cursor.style.transform }], duration)
      dot.animate([{ cy: oldCy + 'px' }, { cy: dot.getAttribute('cy') + 'px' }], duration)
      if (pin && oldPin)
        pin.animate([{ transform: oldPin }, { transform: pin.style.transform }], duration)
    }
  }
  function select(i) {
    mode = 0
    filter = 0
    sort = 0
    if (warranty) {
      selected = 0
      mode = i === 2 ? 1 : 0
      point = [11, 4, 11][i]
    } else if (alerts) {
      filter = i === 1 ? 1 : 0
      selected = [0, 3, 4][i]
    } else {
      selected = i
      point = events[i][2]
      mode = events[i][0] === 'Engine speed' ? 1 : 0
    }
    render()
  }
  function click(event) {
    const target = event.target.closest('button[data-action]')
    if (!target) return
    const { action, index } = target.dataset,
      i = +index
    if (action === 'View') {
      mode = i
      selected = 0
    } else if (action === 'Recall') selected = i
    else if (action === 'Signal') mode = i
    else if (action === 'Sort') sort = sort === i ? 0 : i
    else if (action === 'Alert') selected = i
    else if (action === 'Priority') {
      filter = i
      selected = i ? i - 1 : 0
    } else if (action === 'Page') selected = shown[i * 6].id
    else {
      selected = i
      point = events[i][2]
      mode = events[i][0] === 'Engine speed' ? 1 : 0
    }
    interact(
      warranty
        ? mode
          ? 2
          : 1
        : alerts
          ? filter === 1
            ? 1
            : records[selected].status === 'Under review'
              ? 2
              : 0
          : selected,
    )
    const scope = target.closest('.atlas')
      ? '.atlas '
      : target.closest('.incidents')
        ? '.incidents '
        : ''
    const focused = target.matches(':focus-visible')
    render()
    if (focused)
      root
        .querySelector(`${scope}button[data-action="${action}"][data-index="${i}"]`)
        ?.focus({ preventScroll: true })
  }
  body.addEventListener('input', (event) => {
    if (event.target.type === 'range') {
      interact()
      move(+event.target.value)
    }
  })
  body.addEventListener('pointerdown', (event) => {
    if (event.target.type === 'range') {
      interact()
      body.classList.add('hovering')
    }
  })
  body.addEventListener('pointerup', () => body.classList.remove('hovering'))
  body.addEventListener('pointercancel', () => body.classList.remove('hovering'))
  body.addEventListener('click', click)
  controls.addEventListener('click', click)
  return { steps, select, resize, destroy }
})
