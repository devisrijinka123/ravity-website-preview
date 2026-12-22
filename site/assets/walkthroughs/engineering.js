'use strict'
;(() => {
  const css = `
  .eng {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .eng-head,.eng-line{display:flex;align-items:center;justify-content:space-between;gap:12px}
  .eng-line {height:46px;border-top:1px solid var(--line);font-size:15px}
  .eng-line span{color:#4b5e75}
  .eng-tag {display:inline-flex;align-items:center;font-size:13px;font-weight:510;padding:4px 9px;border-radius:5px;background:#eef1f5;color:#37474c}
  .positive{color:#1c6e69;background:#e1f8f6}
  .attention{color:#ae1555;background:#ffe9f2}
  .eng-select {border:1px solid #d9dde3;border-radius:7px;font-size:14px;font-weight:500;padding:8px 12px;min-height:37px;background:white;cursor:pointer}
  .eng-visual {position:relative;overflow:hidden;isolation:isolate}
  .eng-visual .eng-head{position:relative;z-index:2}
  .eng-car-zone {position:absolute;inset:54px 4px 46px}
  .eng-car-zone img{display:block;position:absolute;width:100%;height:100%;object-fit:contain;user-select:none;pointer-events:none;filter:drop-shadow(2px 12px 8px #1a2c352c)}
  .night {background:radial-gradient(ellipse at 49% 70%,#3e4e62 0%,#252f37 55%,#1b232a 100%);color:white;border-color:#1c272b}
  .night:before,.eng-graph:before{content:'';position:absolute;inset:0;z-index:-1;background-image:radial-gradient(#a7c3ce45 1px,transparent 1.2px);background-size:18px 18px}
  .night .eng-tag {background:#ffffff17;color:#eff5f7}
  .night .eng-location {display:flex;gap:6px;align-items:center;color:#dbe7ec;font-size:13px}
  .night .eng-location:before{content:'';height:6px;width:6px;background:#71dcd5;border-radius:50%}
  .eng-callout {position:absolute;bottom:14px;left:17px;right:17px;display:flex;gap:9px;align-items:center;font-size:14px;color:#29353a}
  .night .eng-callout{color:#d9e5ec}
  .eng-callout strong{font-size:16px;letter-spacing:-.025em;margin-right:auto}
  .eng-pin {width:43px;height:43px;border-radius:50%;position:absolute;transform:translate(-50%,-50%);display:grid;place-items:center}
  .eng-pin:before,.eng-pin:after{content:'';position:absolute;border-radius:50%;transition:transform .35s,background-color .3s}
  .eng-pin:before{width:32px;height:32px;border:1px solid #f6468f70;transform:scale(.55);background:#ed3b8535}
  .eng-pin:after{width:15px;height:15px;border:2px solid #ffffff;background:#263238;box-shadow:0 1px 4px #14263255}
  .eng-pin[aria-pressed=true]:before,.eng-pin:hover:before{transform:scale(1.15)}
  .eng-pin[aria-pressed=true]:after,.eng-pin:hover:after{background:#ef3a85;transform:scale(1.18)}
  .eng-it {display:flex;align-items:center;justify-content:space-between;gap:10px}
  .eng-tabs {display:flex;gap:5px}
  .eng-tabs button {font-size:14px;border-radius:6px;border:1px solid #e1e5ea;line-height:1.15;text-align:center;padding:9px 10px;color:#44556a;transition:background .2s,color .2s}
  .eng-tabs button:hover{background:#f5f7f9;color:#141a1e}
  .eng-tabs button[aria-pressed=true]{background:#1e282d;color:#ffffff;border-color:#1e282d}
  .eng-card {display:flex;flex-direction:column;gap:13px}
  .eng-card dl{margin-top:1px}
  .eng-card .eng-line{height:43px}
  .eng-split {display:flex;gap:8px;align-items:baseline}
  .eng-val{font-size:35px;letter-spacing:-.045em;font-weight:530;line-height:1.13;margin:3px 0}
  .eng-note{font-size:13px;color:#52667f;letter-spacing:-.01em}
  .eng-table{border-spacing:0;width:100%;font-size:14px;text-align:right}
  .eng-table td,.eng-table th{border-bottom:1px solid #eaeef3;height:34px;padding:0 8px;white-space:nowrap}
  .eng-table th{color:#536983;font-weight:440;font-size:13px;background:#f6f8fa}
  .eng-table td:first-child,.eng-table th:first-child{text-align:left}
  .eng-chart {display:block;width:100%;height:100%;font:13px Inter;letter-spacing:0;overflow:visible}
  .eng-chart text{fill:#566c86}
  .eng-chart path.series{stroke-linejoin:round;stroke-linecap:round;fill:none;animation:eng-trace .62s cubic-bezier(.22,.72,.22,1)}
  @keyframes eng-trace {from{stroke-dasharray:0 1}to{stroke-dasharray:1 1}}
  .eng-plot {position:relative;flex:1;min-height:0}
  .eng-plot .eng-point {position:absolute;top:0;bottom:0;transform:translateX(-50%);border-radius:4px}
  .eng-plot .eng-point:hover,.eng-plot .eng-point[aria-pressed=true]{background:#ee3b860d}
  .eng-point i{position:absolute;display:block;left:50%;width:11px;height:11px;border:2px solid white;box-shadow:0 0 0 1px #e73881;background:#ed3b85;border-radius:50%;transform:translate(-50%,-50%) scale(.55);transition:transform .16s}
  .eng-point:hover i,.eng-point[aria-pressed=true] i{transform:translate(-50%,-50%) scale(1.12)}
  .eng-point[aria-pressed=true]:before{content:'';border-left:1px dashed #e42876;position:absolute;top:6px;bottom:22px;left:50%;opacity:.68}
  .eng-bars {display:flex;position:relative;flex:1;gap:9px;min-height:0}
  .eng-bars:before{content:'';position:absolute;inset:15px 0 25px;background:repeating-linear-gradient(to bottom,#e7ecf2 0 1px,transparent 1px 25%);border-bottom:1px solid #dfe5ed}
  .eng-bars button{position:relative;flex:1;display:flex;align-items:center;justify-content:end;flex-direction:column;gap:7px;color:#50657e;font-size:13px}
  .eng-bars button strong{font-weight:530;color:#182f4b;height:18px}
  .eng-bars button i{width:55%;border-radius:3px 3px 0 0;background:#425266;transition:height .4s,background-color .25s}
  .eng-bars button:hover i,.eng-bars button[aria-pressed=true] i{background:var(--accent)}
  .eng-records{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:7px 12px}
  .eng-records .eng-line{height:35px;font-size:14px}
  .eng-field {display:flex;align-items:center;gap:9px;font-size:15px;height:41px;cursor:pointer}
  .eng-field input{cursor:pointer;width:17px;height:17px;accent-color:#26333b;margin:0}
  .eng-group{font-size:13px;color:var(--muted);margin:16px 0 6px;padding:16px 0 3px;border-top:1px solid var(--line)}
  .eng-download{display:flex;align-items:center;gap:9px;font-weight:500;padding:10px 16px;border-radius:7px;color:white;background:#13253b}
  .eng-download:hover{background:#33404f}
  .eng-datum{display:flex;gap:18px}
  .eng-datum span{display:flex;gap:5px;align-items:center;font-size:13px}
  .eng-datum span:before{content:'';width:8px;height:8px;border-radius:50%;background:var(--key)}
  .eng-graph{position:relative;isolation:isolate;padding:10px 0;background:#fafbfc;overflow:hidden;border-radius:6px;flex:1}
  .eng-graph:before{background-image:radial-gradient(#c4cbd486 1px,transparent 1px)}
  .eng-graph svg{position:absolute;inset:0;width:100%;height:100%}
  .eng-node{position:absolute;border-radius:7px;border:1px solid #d1d6dd;background:#ffffff;padding:10px 11px;box-shadow:0 3px 8px #23353f08;width:29%;height:64px;line-height:1.2;transform:translateY(-50%);transition:background .2s,border-color .25s,color .28s}
  .eng-node span{display:block;font-size:12.5px;color:#4f637c;margin-bottom:5px}
  .eng-node strong{font-size:14px;font-weight:550;letter-spacing:-.025em}
  .eng-node:hover{border-color:#ea5493}
  .eng-node[aria-pressed=true]{background:#232e34;border-color:#232e34;color:white}
  .eng-node[aria-pressed=true] span{color:#d7dee3}
  .eng-node[data-linked=true]:not([aria-pressed=true]){background:#f8f9fb;border-color:#ed5795}
  .eng-node[data-linked=true]:not([aria-pressed=true]) span{color:#bd175c}
  .eng-graph path{transition:stroke .2s}
  .eng-tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px}
  .eng-tags button{font-size:14px;flex:1;padding:7px 9px;white-space:nowrap;background:#f1f4f5;border-radius:5px;color:#3c4b5d;font-weight:500;text-align:center}
  .eng-tags button:hover{background:#dce4e6}
  .eng-summary{padding:12px;background:#f2f5f8;border-radius:6px;margin-top:auto;line-height:1.44}
  .eng-summary p{color:#4e627a;font-size:14px;margin-top:4px}
  `
  const tripId = (n) => 'T' + String(n + 1).padStart(2, '0')
  const metrics = (values) =>
    `<div class="metrics">${values.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join('')}</div>`
  const lines = (rows) =>
    rows.map(([k, v]) => `<div class="eng-line"><span>${k}</span><strong>${v}</strong></div>`).join('')
  const tabs = (items, attr = 'view') =>
    items.map((k, i) => `<button type="button" data-${attr}="${i}">${k}</button>`).join('')
  const mark = (el, name, value) =>
    el
      .querySelectorAll('[data-' + name + ']')
      .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset[name]) === value)))
  const changed = (el) => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      el.animate(
        [
          { opacity: 0.67, transform: 'translateY(2px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 285, easing: 'ease-out' },
      )
  }
  const fields = (labels) => labels.map((a, i) => `<option value="${i}">${a}</option>`).join('')
  const selectBox = (label, id, data) =>
    `<select aria-label="${label}" class="eng-select" data-${id}>${fields(data)}</select>`
  const colors = ['#ec3c85', '#34474f', '#889ca9']
  function trace(box, data, labels, config = {}) {
    const w = box.clientWidth || 530,
      h = box.clientHeight || 137
    const { unit = '', onPoint = null, selected = 0, range = null } = config
    const list = data.flat()
    const [lo, hi] = range || [
      Math.floor(Math.min(...list) * 0.995),
      Math.ceil(Math.max(...list) * 1.005),
    ]
    const pad = Math.max(29, String(hi).length * 8 + 10)
    const step = (w - pad - 23) / (labels.length - 1)
    const x = (i) => pad + step * i
    const y = (n) => 11 + ((h - 40) * (hi - n)) / Math.max(1, hi - lo)
    const series = data
      .map((values, i) => {
        const d = values.map((n, j) => (j ? 'L' : 'M') + x(j) + ' ' + y(n)).join(' ')
        return (
          `<path d="${d}" pathLength="1" class="series" stroke="${colors[i]}" stroke-width="2.3"/>` +
          (data.length > 1
            ? values
                .map(
                  (n, j) =>
                    `<circle cx="${x(j)}" cy="${y(n)}" r="3.2" stroke="white" stroke-width="1.4" fill="${colors[i]}"/>`,
                )
                .join('')
            : '')
        )
      })
      .join('')
    const axis = [lo, (lo + hi) / 2, hi]
      .map(
        (n) =>
          `<path d="M${pad} ${y(n)}H${w - 8}" stroke="#e1e7ee"/><text x="0" y="${y(n) + 4}">${Math.round(n * 10) / 10}</text>`,
      )
      .join('')
    // Match the SVG to the percentage positions of the controls, even at fractional zoom.
    box.innerHTML = `<svg class="eng-chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${axis}${series}${labels.map((v, i) => (step < 46 && i % 2 ? '' : `<text x="${x(i)}" y="${h - 4}" text-anchor="middle">${v}</text>`)).join('')}</svg>`
    if (!onPoint) return
    labels.forEach((label, i) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.className = 'eng-point'
      b.dataset.point = i
      b.style.cssText = `left:${(x(i) / w) * 100}%;width:${Math.min(step - 2, 42)}px`
      b.title = label + ' · ' + data[0][i] + unit
      b.setAttribute('aria-label', b.title)
      b.innerHTML = `<i style="top:${(y(data[0][i]) / h) * 100}%"></i>`
      b.onclick = () => onPoint(i)
      box.append(b)
    })
    mark(box, 'point', selected)
  }

  function twin({ body, controls, key, interact, base }) {
    const ev = key === 'battery-charging'
    const steps = ev ? ['Battery', 'Charging', 'Drive unit'] : ['Powertrain', 'Electrical', 'Tires']
    const profiles = ev
      ? [
          {
            unit: '%',
            metric: 'State of charge',
            series: [62, 59, 48, 43, 38, 36, 32, 31, 47, 58, 68, 76],
            range: [20, 100],
            xy: [51, 60],
            values: [
              ['Usable capacity', '58.4 kWh'],
              ['Pack voltage', '387 V'],
              ['Battery health', '96.4%'],
              ['Cell temperature', '31.2 °C'],
            ],
          },
          {
            unit: ' kW',
            metric: 'Charging power',
            series: [0, 0, 0, 0, 0, 0, 0, 0, 61, 54, 47, 38],
            range: [0, 80],
            xy: [78, 48],
            values: [
              ['Session', 'DC fast charge'],
              ['Energy added', '26.3 kWh'],
              ['Plugged in', '15:15'],
              ['Target charge', '80%'],
            ],
          },
          {
            unit: ' °C',
            metric: 'Motor temperature',
            series: [41, 56, 64, 72, 77, 79, 73, 69, 63, 55, 50, 45],
            range: [20, 100],
            xy: [28, 51],
            values: [
              ['Peak output', '112 kW'],
              ['Torque', '310 Nm'],
              ['Efficiency', '92.6%'],
              ['Energy recovered', '2.8 kWh'],
            ],
          },
        ]
      : [
          {
            unit: ' rpm',
            metric: 'Engine speed',
            series: [1310, 2130, 3120, 2140, 1820, 2300, 1920, 1350, 2470, 3110, 2140, 910],
            range: [0, 4000],
            xy: [25, 49],
            values: [
              ['Engine', '1.2 L'],
              ['Coolant', '87 °C'],
              ['Fuel level', '63%'],
              ['Transmission', '5-speed'],
            ],
          },
          {
            unit: ' V',
            metric: 'System voltage',
            series: [12.6, 14.3, 14.1, 14.2, 13.9, 14.2, 13.6, 14.1, 14.3, 14.1, 13.7, 12.8],
            range: [11, 15],
            xy: [39, 38],
            values: [
              ['Battery status', 'Normal'],
              ['Nominal voltage', '12 V'],
              ['Charge level', '86%'],
              ['Current draw', '4.1 A'],
            ],
          },
          {
            unit: ' psi',
            metric: 'Front tire pressure',
            series: [32.5, 32.7, 32.9, 33, 33.2, 33.1, 33.4, 33.5, 33.4, 33.3, 33.6, 33.4],
            range: [30, 36],
            xy: [62, 70],
            values: [
              ['Front left', '33.4 psi'],
              ['Front right', '33.6 psi'],
              ['Rear left', '32.9 psi'],
              ['Rear right', '32.8 psi'],
            ],
          },
        ]
    controls.innerHTML = `<div class="segments">${tabs(steps)}</div>${selectBox('Choose trip', 'trip', ['Trip 107', 'Trip 108', 'Trip 109'])}`
    body.style.cssText = 'grid-template-columns: 1.52fr 1fr;grid-template-rows:294px 200px'
    body.innerHTML = `<div class="panel eng-visual ${ev ? '' : 'night'}" style="${ev ? 'background:radial-gradient(ellipse at 50% 45%,white,#ebeff4)' : ''}">
      <div class="eng-head"><h3>${ev ? 'EV-042' : 'Vehicle 031'}</h3><span class="eng-tag ${ev ? 'positive' : ''}">Connected</span></div>
      <div class="eng-car-zone" style="inset:24px 8px 19px"><img draggable="false" alt="${ev ? 'Electric vehicle' : 'Compact hatchback'}">
        ${profiles.map((d, i) => `<button type="button" class="eng-pin" aria-label="Inspect ${steps[i]}" title="${steps[i]}" style="left:${d.xy[0]}%;top:${d.xy[1]}%" data-pin="${i}"></button>`).join('')}
      </div>
      <div class="eng-callout"><strong></strong><span class="eng-time"></span></div>
    </div>
    <div class="panel eng-card"><div class="eng-head"><h3 data-panel></h3><span class="eng-tag">Specifications</span></div>
      <div data-lines></div><div class="eng-it eng-note"><span data-tripid></span><span data-distance></span></div>
    </div>
    <div class="panel eng-card" style="grid-column:1/-1"><div class="eng-head"><h3 data-metric></h3><span class="eng-tag" data-selected></span></div><div class="eng-plot"></div></div>`
    const q = (sel) => body.querySelector(sel)
    q('img').src = new URL(ev ? 'walkthroughs/ev.webp' : 'vehicle.webp', base).href
    const trip = controls.querySelector('select')
    let mode = 0,
      point = 11
    const chart = q('.eng-plot')
    function draw(i) {
      mode = i
      const d = profiles[i],
        id = Number(trip.value)
      const hour = ev ? 14 + id : 9 + id
      const stamp = (n) => String(n).padStart(2, '0')
      const labels = d.series.map((_, j) => stamp(hour + Math.floor(j / 6)) + ':' + stamp((j % 6) * 10))
      const values = d.series.map((v, j) =>
        Number((v * (1 + 0.015 * id * Math.sin(j + 1))).toFixed(Number.isInteger(v) ? 0 : 1)),
      )
      mark(controls, 'view', mode)
      mark(body, 'pin', mode)
      q('[data-tripid]').textContent = 'Trip ' + (107 + id)
      q('[data-distance]').textContent = [73.4, 64.3, 81.1][id] + ' km'
      q('[data-panel]').textContent = steps[i]
      q('[data-lines]').innerHTML = lines(
        d.values.map(([k, v]) => [k, k === 'Plugged in' ? stamp(hour + 1) + ':15' : v]),
      )
      q('[data-metric]').textContent = d.metric
      changed(q('[data-lines]'))
      function inspect(j) {
        point = j
        const text = values[j] + d.unit
        q('.eng-callout strong').textContent = steps[i] + ' · ' + text
        q('.eng-time').textContent = labels[j]
        q('[data-selected]').textContent = labels[j] + '   /   ' + text
        mark(chart, 'point', j)
      }
      // The readout sets the header height. Fill it before measuring the plot.
      inspect(point)
      trace(chart, [values], labels, {
        range: d.range,
        unit: d.unit,
        selected: point,
        onPoint: (j) => {
          interact()
          inspect(j)
        },
      })
    }
    trip.onchange = () => {
      interact()
      draw(mode)
    }
    for (const el of [...controls.querySelectorAll('button'), ...body.querySelectorAll('.eng-pin')]) {
      el.onclick = () => {
        const next = Number(el.dataset.view ?? el.dataset.pin)
        interact(next)
        draw(next)
      }
    }
    return {
      steps,
      select(i) {
        point = 11
        draw(i)
      },
      reflow() {
        draw(mode)
      },
    }
  }

  function trips({ body, controls, interact }) {
    const sets = [
      ['Throughput', 'Ah', [12, 28, 7, 9, 18, 12, 16]],
      ['Charge time', 'min', [32, 65, 19, 23, 46, 34, 44]],
      ['Distance', 'km', [42, 94, 28, 35, 61, 41, 56]],
    ]
    const steps = sets.map((d) => d[0])
    controls.innerHTML = `${selectBox('Vehicle', 'vehicle', ['EV-042', 'EV-073', 'EV-108'])}${selectBox('Month', 'month', ['July', 'August', 'September'])}`
    body.style.cssText = 'grid-template-rows:86px 1fr'
    body.innerHTML = `<div data-summary></div><div class="eng" style="grid-template-columns:1.8fr 1fr">
      <div class="panel eng-card"><div class="eng-head"><h3>Trip comparison</h3><span class="eng-tag" data-unit></span></div>
      <div class="eng-tabs">${tabs(steps)}</div>
      <div class="eng-bars">${Array.from({ length: 7 }, (_, i) => `<button type="button" data-trip="${i}"><strong></strong><i></i>${tripId(i)}</button>`).join('')}</div>
      </div><div class="panel eng-card"><div class="eng-head"><h3>Trip breakdown</h3><span class="eng-tag" data-code></span></div><div data-value></div><div data-rows></div><div class="eng-summary"></div></div>
    </div>`
    const q = (s) => body.querySelector(s)
    let mode = 0,
      active = 1
    function update(i) {
      mode = i
      const [model, month] = [...controls.querySelectorAll('select')].map((el) => Number(el.value))
      const data = sets.map((row) =>
        row[2].map((v, j) =>
          Math.round(v * (1 + model * 0.17 * Math.cos(j + 2) + month * 0.2 * Math.sin(4 - j))),
        ),
      )
      const total = (i) => data[i].reduce((a, b) => a + b, 0)
      q('[data-summary]').innerHTML = metrics([
        ['Trips analyzed', 7],
        ['Total throughput', total(0) + ' Ah'],
        ['Charging time', Math.floor(total(1) / 60) + ' h ' + (total(1) % 60) + ' min'],
        ['Distance', total(2) + ' km'],
      ])
      q('[data-summary] .metrics').style.height = '100%'
      const [, unit] = sets[i]
      q('[data-unit]').textContent = unit
      q('[data-code]').textContent = tripId(active)
      q('[data-value]').innerHTML =
        `<div class="eng-val">${data[i][active]} ${unit}</div><div class="eng-note">${steps[i]} for this trip</div>`
      q('[data-rows]').innerHTML = lines([
        ...sets.map(([name, u], j) => [name, data[j][active] + ' ' + u]),
        ['Charge type', active % 3 === 1 ? 'DC fast' : 'AC'],
      ])
      q('.eng-summary').textContent =
        `Trip ${tripId(active)} accounts for ${Math.round((100 * data[i][active]) / total(i))}% of the selected vehicle’s ${['battery throughput', 'charging time', 'distance'][i]} in ${['July', 'August', 'September'][month]}.`
      body.querySelectorAll('[data-trip]').forEach((el, j) => {
        el.querySelector('strong').textContent = data[i][j]
        el.querySelector('i').style.height = (85 * data[i][j]) / Math.max(...data[i]) + '%'
        el.title = tripId(j) + ' · ' + data[i][j] + ' ' + unit
      })
      mark(body, 'trip', active)
      mark(body, 'view', i)
      changed(q('[data-value]'))
    }
    body.querySelectorAll('[data-trip]').forEach(
      (b, j) =>
        (b.onclick = () => {
          interact()
          active = j
          update(mode)
        }),
    )
    body.querySelectorAll('[data-view]').forEach(
      (b, j) =>
        (b.onclick = () => {
          interact(j)
          update(j)
        }),
    )
    controls.onchange = () => {
      interact()
      update(mode)
    }
    return {
      steps,
      select(i) {
        active = [1, 4, 5][i]
        update(i)
      },
    }
  }

  function parts({ body, controls, interact, key }) {
    const optimize = key === 'bom-optimization'
    const steps = optimize
      ? ['Shared parts', 'Supplier records', 'Consolidation']
      : ['Trace a part', 'Affected models', 'Fault reports']
    const networks = [
      [
        ['HV-040', 'A/C hose', 'Rev. D', 'Thermal management', 18, 4, 'R-290', '2,460'],
        ['HV-027', 'Compressor', 'Rev. B', 'Climate control', 7, 2, 'C-220', '1,780'],
        ['HV-034', 'Condenser', 'Rev. C', 'Heat exchange', 3, 1, 'HT-21', '1,120'],
        ['HV-052', 'Pressure sensor', 'Rev. A', 'Climate control', 0, 0, 'P-13', '780'],
      ],
      [
        ['EP-341', 'Inverter', 'Rev. D', 'Power electronics', 6, 2, 'INV-47', '3,340'],
        ['EP-148', 'Control unit', 'Rev. A', 'Motor control', 2, 1, 'M-300', '2,140'],
        ['EP-342', 'DC converter', 'Rev. B', 'Power electronics', 4, 2, 'DC-100', '1,080'],
        ['EP-041', 'Coolant pump', 'Rev. C', 'Motor cooling', 1, 0, 'P-78', '650'],
      ],
    ]
    const nodes = ['Model A', 'Model B', 'Model C', 'Model D', 'Standard', 'Extended range', 'Sport']
    const mappings = [[0, 1, 2, 3], [1, 2], [0, 3], [1]]
    const variants = [[0, 1], [0, 1, 2], [0, 2], [1]]
    const partsOf = (map, j) => map.map((set, i) => (set.includes(j) ? i : -1)).filter((i) => i >= 0)
    const labels = ['Base variant', 'Long range', 'Sport variant']
    let system = 0,
      part = 0,
      model = 0,
      variant = 0,
      focus = 'part',
      mode = 0
    const segment = `<div class="segments">${tabs(['Climate', 'Powertrain'], 'system')}</div>`
    controls.innerHTML = segment
    body.style.cssText = 'grid-template-columns:580px 320px'
    const node = (column, j, x, y, id, label) =>
      `<button type="button" class="eng-node" data-node="${column}" data-id="${j}" style="left:${x}%;top:${y}%"><span>${id}</span><strong>${label}</strong></button>`
    const row = (i) => 12.5 + 25 * i
    const alt = (i) => 20 + i * 30
    const path = (type, a, b, x, y, X, Y) =>
      `<path data-edge="${type}" data-from="${a}" data-to="${b}" d="M${x} ${y}C${(x + X) / 2} ${y},${(x + X) / 2} ${Y},${X} ${Y}" stroke-width="1.6" vector-effect="non-scaling-stroke" fill="none"/>`
    body.innerHTML = `<div class="panel eng-card">
    <div class="eng-head"><h3>Component relationships</h3><span class="eng-tag">Bill of materials</span></div>
    <div class="eng-graph">
     <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      ${mappings.map((arr, i) => arr.map((j) => path(0, i, j, 30, row(i), 35.5, row(j))).join('')).join('')}
      ${variants.map((arr, i) => arr.map((j) => path(1, i, j, 64.5, row(i), 70, alt(j))).join('')).join('')}
     </svg>
     ${networks[0].map((item, i) => node('part', i, 1, row(i), item[0], item[1])).join('')}
     ${nodes
       .slice(0, 4)
       .map((name, i) => node('model', i, 35.5, row(i), 'Vehicle', name))
       .join('')}
     ${nodes
       .slice(4)
       .map((name, i) => node('variant', i, 70, alt(i), 'Variant', name))
       .join('')}
    </div>
    <div class="eng-note">Select a part, model or variant to trace its connections.</div>
    </div>
    <div class="panel eng-card"><div class="eng-head"><h3 data-class></h3><span class="eng-tag" data-code></span></div>
    <div data-part></div><div data-specs></div>
    <div><h3 data-links></h3><div class="eng-tags"></div></div>
    <div class="eng-summary"></div></div>`
    const q = (s) => body.querySelector(s)
    function draw() {
      const data = networks[system],
        p = data[part],
        affected = mappings[part]
      const models =
        focus === 'part' ? affected : focus === 'variant' ? partsOf(variants, variant) : [model]
      const parts =
        focus === 'part' ? [part] : [...new Set(models.flatMap((m) => partsOf(mappings, m)))]
      const trims = focus === 'variant' ? [variant] : [...new Set(models.flatMap((m) => variants[m]))]
      const group = { model: models, variant: trims, part: parts }
      const indexes = { model, part, variant }
      mark(controls, 'system', system)
      body.querySelectorAll('[data-node]').forEach((b) => {
        const type = b.dataset.node,
          n = Number(b.dataset.id)
        b.setAttribute('aria-pressed', String(type === focus && n === indexes[type]))
        b.dataset.linked = String(group[type].includes(n))
        if (type === 'part') {
          b.querySelector('span').textContent = data[n][0]
          b.querySelector('strong').textContent = data[n][1]
        }
      })
      body.querySelectorAll('[data-edge]').forEach((line) => {
        const a = Number(line.dataset.from),
          b = Number(line.dataset.to)
        const lit =
          line.dataset.edge === '0'
            ? parts.includes(a) && models.includes(b)
            : models.includes(a) && trims.includes(b)
        line.setAttribute('stroke', lit ? '#f0448c' : '#d7dfe3')
      })
      const count = parts.reduce((n, i) => n + data[i][4], 0)
      const priority = parts.reduce((n, i) => n + data[i][5], 0)
      const heading = focus === 'part' ? p[1] : focus === 'model' ? nodes[model] : labels[variant]
      q('[data-class]').textContent =
        focus === 'part' ? 'Part record' : focus === 'model' ? 'Model record' : 'Variant record'
      q('[data-code]').textContent =
        focus === 'part' ? p[0] : focus === 'model' ? 'VH-0' + (model + 1) : 'VR-0' + (variant + 1)
      q('[data-part]').innerHTML =
        `<div style="font-size:24px;font-weight:560;letter-spacing:-.04em">${heading}</div><p class="eng-note" style="margin-top:4px">${focus === 'part' ? p[3] : ['Climate control', 'Electric powertrain'][system]}</p>`
      q('[data-specs]').innerHTML = lines(
        focus === 'part'
          ? [
              ['Revision', p[2]],
              ['Supplier code', p[6]],
              ['Vehicles in service', p[7]],
              [optimize ? 'Compatible models' : 'Reported faults', optimize ? affected.length : count],
            ]
          : [
              ['Linked parts', parts.length],
              ['Models', models.length],
              ['Variants', trims.length],
              ['Linked reports', count],
            ],
      )
      const type = focus === 'part' ? 'model' : 'part'
      q('[data-links]').textContent = focus === 'part' ? 'Used in' : 'Linked parts'
      q('.eng-tags').innerHTML = group[type]
        .map(
          (i) =>
            `<button type="button" data-link="${i}">${type === 'part' ? data[i][0] : nodes[i]}</button>`,
        )
        .join('')
      q('.eng-summary').innerHTML = optimize
        ? `<strong>${models.length > 1 ? 'Shared specification' : 'Model specification'}</strong><p>${models.length > 1 ? 'Compare the linked models before changing a shared component.' : 'Review the linked revisions and supplier records for reuse.'}</p>`
        : `<strong>${priority} high-priority ${priority === 1 ? 'report' : 'reports'}</strong><p>${count ? 'Review the linked parts and service records before planning an inspection.' : 'No fault reports for this selection.'}</p>`
      changed(q('[data-part]'))
    }
    function choose(type, id) {
      focus = type
      if (type === 'part') {
        part = id
        model = mappings[part][0]
      }
      if (type === 'model') {
        model = id
        part = partsOf(mappings, model)[0]
      }
      if (type === 'variant') {
        variant = id
        model = partsOf(variants, id)[0]
        part = partsOf(mappings, model)[0]
      }
      draw()
    }
    controls.querySelectorAll('[data-system]').forEach(
      (b, j) =>
        (b.onclick = () => {
          interact()
          system = j
          draw()
        }),
    )
    body.onclick = (e) => {
      const b = e.target.closest('button')
      if (!b) return
      const type = b.dataset.node || (focus === 'part' ? 'model' : 'part')
      const n = Number(b.dataset.id ?? b.dataset.link)
      mode = type === 'model' ? 1 : 0
      interact(mode)
      choose(type, n)
    }
    return {
      steps,
      select(i) {
        mode = i
        if (i === 1) choose('model', key === 'component-impact' ? 2 : 1)
        else if (i === 2) choose(optimize ? 'variant' : 'part', optimize ? 1 : 0)
        else choose('part', key === 'component-impact' ? 2 : 1)
      },
    }
  }

  function reports({ body, controls, interact }) {
    const steps = ['Voltage', 'Speed', 'Temperature']
    const units = ['V', 'km/h', '°C']
    const rows = ['Minimum', 'Average', 'Maximum']
    const raw = [
      [
        [334, 337, 331, 338, 344, 339],
        [361, 364, 357, 362, 369, 371],
        [395, 398, 386, 391, 395, 397],
      ],
      [
        [0, 0, 0, 0, 0, 0],
        [45, 61, 73, 35, 55, 42],
        [86, 97, 102, 84, 93, 91],
      ],
      [
        [17, 22, 21, 24, 26, 20],
        [29, 32, 33, 35, 37, 29],
        [38, 43, 41, 40, 43, 36],
      ],
    ]
    controls.innerHTML = `${selectBox('Report vehicle', 'car', ['EV-042', 'EV-073'])}<button type="button" class="eng-download"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10 2v11M5 8l5 5 5-5M3 14v3h14v-3"/></svg>Export CSV</button>`
    body.style.cssText = 'grid-template-columns:244px 656px'
    body.innerHTML = `<div class="panel">
      <h3>Report fields</h3>
      <div class="eng-group">Measure</div>
      <div>${steps.map((name, i) => `<label class="eng-field"><input type="radio" name="measure" value="${i}">${name}</label>`).join('')}</div>
      <div class="eng-group">Statistics</div>
      <div>${rows.map((name, i) => `<label class="eng-field"><input type="checkbox" value="${i}" checked>${name}</label>`).join('')}</div>
      <div class="eng-summary" style="margin-top:20px">6 recorded trips<p>Sample data · July</p></div>
    </div>
    <div class="eng" style="grid-template-columns:1fr;grid-template-rows:211px 283px">
     <div class="panel eng-card"><div class="eng-head"><h3 data-report></h3><div class="eng-datum"></div></div><div class="eng-plot"></div></div>
     <div class="panel"><table class="eng-table"></table></div>
    </div>`
    const checks = [...body.querySelectorAll('input[type=checkbox]')],
      radio = [...body.querySelectorAll('input[type=radio]')]
    const car = controls.querySelector('select')
    const q = (s) => body.querySelector(s)
    let column = 0,
      csv = ''
    function draw(i) {
      column = i
      radio[i].checked = true
      if (!checks.some((c) => c.checked)) checks[1].checked = true
      const active = checks.map((c, n) => (c.checked ? n : -1)).filter((n) => n >= 0)
      const vals = active.map((n) => raw[i][n].map((v, k) => v + Number(car.value) * (v ? 4 - k : 0)))
      q('[data-report]').textContent = steps[i] + ' by trip (' + units[i] + ')'
      q('.eng-datum').innerHTML = active
        .map((n, j) => `<span style="--key:${colors[j]}">${rows[n]}</span>`)
        .join('')
      const ids = raw[0][0].map((_, n) => tripId(n))
      trace(q('.eng-plot'), vals, ids)
      const table = [
        ['Trip', ...active.map((n) => rows[n] + ' (' + units[i] + ')')],
        ...ids.map((id, j) => [id, ...vals.map((set) => set[j])]),
      ]
      q('.eng-table').innerHTML = table
        .map(
          (cells, n) =>
            `<tr>${cells.map((val) => (n ? `<td>${val}</td>` : `<th scope="col">${val}</th>`)).join('')}</tr>`,
        )
        .join('')
      csv = table.map((cells) => cells.join(',')).join('\r\n')
    }
    radio.forEach(
      (el, i) =>
        (el.onchange = () => {
          interact(i)
          draw(i)
        }),
    )
    checks.forEach(
      (el) =>
        (el.onchange = () => {
          interact()
          if (!checks.some((c) => c.checked)) el.checked = true
          draw(column)
        }),
    )
    car.onchange = () => {
      interact()
      draw(column)
    }
    controls.querySelector('button').onclick = () => {
      interact()
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
      a.download = 'Ravity-sample-' + car.selectedOptions[0].textContent + '-' + steps[column] + '.csv'
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    }
    return {
      steps,
      select: draw,
      reflow() {
        draw(column)
      },
    }
  }
  const screens = {
    'battery-charging': ['Engineering', 'Battery and charging', twin],
    'digital-twin': ['Engineering', 'Digital twin', twin],
    'vehicle-systems': ['Vehicle engineering', 'Vehicle systems', twin],
    'bom-faults': ['Quality intelligence', 'Component fault analysis', parts],
    'bom-optimization': ['Engineering', 'Part standardization', parts],
    'component-impact': ['Vehicle engineering', 'Component impact', parts],
    'mission-profile': ['Engineering', 'Mission profile', trips],
    homologation: ['Compliance', 'Certification report', reports],
  }
  window.RavityWalkthroughs.register('engineering', (surface, key, context) => {
    const [section, title, build] = screens[key]
    const shell = context.dashboard({ section, title, css })
    const scene = build({ ...shell, ...context, key })
    let portrait = surface.hasAttribute('data-portrait')
    return {
      ...scene,
      resize() {
        shell.resize()
        const next = surface.hasAttribute('data-portrait')
        if (portrait !== next) {
          portrait = next
          scene.reflow?.()
        }
      },
      destroy: shell.destroy,
    }
  })
})()
