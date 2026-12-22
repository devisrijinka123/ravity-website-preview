;(() => {
  'use strict'
  const css = `
.rd-app{font-variant-numeric:tabular-nums}
.ix-top,.ix-tabs,.ix-legend{display:flex;align-items:center}
.ix-top{justify-content:space-between;gap:9px}
.ix-tabs,.ix-legend{gap:9px}
.ix-tabs{gap:4px}
.ix-tabs button,.ix-day,.ix-card,.ix-unit,.ix-trip{border-radius:6px;transition:background .18s,border-color .18s;color:#44566b}
.ix-tabs button{padding:7px 10px;font-size:13px;font-weight:520}
.ix-tabs button:hover,.ix-unit:hover,.ix-trip:hover,.ix-card:hover{background:#f3f6f9}
.ix-tabs button[aria-pressed=true],.ix-unit[aria-pressed=true],.ix-trip[aria-pressed=true],.ix-day[aria-pressed=true]{background:#ffebf3;color:#b7175a}
.ix-legend,.ix-body small{font-size:12.5px;color:#566c86}
.ix-legend i{height:3px;width:15px;display:inline-block;background:var(--col);border-radius:3px}
.ix-direct,.ix-direct *{animation:none!important}.ix-body{height:506px;display:grid;gap:12px;animation:ix-in .35s ease-out}
.ix-body svg{display:block}
.ix-body button svg{flex-shrink:0}
.ix-body b{font-weight:570}
.ix-panel{padding:16px 18px;background:white;border-radius:9px;border:1px solid #e1e5ea;min-width:0}
.ix-chart{position:relative;margin:15px 0 0 0}
.ix-chart svg{width:100%;height:100%;overflow:visible}
.ix-chart .hit{position:absolute;inset:0 0 0 37px;display:flex}
.ix-day{height:100%;flex:1;position:relative;display:flex;align-items:end;justify-content:center;padding-bottom:4px;font-size:12px;color:#566c86}
.ix-day:hover{background:#8e9cae17}
.ix-day[aria-pressed=true]{background:#ef368319}
.ix-chart text{font-size:12px;fill:#556b86}
.ix-fuel{grid-template-rows:80px 414px}
.ix-fuel-grid{display:grid;grid-template-columns:580px 320px;gap:12px}
.ix-fuel-left{display:grid;grid-template-rows:244px 158px;gap:12px}
.ix-unit,.ix-trip{width:100%;border-top:1px solid #eaeef3;padding:9px;display:flex;align-items:center;gap:10px;text-align:left;font-size:13px}
.ix-fuel .ix-unit{padding:8px 9px}.ix-unit .ix-meter{flex:1}
.ix-meter{height:6px;border-radius:5px;background:#e8ecf2;overflow:hidden}
.ix-meter span{height:100%;display:block;border-radius:5px;background:var(--col,#69819f);animation:ix-grow .42s ease-out;transform-origin:left}
.ix-unit>strong{width:50px;text-align:right}
.ix-unit .plate{width:61px;color:#13253b}
.ix-scroll{overflow:auto;scrollbar-width:thin;scrollbar-color:#b8c1cb transparent}
.ix-config{position:absolute;right:24px;top:106px;z-index:3;width:267px;padding:16px;border:1px solid #dde1e6;border-radius:9px;background:#ffffff;box-shadow:0 9px 34px #1e2d3425;animation:ix-in .18s ease}
.ix-config label{padding:8px 0;display:flex;align-items:center;gap:8px;cursor:pointer}
.ix-config input{width:16px;height:16px;accent-color:#e52977}
.ix-config .control{justify-content:center;width:100%;margin-top:8px;background:var(--ink);color:white}
.ix-insure{grid-template-rows:284px 210px}
.ix-insure-top{display:grid;grid-template-columns:302px 598px;gap:12px}
.ix-metric{display:flex;justify-content:space-between;gap:10px}
.ix-metric span{display:block;color:#576e89;font-size:12px;margin-bottom:4px}
.ix-metric b{font-size:16px}
.ix-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:12px}
.ix-card{background:white;border:1px solid #e1e5ea;padding:17px 16px;color:#122439;position:relative;overflow:hidden}
.ix-card[aria-pressed=true]{border-color:#eb5a96;box-shadow:inset 0 0 0 1px #ff459210;background:#fbfbfc}
.ix-card .ix-top{margin:13px 0}
.ix-card strong{font-size:26px;letter-spacing:-.04em}
.ix-history{grid-template-columns:416px 484px}
.ix-trip{padding:7px 9px;justify-content:space-between}
.ix-trip b{color:#1a2329;display:block;margin-bottom:4px}
.ix-trip .score{margin-left:auto;font-size:17px;font-weight:560;color:#1c716b}
.ix-event{padding:18px 0;border-top:1px solid #e5eaf1;display:grid;grid-template-columns:105px 1fr 85px;gap:10px;align-items:center}
.ix-fleet{grid-template-columns:343px 557px}
.ix-list .plate>svg{width:32px;height:38px}.ix-list{display:flex;flex-direction:column;gap:3px}
.ix-list button{padding:6px 9px}
.ix-list button .plate{display:flex;align-items:center;gap:10px;width:auto;flex:1}
.ix-list small{display:block;margin-top:3px}
.ix-status{display:inline-flex;align-items:center;gap:5px;font-size:12px}
.ix-status:before{content:"";background:var(--col);width:7px;height:7px;border-radius:50%}
.ix-map{position:relative;height:300px;background:#d7dce2;overflow:hidden;border-radius:8px 8px 0 0}
.ix-map .geo{height:100%;width:100%;display:block}
.ix-label{position:absolute;left:14px;top:14px;display:flex;align-items:center;gap:7px;color:#233033;border:1px solid #dadfe5;border-radius:6px;padding:8px 12px;background:#ffffff;box-shadow:0 3px 10px #0b172412}
.ix-zoom{position:absolute;top:13px;right:13px;border-radius:7px;background:white;box-shadow:0 2px 9px #0b172419}
.ix-zoom button{width:35px;height:34px;display:block;text-align:center;font-size:20px}
.ix-zoom button+button{border-top:1px solid #dde2e7}
.ix-zoom button:disabled{opacity:.38}
.ix-fleet-detail{padding:15px 18px;background:#1c2429;color:#ffffff;height:204px;border-radius:0 0 8px 8px}
.ix-fleet-detail .ix-tabs button{color:#c0c8d2}
.ix-fleet-detail .ix-tabs button:hover,.ix-fleet-detail .ix-tabs button[aria-pressed=true]{background:#334050;color:white}
.ix-fleet-detail .ix-metric{margin:17px 0;gap:0}
.ix-fleet-detail .ix-metric div{flex:1;border-left:1px solid #33404f;padding-left:20px}
.ix-fleet-detail .ix-metric div:first-child{padding:0;border:0}
.ix-fleet-detail .ix-metric b{font-size:25px;font-weight:500;letter-spacing:-.03em}
.ix-fleet-detail .ix-metric>div:nth-last-child(2):first-child b,.ix-fleet-detail .ix-metric>div:nth-child(2):last-child b{font-size:21px}.ix-fleet-detail .ix-metric span,.ix-fleet-detail small{color:#b3bcc8}
.ix-address{display:flex;align-items:center;gap:8px;padding-top:12px;border-top:1px solid #33404f}
.ix-address small{margin-left:auto}
.ix-location{animation:ix-ping 2.7s ease-out infinite;transform-box:fill-box;transform-origin:center}
.ix-gauge{animation:ix-draw .55s ease-out}.ix-svgline{stroke-dasharray:1;stroke-dashoffset:0;animation:ix-draw .62s ease-out}
.ix-bar{transform-origin:bottom;transform-box:fill-box;animation:ix-rise .42s ease-out}
@keyframes ix-in{from{opacity:.5;transform:translateY(3px)}}
@keyframes ix-ping{0%{opacity:.82;transform:scale(.55)}85%,100%{opacity:0;transform:scale(1.7)}}
@keyframes ix-draw{from{stroke-dashoffset:1}}
@keyframes ix-grow{from{transform:scaleX(.2)}}
@keyframes ix-rise{from{transform:scaleY(.25)}}
`
  const red = '#ef3c87',
    slate = '#6b83a0',
    dark = '#243138',
    green = '#28a098'
  const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
  const html = (n, fn) => range(n, fn).join('')
  const sum = (a) => a.reduce((s, n) => s + n, 0)
  const num = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 1 })
  const act = (name, id = 0, on, aria = '') =>
    `type="button" data-a="${name}" data-v="${id}" ${on == null ? '' : 'aria-pressed="' + !!on + '"'} ${aria ? 'aria-label="' + aria + '"' : ''}`
  const tabs = (name, labels, active, cls = 'segments') =>
    `<div class="${cls}">${labels.map((l, i) => `<button ${act(name, i, i === active)}>${l}</button>`).join('')}</div>`
  const menu = (name, items, selected, title) =>
    `<select class="control" data-a="${name}" aria-label="${title}">${items.map((x, i) => `<option value="${i}" ${selected === i ? 'selected' : ''}>${x}</option>`).join('')}</select>`
  const metrics = (pairs, cls = 'ix-metric') =>
    `<div class="${cls}">${pairs.map(([k, v]) => `<div><span>${k}</span>${cls === 'metrics' ? '<strong>' + v + '</strong>' : '<b>' + v + '</b>'}</div>`).join('')}</div>`
  const meter = (v, col = slate) =>
    `<div class="ix-meter"><span style="width:${Math.min(100, v)}%;--col:${col}"></span></div>`
  const legend = (arr) =>
    `<div class="ix-legend">${arr.map(([name, col]) => `<i style="--col:${col}"></i>${name}`).join('')}</div>`
  const svg = (w, h, content, alt = '') =>
    `<svg viewBox="0 0 ${w} ${h}" ${alt ? 'role="img" aria-label="' + alt + '"' : 'aria-hidden="true"'}>${content}</svg>`
  const icon = (name) =>
    svg(
      18,
      18,
      `<g stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55">${
        {
          tune: '<path d="M2 5h3m4 0h7M2 13h7m4 0h3"/><circle cx="7" cy="5" r="2"/><circle cx="11" cy="13" r="2"/>',
          pin: '<path d="M9 16s5.3-5.7 5.3-9A5.3 5.3 0 0 0 3.7 7c0 3.3 5.3 9 5.3 9"/><circle cx="9" cy="7" r="1.8"/>',
          next: '<path d="m7 4 5 5-5 5"/>',
        }[name]
      }</g>`,
    )
  function chart({ w, h, values, labels, selected, action, bars = false, ticks = 4, top, unit = '' }) {
    const n = labels.length,
      base = h - 28,
      x = (i) => 37 + ((w - 37) * (i + 0.5)) / n
    const y = (v) => base - (v / top) * (base - 11)
    const grid = html(ticks + 1, (i) => {
      const m = Math.round((top * i) / ticks)
      return `<line x1="37" x2="${w}" y1="${y(m)}" y2="${y(m)}" stroke="#e6ebf1"/><text x="29" y="${y(m) + 4}" text-anchor="end">${m}</text>`
    })
    const plots = values
      .map(({ data, col, dash }, j) => {
        if (bars) {
          const bw = (((w - 37) / n) * 0.63) / values.length
          return data
            .map(
              (v, i) =>
                `<rect class="ix-bar" x="${x(i) + (j - values.length / 2) * bw + 1}" y="${y(v)}" width="${bw - 2}" height="${Math.max(0, base - y(v))}" rx="2.5" fill="${col}" opacity="${selected === i ? 1 : 0.8}"/>`,
            )
            .join('')
        }
        const coords = data.map((v, i) => x(i) + ',' + y(v)).join(' ')
        return `${j === 0 ? '<defs><linearGradient id="' + action + '-area" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="' + col + '" stop-opacity=".14"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs><polygon points="' + x(0) + ',' + base + ' ' + coords + ' ' + x(n - 1) + ',' + base + '" fill="url(#' + action + '-area)"/>' : ''}<polyline points="${coords}" stroke="${col}" stroke-width="${dash ? 1.8 : 2.6}" fill="none" stroke-linejoin="round" ${dash ? 'stroke-dasharray="5 5"' : 'pathLength="1" class="ix-svgline"'}/>${dash ? '' : data.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="${selected === i ? 5.8 : 3.3}" fill="${selected === i ? col : '#ffffff'}" stroke="${selected === i ? 'white' : col}" stroke-width="2"/>`).join('')}`
      })
      .join('')
    return `<div class="ix-chart" style="height:${h}px">${svg(w, h, grid + plots)}<div class="hit">${labels
      .map((text, i) => {
        let title =
          text +
          (labels.length === 14 ? ' Jun' : '') +
          ' · ' +
          values.map((v) => v.name + ' ' + num(v.data[i]) + unit).join(', ')
        return `<button ${act(action, i, i === selected, title)} title="${title}" class="ix-day">${text}</button>`
      })
      .join('')}</div></div>`
  }
  function fleet() {
    let sel = 0,
      filter = 0,
      view = 0,
      zoom = 0
    const list = [
      ['07', 'En route', 'HSR Layout', 38, 68, 118, 'Oil service', '1,420 km left'],
      ['12', 'Service due', 'Koramangala', 0, 31, 82, 'Oil service', 'Due today'],
      ['16', 'En route', 'Indiranagar', 42, 54, 165, 'Tire inspection', '800 km left'],
      ['21', 'Parked', 'Bellandur', 0, 72, 56, 'Battery check', '1,750 km left'],
      ['29', 'En route', 'Jayanagar', 52, 42, 94, 'Oil service', '940 km left'],
      ['34', 'Parked', 'Domlur', 0, 91, 102, 'Brake inspection', '2,300 km left'],
      ['41', 'En route', 'Marathahalli', 34, 39, 126, 'Tire inspection', '590 km left'],
      ['58', 'Parked', 'Whitefield', 0, 77, 62, 'Oil service', '1,020 km left'],
    ]
    const status = ['All', 'En route', 'Parked', 'Service due']
    function drawmap(v) {
      const shift = (sel * 37) % 90
      let roads =
        html(19, (j) => `<path d="M${-110 + j * 51} -90l35 135-12 98 40 249"/>`) +
        html(14, (j) => `<path d="M-110 ${-110 + j * 47}L130 ${-146 + j * 47}l180 14 204 -45 186 28"/>`)
      let city = html(14, (i) =>
        html(
          10,
          (j) =>
            `<rect x="${i * 54 - 86}" y="${j * 37 - 55}" width="${25 + ((i * j) % 22)}" height="${13 + ((i + j * 3) % 17)}" rx="2" fill="${(i + j * 2) % 11 === 0 ? '#bcc4ce' : '#d5dae1'}"/>`,
        ),
      )
      const mx = 303 + shift * 0.42,
        my = 154 + 13 * Math.sin(sel)
      const route = `M-22 332L105 253 171 237 218 178 ${mx} ${my} 402 118 475 58 643 14`
      const r = zoom === 1 ? 1.45 : zoom === 2 ? 2.1 : 1
      return svg(
        555,
        300,
        `<rect width="555" height="300" fill="#e3e9f0"/><g transform="translate(${277 - r * mx} ${150 - r * my}) scale(${r})"><g transform="rotate(${-10 + shift * 0.24} 280 145)">${city}<g fill="none" stroke="#ffffff" stroke-width="4">${roads}</g><path d="M-86 219Q74 226 127 78T280 -110" stroke="#adc8cc" fill="none" stroke-width="33"/><path d="M5 173L118 76 168 69 207 139 268 273 411 335M-50 125L175 110 320 73 473 85 655 0M401 -90L354 101 402 191 414 405M-5 310L73 213 242 151 358 205 630 161" stroke="white" stroke-width="13" fill="none"/></g><path d="${route}" stroke="#fdfdfe" stroke-width="15" fill="none" stroke-linejoin="round"/><path d="${route}" stroke="#e73a82" stroke-width="4.6" stroke-linejoin="round" fill="none" class="ix-svgline" pathLength="1"/><circle cx="171" cy="237" r="5" fill="#172d48" stroke="#ffffff" stroke-width="2"/></g><g fill="#566c86" font-size="12" font-weight="540"><text x="78" y="123">${list[(sel + 1) % 8][2]}</text><text x="384" y="238">${list[(sel + 3) % 8][2]}</text></g><circle cx="277" cy="150" r="28" fill="#f64991" opacity=".21" class="ix-location"/><circle cx="277" cy="150" r="18" fill="#ea3a83" stroke="white" stroke-width="3"/><path d="m285 142-7 17-3-7-7-3Z" fill="#ffffff"/><rect x="216" y="91" width="122" height="31" rx="6" fill="#242d32"/><text x="277" y="111.5" fill="white" font-weight="550" font-size="13.4" text-anchor="middle">Vehicle ${v[0]}</text>`,
        'Route near ' + v[2],
      ).replace('<svg ', '<svg class="geo" ')
    }
    return {
      steps: ['Live location', 'Vehicle status', 'Maintenance'],
      select(i) {
        filter = 0
        sel = [0, 2, 1][i]
        view = +(i === 2)
        zoom = +(i === 1)
      },
      action(a, i) {
        if (a === 'filter') {
          filter = i
          sel = list.findIndex((v) => !filter || v[1] === status[filter])
          zoom = 0
          view = +(filter === 3)
        }
        if (a === 'vehicle') {
          sel = i
          zoom = 0
          view = +(list[i][1] === status[3])
        }
        if (a === 'detail') view = i
        if (a === 'zoom') zoom = Math.max(0, Math.min(2, zoom + i))
        return view ? 2 : sel === 0 ? 0 : 1
      },
      render() {
        const v = list[sel],
          matches = list.map((v, i) => ({ v, i })).filter(({ v }) => !filter || v[1] === status[filter])
        const rows = matches
          .map(
            ({ v, i }) =>
              `<button class="ix-unit" ${act('vehicle', i, i === sel)}><span class="plate">${svg(32, 38, '<g transform="rotate(26 16 19)"><rect x="7" y="3" width="18" height="32" rx="5" stroke="#3b4a5d" stroke-width="1.5" fill="#c1c9d2"/><rect x="9" y="8" width="14" height="21" rx="4" fill="#304043"/><rect x="10.5" y="14" width="11" height="10" rx="2" fill="#d5dae1"/><path d="M9 32h4m6 0h4" stroke="#ec3c85" stroke-width="2"/></g>')}<span><b>Vehicle ${v[0]}</b><small>${v[2]}</small></span></span><span class="ix-status" style="--col:${v[3] ? green : v[1] === 'Parked' ? slate : red}">${v[1]}</span><span style="width:17px">${icon('next')}</span></button>`,
          )
          .join('')
        return [
          tabs('filter', status, filter),
          `<div class="ix-body ix-fleet"><section class="ix-panel"><div class="ix-top"><h3>My fleet</h3><small>${matches.length} ${matches.length === 1 ? 'vehicle' : 'vehicles'}</small></div><div class="ix-scroll ix-list" style="height:437px;margin-top:12px">${rows}</div></section><section class="panel" style="padding:0;overflow:hidden"><div class="ix-map">${drawmap(v)}<span class="ix-label">${v[2]} · Bengaluru</span><div class="ix-zoom"><button ${act('zoom', 1, null, 'Zoom in')} ${zoom === 2 ? 'disabled' : ''}>+</button><button ${act('zoom', -1, null, 'Zoom out')} ${!zoom ? 'disabled' : ''}>−</button></div></div><div class="ix-fleet-detail"><div class="ix-top"><h3 style="font-size:20px">Vehicle ${v[0]}</h3>${tabs('detail', ['Overview', 'Maintenance'], view, 'ix-tabs')}</div>${
            view
              ? metrics([
                  ['Next check', v[6]],
                  ['Service interval', v[7]],
                ])
              : metrics([
                  ['Speed', v[3] + ' km/h'],
                  ['Fuel level', v[4] + '%'],
                  ['Today', v[5] + ' km'],
                ])
          }<div class="ix-address"><span style="width:16px;color:#ff69a7">${icon('pin')}</span>${v[2]}, Bengaluru<small>${v[1]}</small></div></div></section></div>`,
        ]
      },
    }
  }
  function fuel() {
    // Daily sample values are shared by the fleet totals, day selection and individual vehicle plots.
    const units = ['07', '12', '16', '21', '29', '34', '41', '58']
    const names = ['Consumption', 'Refueling', 'Fuel drained']
    const colors = [red, slate, '#c99452']
    const days = range(14, (d) => d + 1)
    const data = units.map((_, u) =>
      days.map((d, i) => [
        Math.round(
          [12, 18, 23, 17, 12, 9, 10, 15, 19, 14, 21, 17, 12, 16][i] * (1.3 - 0.076 * u) +
            ((u * 3 + d) % 7),
        ),
        (u * 3 + d * 7) % 10 < [6, 4, 6, 5, 5, 4, 5, 4, 7, 4, 7, 6, 3, 6][i]
          ? 25 + ((i + 3 * u) % 15)
          : 0,
        (d * 5 + u * 7) % 13 < 2 ? 1 + ((d + u) % 5) : 0,
      ]),
    )
    let focus = 0,
      unit = -1,
      day = 13,
      period = 0,
      bars = false,
      compare = true,
      config = false
    return {
      steps: names,
      select(i) {
        focus = i
        unit = -1
        day = [13, 10, 9][i]
        bars = i === 1
        config = false
      },
      action(a, i, checked) {
        if (a !== 'config' && a !== 'bars' && a !== 'compare') config = false
        if (a === 'config') config = !config
        if (a === 'bars') bars = !!i
        if (a === 'compare') compare = checked
        if (a === 'period') {
          period = i
          day = 13
        }
        if (a === 'focus') focus = i
        if (a === 'unit') unit = unit === i ? -1 : i
        if (a === 'day' || a === 'loss') day = i + (period ? 0 : 7)
        if (a === 'loss') focus = 2
        return focus
      },
      render() {
        const start = period ? 0 : 7,
          dates = days.slice(start),
          labels = dates.map((d) => (period ? String(d) : d + ' Jun'))
        const series = names.map((name, k) => ({
          name,
          col: colors[k],
          data: dates.map((d) =>
            sum(data.map((row, u) => (unit < 0 || u === unit ? row[d - 1][k] : 0))),
          ),
        }))
        const subset = series.slice(0, 2)
        if (focus === 1) subset.reverse()
        if (!compare) subset.length = 1
        const detail = series[focus],
          total = (k) => num(sum(series[k].data)) + ' L'
        const scores = data.map((r, i) => ({ i, v: r[day][focus] })).sort((a, b) => b.v - a.v)
        const rank = scores
          .map(
            ({ i, v }) =>
              `<button class="ix-unit" ${act('unit', i, unit === i)}><span class="plate">VH ${units[i]}</span>${meter((v / (scores[0].v || 1)) * 100, i === unit || (unit === -1 && v === scores[0].v) ? red : slate)}<strong>${v} L</strong></button>`,
          )
          .join('')
        const graph = (v, height, loss = false) =>
          chart({
            values: v,
            w: 542,
            h: height,
            labels,
            selected: day - start,
            action: loss ? 'loss' : 'day',
            bars: loss || bars,
            ticks: loss ? 2 : 4,
            unit: ' L',
            top: loss
              ? Math.max(2, Math.ceil(Math.max(...v[0].data) / 2) * 2)
              : Math.ceil(Math.max(1, ...v.flatMap((s) => s.data)) / (unit < 0 ? 40 : 8)) *
                (unit < 0 ? 40 : 8),
          })
        const custom = `<button class="control" ${act('config')} aria-expanded="${config}"><span style="width:18px;display:flex">${icon('tune')}</span>Customize</button>${config ? `<div class="ix-config"><div class="ix-top"><h3>Chart style</h3>${tabs('bars', ['Lines', 'Bars'], +bars)}</div><label><input type="checkbox" data-a="compare" ${compare ? 'checked' : ''}>Compare use and refueling</label><button class="control" ${act('config')}>Done</button></div>` : ''}`
        const tools =
          menu('period', ['7 days · Jun 8–14', '14 days · Jun 1–14'], period, 'Date range') + custom
        return [
          tools,
          `<div class="ix-body ix-fuel">${metrics(
            [
              [unit < 0 ? 'Vehicles' : 'Vehicle', unit < 0 ? '8' : 'VH ' + units[unit]],
              [names[0], total(0)],
              [names[1], total(1)],
              [names[2], total(2)],
            ],
            'metrics',
          )}
 <div class="ix-fuel-grid"><div class="ix-fuel-left">
 <section class="ix-panel"><div class="ix-top"><h3>Daily fuel use (L)</h3>${legend(subset.map((s) => [s.name, s.col]))}</div>${graph(subset, 174)}</section>
 <section class="ix-panel"><div class="ix-top"><h3>Fuel drained (L)</h3><small>${days[day]} Jun · ${series[2].data[day - start]} L</small></div>${graph([series[2]], 88, true)}</section></div>
 <section class="ix-panel"><div class="ix-top"><h3>By vehicle</h3>${menu('focus', names, focus, 'Rank vehicles by')}</div>
 <div class="ix-top" style="margin:9px 0 8px"><small>${days[day]} June</small>${unit < 0 ? '<small>8 vehicles</small>' : '<button style="color:#c91962" ' + act('unit', -1) + '>Clear filter ×</button>'}</div>${rank}
 <div class="ix-top" style="padding:10px 8px 0;border-top:1px solid #e1e5e9"><b>${unit < 0 ? 'Fleet' : 'VH ' + units[unit]}</b><b>${detail.data[day - start]} L</b></div></section>
 </div></div>`,
        ]
      },
    }
  }
  function insurance(tripsFirst) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    const drivers = ['Driver 0248', 'Driver 5372', 'Driver 8162']
    const factors = ['Overall', 'Acceleration', 'Braking', 'Speed control', 'Cornering']
    const labels = ['Risk score', 'Driving trends', 'Trip history']
    const order = tripsFirst ? [2, 0, 1] : [0, 1, 2]
    let driver = 0,
      month = 5,
      factor = 0,
      trip = 0,
      history = tripsFirst
    // A row per risk factor, with one observation for each month from January through June.
    const raw = [
      [76, 64, 70, 58, 63, 53],
      [80, 73, 61, 60, 66, 51],
      [65, 70, 59, 66, 57, 49],
      [88, 82, 73, 81, 79, 75],
    ]
    const places = [
      'Indiranagar',
      'Koramangala',
      'HSR Layout',
      'Bellandur',
      'Jayanagar',
      'Domlur',
      'Whitefield',
      'Marathahalli',
    ]
    const color = (v) => (v < 60 ? red : v < 75 ? '#c08134' : green)
    function gauge(value) {
      const off = 1 - value / 100,
        diam = 'M21 130A110 110 0 0 1 241 130'
      return svg(
        262,
        152,
        `<path d="${diam}" fill="none" stroke="#eaeff0" stroke-width="14" stroke-linecap="round"/><path d="${diam}" fill="none" stroke="${color(value)}" stroke-width="14" stroke-linecap="round" pathLength="1" stroke-dasharray="1" class="ix-gauge" stroke-dashoffset="${off}"/>
 ${html(21, (i) => `<line x1="131" y1="38" x2="131" y2="${i % 5 ? 42 : 46}" transform="rotate(${(i - 10) * 9} 131 130)" stroke="#a8b3c0" stroke-width="1.5"/>`)}
 <text x="131" y="111" text-anchor="middle" font-size="56" fill="${dark}" font-weight="540" letter-spacing="-2">${value}</text><text x="131" y="137" text-anchor="middle" font-size="13" fill="#546983">out of 100</text>`,
        'Score ' + value + ' out of 100',
      )
    }
    return {
      steps: order.map((x) => labels[x]),
      select(i) {
        const step = order[i]
        history = step === 2
        month = step === 1 ? 4 : 5
        factor = step === 1 ? 3 : 0
        trip = 0
      },
      action(a, i) {
        if (a === 'driver') {
          driver = i
          trip = 0
        }
        if (a === 'month') {
          month = i
          trip = 0
        }
        if (a === 'mode') history = !!i
        if (a === 'factor') factor = factor === i ? 0 : i
        if (a === 'trip') trip = i
        return order.indexOf(history ? 2 : factor || a === 'month' ? 1 : 0)
      },
      render() {
        const scores = raw.map((r, j) =>
          r.map((v, i) =>
            driver
              ? Math.min(97, v + (driver === 1 ? 12 : 6) + (((i + j * 3 + driver) % 7) - 3) * 3)
              : v,
          ),
        )
        scores.unshift(range(6, (i) => Math.round(sum(scores.map((r) => r[i])) / 4)))
        const tools =
          tabs('mode', ['Risk score', 'Trip history'], +history) +
          menu('driver', drivers, driver, 'Driver') +
          menu('month', months, month, 'Month')
        const active = scores[factor],
          score = active[month],
          change = month ? score - active[month - 1] : null
        if (history) {
          const routes = range(8, (i) => {
            const j = (driver * 3 + i + month) % 8,
              km = (7 + (((i + 2) * (driver + 2) + month * 3) % 19) + i * 0.1).toFixed(1),
              duration = Math.round(+km * 2.8)
            const minute = 1020 - (i % 2) * 520 + ((i * 19 + month * 5 + driver * 2) % 60)
            const time = (x) =>
              String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0')
            const value = Math.max(
              0,
              Math.min(99, scores[0][month] + [0, 13, 21, -6, -11, 9, 4, -4][i]),
            )
            const risk = range(4, (j) => ({
              j,
              score: Math.max(
                1,
                Math.min(98, scores[j + 1][month] + value - scores[0][month] + ((i * j) % 9) - 4),
              ),
            }))
            return {
              km,
              duration,
              value,
              name: places[j] + ' → ' + places[(j + 2 + (i % 4)) % 8],
              date: 27 - Math.floor(i / 2) + ' ' + months[month],
              time: time(minute),
              end: time(minute + duration),
              risk,
            }
          })
          const chosen = routes[trip]
          const list = routes
            .map(
              (t, i) =>
                `<button class="ix-trip" ${act('trip', i, i === trip)}><span><b>${t.name}</b><small>${t.date} · ${t.time} · ${t.km} km</small></span><span class="score" style="color:${color(t.value)}">${t.value}</span><span style="width:16px">${icon('next')}</span></button>`,
            )
            .join('')
          const risks = chosen.risk
            .map(
              ({ j, score }) =>
                `<div class="ix-event"><span>${factors[j + 1]}</span>${meter(score, color(score))}<b style="text-align:right">${score} / 100</b></div>`,
            )
            .join('')
          return [
            tools,
            `<div class="ix-body ix-history"><section class="ix-panel"><div class="ix-top"><h3>Recent trips</h3><small>Trip score</small></div><div class="ix-scroll" style="height:438px;margin-top:12px">${list}</div></section>
 <section class="ix-panel"><div class="ix-top"><small>${chosen.date} · ${chosen.time} – ${chosen.end}</small><button style="color:#c41860" ${act('mode', 0)}>Monthly score →</button></div><h3 style="font-size:21px;margin:14px 0 20px">${chosen.name}</h3>
 ${metrics(
   [
     ['Distance', chosen.km + ' km'],
     ['Duration', chosen.duration + ' min'],
     ['Trip score', chosen.value + ' / 100'],
   ],
   'metrics',
 )}
 <h3 style="margin:24px 0 10px">Risk factors</h3>${risks}<small>Higher scores indicate lower risk.</small></section></div>`,
          ]
        }
        const cards = raw
          .map((_, i) => {
            const data = scores[i + 1],
              v = data[month],
              c = color(v)
            const spark = svg(
              83,
              30,
              `<polyline points="${data.map((v, k) => [k * 15 + 3, 31 - (v - 30) * 0.43].join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"/><circle cx="${month * 15 + 3}" cy="${31 - (v - 30) * 0.43}" r="3.2" fill="${c}"/>`,
            )
            return `<button class="ix-card" ${act('factor', i + 1, factor === i + 1)}><b>${factors[i + 1]}</b><span class="ix-top"><strong>${v}</strong><span style="width:83px">${spark}</span></span>${meter(v, c)}</button>`
          })
          .join('')
        const trend = chart({
          w: 560,
          h: 197,
          values: [
            { name: 'Driver', data: active, col: red },
            {
              name: 'Fleet average',
              data: [68, 72, 73, 69, 71, 72].map((x) => x + [0, 4, -7, -3, 6][factor]),
              col: slate,
              dash: true,
            },
          ],
          labels: months,
          selected: month,
          action: 'month',
          top: 100,
          ticks: 4,
        })
        return [
          tools,
          `<div class="ix-body ix-insure"><div class="ix-insure-top"><section class="ix-panel"><div class="ix-top"><h3>${factor ? factors[factor] : 'Driver risk score'}</h3><small>${months[month]}</small></div><div style="width:248px;margin:19px auto 15px">${gauge(score)}</div><div style="text-align:center"><b style="color:${change < 0 ? '#ce1964' : green}">${change === null ? 'First month' : (change > 0 ? '+' : '') + change + ' pts since ' + months[month - 1]}</b><p style="margin-top:9px"><small>Higher scores indicate lower risk.</small></p></div></section>
 <section class="ix-panel"><div class="ix-top"><h3>Monthly driving trends</h3>${legend([
   ['Driver', red],
   ['Fleet average', slate],
 ])}</div>${trend}</section>
 </div><section class="ix-panel"><div class="ix-top"><h3>Risk factors</h3><div class="ix-tabs"><button ${act('factor', 0, !factor)}>Overall score</button><button ${act('mode', 1)}>View trips →</button></div></div><div class="ix-grid">${cards}</div></section></div>`,
        ]
      },
    }
  }
  window.RavityWalkthroughs.register('insights', (surface, key, { dashboard, interact }) => {
    const isFleet = key === 'fleet-app',
      isFuel = key === 'fuel-insights'
    const app = isFleet ? fleet() : isFuel ? fuel() : insurance(key === 'insurance-trips')
    const { root, body, controls, resize, destroy } = dashboard({
      section: isFleet ? 'Fleet management' : isFuel ? 'Business insights' : 'Usage-based insurance',
      title: isFleet ? 'Vehicle overview' : isFuel ? 'Fleet fuel insights' : 'Driver insights',
      css,
    })
    const controller = new AbortController()
    function paint(keep = false, instant = false) {
      const previous = root.activeElement,
        scroll = keep ? body.querySelector('.ix-scroll')?.scrollTop : 0
      const focus = previous?.dataset.a
      const [top, content] = app.render()
      controls.innerHTML = top
      body.innerHTML = content
      if (instant) body.firstElementChild.classList.add('ix-direct')
      const scroller = body.querySelector('.ix-scroll')
      if (scroller && scroll) scroller.scrollTop = scroll
      if (focus) {
        const v = previous.dataset.v
        const target = root.querySelector(
          previous.localName + '[data-a="' + focus + '"]' + (v == null ? '' : '[data-v="' + v + '"]'),
        )
        target?.focus({ preventScroll: true })
      }
    }
    function run(event) {
      const target = event.target.closest(
        event.type === 'click' ? 'button[data-a]' : 'select[data-a],input[data-a]',
      )
      if (!target || target.disabled) return
      const a = target.dataset.a
      interact(app.action(a, Number(target.dataset.v ?? target.value), target.checked))
      paint(
        !['filter', 'driver', 'month'].includes(a),
        ['config', 'day', 'loss', 'zoom', 'unit', 'trip', 'month', 'focus'].includes(a),
      )
    }
    for (const type of ['click', 'change'])
      root.addEventListener(type, run, { signal: controller.signal })
    root.addEventListener(
      'keydown',
      (e) => {
        if (e.key !== 'Escape' || !controls.querySelector('.ix-config')) return
        e.preventDefault()
        e.stopPropagation()
        controls.querySelector('button[data-a="config"]').click()
        controls.querySelector('button[data-a="config"]').focus({ preventScroll: true })
      },
      { signal: controller.signal },
    )
    root.addEventListener('scroll', () => interact(), {
      capture: true,
      signal: controller.signal,
    })
    return {
      steps: app.steps,
      select(i) {
        app.select(i)
        paint()
      },
      resize,
      destroy() {
        controller.abort()
        destroy()
      },
    }
  })
})()
