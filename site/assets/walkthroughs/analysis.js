;(() => {
  'use strict'
  const css = `.a-select{background:#ffffff;border:1px solid #d6dbe2;border-radius:7px;height:36px;padding:0 12px;font-size:13px;font-weight:500;cursor:pointer}
.a-select:hover{border-color:#919eaf}
.a-row,.a-listfoot{display:flex;align-items:center;justify-content:space-between;gap:10px}
.a-note,.a-info,.a-listfoot,.a-legend,.a-count span,.a-smallcard span,.a-data{font-size:12.5px;color:#50647c}
.a-info,.a-legend{display:flex;align-items:center;gap:8px}
.a-mono,.a-labels,.a-column small{font:400 12px/1.2 Plex,monospace;color:#596f8a;letter-spacing:.02em}
.a-legend i{width:12px;height:3px;background:var(--accent);border-radius:1px}
.a-legend i+i{background:#7f8fa3;margin-left:7px}
.a-full,.a-totals{grid-column:1 / -1}
.a-graph,.a-list{display:flex;flex-direction:column}
.a-labels{text-transform:uppercase;font-size:11px;padding:0 16px;height:34px}
.a-item{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid #eaeef3;width:100%;padding:0 16px;font-size:13px;transition:background .14s}
.a-item:hover,.a-power:hover,.a-count:hover{background:#f3f6f9}
.a-item[aria-pressed=true],.a-power[aria-pressed=true],.a-tag,.a-axis[aria-pressed=true]{background:#ffecf4;color:#c71961}
.a-item[aria-pressed=true]{box-shadow:inset 3px 0 #ed3b85}
.a-item[aria-pressed=true] .a-mono{color:inherit}
.a-track{height:5px;background:#e4e9f0;display:block;border-radius:8px}
.a-track i,.a-twin i{display:block;height:100%;border-radius:inherit}
.a-list.panel,.a-totals.panel{padding:0;overflow:hidden}
.a-list>.a-row:first-child{padding:15px 16px 8px}
.a-listfoot{margin-top:auto;padding:0 16px;height:40px;border-top:1px solid var(--line)}
.a-vehicle{height:55px}
.a-vehicle span:first-child{width:93px;font-size:14px;font-weight:535}
.a-vehicle small{display:block;color:#5a708c;font-weight:430;font-size:11.5px}
.a-vehicle b,.a-score b,.a-comparison b{font-size:13px;font-weight:560;text-align:right}
.a-vehicle b{width:54px}
.a-vehicle .a-track{flex:1}
.a-summary{margin-top:8px}
.a-summary strong,.a-data strong{font-size:36px;font-weight:540;letter-spacing:-.05em;line-height:1.2}
.a-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.a-smallcard{transition:border .12s}
.a-smallcard:hover{border-color:var(--accent)}
.a-value{font-size:24px;font-weight:525;letter-spacing:-.034em;margin:3px 0 12px}
.a-value small,.a-data small,.a-power small{font-size:12.5px;font-weight:450;letter-spacing:normal;color:#576e89}
.a-spark{display:block;width:100%;height:42px;overflow:visible}
.a-chart,.a-bars{position:relative;flex:1;margin:24px 7px 24px 53px;min-height:0}
.a-chart{cursor:crosshair;touch-action:pan-y}
.a-chart svg,.a-map svg{width:100%;height:100%;overflow:visible;position:absolute;inset:0;pointer-events:none}
.a-grid{position:absolute;left:0;right:0;border-top:1px dashed #e0e6ed;pointer-events:none}
.a-grid span,.a-xtick{position:absolute;color:#556b86;font-size:11px;white-space:nowrap}
.a-grid span{right:calc(100% + 9px);transform:translateY(-55%)}
.a-xtick{top:calc(100% + 8px)}
.a-guide{position:absolute;height:100%;border-left:1px dashed #637c9a;pointer-events:none}
.a-guide i,.a-location{position:absolute;display:block;width:10px;height:10px;border-radius:50%;background:#f23785;border:2px solid white;transform:translate(-50%,-50%);box-shadow:0 0 0 4px #f2378528}
.a-tip,.a-position,.a-bubble{position:absolute;background:#101f31;color:white;border-radius:5px;font-size:12px;font-weight:510;line-height:1.4;padding:5px 9px;pointer-events:none;white-space:nowrap}
.a-totals,.a-powers{display:flex}
.a-count,.a-power{flex:1;position:relative;padding:10px 16px}
.a-count+.a-count,.a-power+.a-power{border-left:1px solid var(--line)}
.a-count[aria-pressed=true]{box-shadow:inset 0 -3px var(--accent)}
.a-count strong{display:block;margin-top:4px;font-size:25px;font-weight:540;letter-spacing:-.035em}
.a-count svg{width:68px;height:22px;position:absolute;right:18px;bottom:18px}
.a-bars{display:flex;margin:33px 2px 25px 32px}
.a-column{display:flex;align-items:flex-end;justify-content:center;position:relative;flex:1;gap:3px;border-radius:4px}
.a-column:hover,.a-pair[aria-pressed=true]{background:#29383e0a}
.a-bar{display:block;width:51%;background:#5a718e;position:relative;border-radius:2px 2px 0 0}
.a-bar b,.a-column small{position:absolute;left:50%;transform:translateX(-50%)}
.a-column small{bottom:-21px}
.a-bar b{top:-21px;font-weight:540;font-size:12px}
.a-column[aria-pressed=true] .a-bar:first-child,.a-pair .a-bar:first-child,.a-cluster,.a-twin i:first-child{background:var(--accent)}
.a-column[aria-pressed=true] small,.a-column[aria-pressed=true] .a-bar b{color:#c71961}
.a-tag{border-radius:5px;padding:3px 8px;font-size:12px}
.a-mapwrap{padding:16px 9px 9px}
.a-mapwrap>.a-row{padding:0 7px}
.a-map{flex:1;position:relative;overflow:hidden;border-radius:6px;background:#ecf0f5;margin-top:12px}
.a-map>span{position:absolute;text-transform:uppercase;letter-spacing:.075em;font-size:9px;font-weight:560;color:#627b9a;transform:translate(-50%,-50%)}
.a-cluster,.a-route button{position:absolute;transform:translate(-50%,-50%);aspect-ratio:1;border-radius:50%;color:white;display:grid;place-items:center;font-size:12px;font-weight:610}
.a-cluster{box-shadow:0 0 0 5px #f2378526;border:1.5px solid white}
.a-cluster[aria-pressed=true],.a-cluster:hover{background:#13253b}
.a-route button{width:26px;background:transparent}
.a-route button:hover{background:#ed3b8529}
.a-location{width:16px;height:16px;pointer-events:none}
.a-position{bottom:23px;left:50%;transform:translateX(-50%)}
.a-segs{margin:14px 0 18px}
.a-segs button{flex:1}
.a-data{display:flex;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:10px}
.a-data strong,.a-data b{display:block;color:var(--ink)}
.a-data b{font-weight:540;font-size:16px;margin-top:6px}
.a-score,.a-comparison{display:grid;grid-template-columns:105px auto 26px;align-items:center;gap:12px;flex:1;font-size:13px}
.a-signal{flex:1}
.a-signal .a-mono{font-size:13px}
.a-pair .a-bar{width:27%;background:#2c3745}
.a-bubble{padding:4px 6px;margin-bottom:4px;display:none;z-index:2}
.a-pair:is(:hover,[aria-pressed=true]) .a-bubble{display:block}
.a-double:has(.a-pair:hover) .a-pair:not(:hover) .a-bubble{display:none}
.a-powers{flex:1;margin:10px -8px -6px}
.a-power{border-radius:5px;font-size:13px;font-weight:520}
.a-power b{font-size:17px;font-weight:540}
.a-twin{margin:12px 0}
.a-twin i{height:7px;background:var(--ink);border-radius:1px;margin:5px 0}
.a-leader{display:grid;grid-template-columns:49px 108px 57px 1fr 57px;align-items:center;gap:9px}
.a-item.a-leader{height:48px}
.a-leader b{font-weight:520}
.a-leader strong,.a-leader span:last-child{text-align:right}
.a-leader svg{height:18px}
.a-radar{height:306px;position:relative;margin-top:7px}
.a-radar svg{position:absolute;inset:6px 0;width:100%;height:292px}
.a-axis{position:absolute;font-size:12.5px;border-radius:5px;padding:5px 6px}
.a-axis:hover{background:#f3f5f8}
.a-axis0{top:0;left:50%;transform:translateX(-50%)}
.a-axis1{right:0;top:103px}
.a-axis2{right:86px;top:258px}
.a-axis3{left:51px;top:258px}
.a-axis4{left:32px;top:103px}
.a-details{margin-top:auto;border-top:1px solid var(--line);padding-top:14px}
.a-details h3{font-size:15px}
.a-comparison{margin-top:13px}
.a-comparison:last-child .a-track i{background:#7f8fa3!important}
.a-column small{white-space:nowrap;font-size:11.5px}
.a-position{margin-left:var(--offset,0)}
.a-double .a-column:first-of-type .a-bubble{left:0}
.a-double .a-column:last-of-type .a-bubble{right:0}
.a-graph .a-radar{margin-top:22px}
.a-pair .a-bar:nth-child(2){background:#313d4c}
.a-bars:has(.a-pair) .a-grid span{font-size:12px}
.a-pair:hover .a-bubble,.a-pair:focus-visible .a-bubble{display:block}
.a-graph:has(.a-double) .a-legend i+i{background:#313d4c}
.a-chart:focus-visible{outline:2px solid #be185d;outline-offset:4px}
.a-chart svg{animation:a-sweep .38s ease-out both}
.a-column .a-bar,.a-track i,.a-twin i{transform-origin:bottom center;animation:a-up .28s ease-out both}
.a-track i,.a-twin i{transform-origin:left center;animation-name:a-wide}
.a-radar svg polygon:last-of-type{transform-origin:50% 50%;animation:a-burst .26s ease-out both}
@keyframes a-sweep{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(-4px)}}
@keyframes a-up{from{transform:scaleY(.85);opacity:.67}to{transform:scaleY(1);opacity:1}}
@keyframes a-wide{from{transform:scaleX(.8);opacity:.7}to{transform:scaleX(1);opacity:1}}
@keyframes a-burst{from{transform:scale(.85)}to{transform:scale(1)}}
`
  const ink = '#162a44',
    accent = '#ed3b85',
    slate = '#8191a4'
  const sum = (a) => a.reduce((m, v) => m + v, 0)
  const pad = (n) => String(n).padStart(2, '0')
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
  const lerp = (a, b, t) => a + (b - a) * t
  const seed = (n) => () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    return n / 4294967296
  }
  const num = (n, d = 0) =>
    n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
  const range = (n) => Array.from({ length: n }, (_, i) => i)
  const month = range(30).map((i) => 'Apr ' + pad(i + 1))
  function distribute(values, n) {
    const total = sum(values)
    let old = 0,
      run = 0
    return values.map((v) => {
      run += (v * n) / total
      const x = Math.round(run) - old
      old += x
      return x
    })
  }
  function series(seedVal, n, min, max, trend = 0) {
    let r = seed(seedVal),
      lo = Infinity,
      hi = -Infinity
    let a = Array.from({ length: n }, (_, i) => {
      const v =
        0.4 * Math.sin(i * 0.34 + seedVal) +
        0.2 * Math.cos(i * 0.15 + seedVal * 3) +
        0.18 * Math.cos(i * 0.85 + seedVal) +
        r() * 0.32 +
        (trend * i) / n
      hi = Math.max(hi, v)
      lo = Math.min(lo, v)
      return v
    })
    return a.map((v) => min + ((v - lo) / (hi - lo)) * (max - min))
  }
  const riskInputs = [
    ['RV-1042', 'Gorakhpur', 79.87, 577, 5069, 192.1, 11.8, 35],
    ['RV-2731', 'Khalilabad', 71.12, 462, 4238, 178.6, 12.1, 32],
    ['RV-3685', 'Faizabad', 64.67, 435, 3711, 154.6, 12.3, 29],
    ['RV-5418', 'Deoria', 62.54, 318, 2966, 125.4, 12.2, 31],
    ['RV-0833', 'Gorakhpur', 61.25, 289, 2244, 106.5, 12, 30],
    ['RV-7182', 'Basti', 58.46, 542, 4699, 166.3, 12.1, 28],
    ['RV-4069', 'Maharajganj', 55.99, 419, 3739, 135.3, 12.2, 30],
  ]
  const riskLines = [
    [
      21, 19, 23, 25, 22, 25, 28, 30, 26, 32, 33, 31, 37, 41, 37, 35, 39, 38, 44, 53, 56, 51, 56, 54,
      63, 69, 65, 72, 70, 79.87,
    ],
    [
      16, 14, 18, 17, 22, 27, 33, 31, 36, 39, 40, 39, 37, 38, 39, 46, 48, 46, 53, 55, 53, 61, 57, 62,
      67, 66, 61, 67, 69, 71.12,
    ],
    [
      33, 27, 31, 26, 28, 24, 29, 31, 28, 31, 30, 25, 28, 32, 30, 39, 42, 40, 46, 45, 48, 41, 43, 55,
      56, 55, 57, 53, 64, 64.67,
    ],
  ]
  const codes = ['U0100', 'B1600', 'U0401', 'B250A', 'U0151', 'C1175', 'U0140']
  const codeTotals = [130, 78, 74, 69, 66, 57, 40]
  const clusterScores = [
    [17, 31, 20, 14, 11, 16, 8, 7, 6],
    [5, 12, 15, 4, 8, 7, 10, 10, 7],
    [9, 8, 5, 7, 13, 4, 19, 6, 3],
    [12, 7, 8, 6, 9, 5, 7, 8, 7],
    [4, 8, 6, 15, 11, 4, 7, 6, 5],
    [10, 7, 10, 3, 6, 8, 5, 4, 4],
    [4, 4, 5, 6, 5, 6, 3, 4, 3],
  ]
  const trips = [
    ['08:30', '08:54', '12.4 km', '24 min', [96, 92, 88, 96], 1.6, 69],
    ['11:12', '11:54', '19.8 km', '42 min', [87, 75, 81, 89], 2.3, 76],
    ['17:20', '17:55', '16.2 km', '35 min', [89, 90, 93, 92], 2, 64],
  ]
  function timeOfTrip(i, f) {
    const split = (s) => {
      let [h, m] = s.split(':').map(Number)
      return h * 60 + m
    }
    const t = trips[i],
      q = Math.round(lerp(split(t[0]), split(t[1]), f))
    return pad(Math.floor(q / 60)) + ':' + pad(q % 60)
  }
  const corrSegments = [
    [
      'Average speed',
      'km/h',
      [24, 27, 31, 35, 41, 47, 50, 54, 60, 64],
      [16, 20, 30, 35, 41, 33, 35, 34, 32, 35],
      80,
    ],
    [
      'Trip duration',
      'min',
      [12, 34, 20, 27, 44, 33, 28, 39, 40, 53],
      [15, 21, 19, 19, 34, 20, 12, 17, 19, 42],
      60,
    ],
    ['Idle time', 'min', [3, 5, 7, 9, 6, 10, 14, 12, 9, 8], [4, 8, 10, 7, 6, 13, 10, 10, 8, 10], 16],
  ]
  const routes = [
    [
      [110, 470],
      [145, 441],
      [208, 388],
      [248, 362],
      [329, 328],
      [399, 302],
      [455, 285],
      [517, 278],
      [565, 256],
      [601, 238],
      [633, 221],
      [679, 209],
      [725, 202],
      [777, 183],
      [833, 157],
      [873, 122],
    ],
    [
      [189, 111],
      [230, 165],
      [282, 209],
      [349, 224],
      [399, 245],
      [455, 285],
      [487, 339],
      [534, 373],
      [575, 389],
      [603, 414],
      [642, 454],
      [675, 494],
      [730, 521],
      [792, 533],
      [860, 530],
    ],
    [
      [221, 431],
      [275, 411],
      [361, 385],
      [411, 378],
      [487, 339],
      [548, 323],
      [638, 303],
      [701, 271],
      [725, 202],
      [741, 156],
      [757, 118],
    ],
  ]
  const roads = [
    [[-30, 591], [40, 525], ...routes[0], [924, 63], [1020, 5]],
    [[70, -24], [114, 13], [166, 74], ...routes[1], [924, 507], [1020, 467]],
    [[123, 691], [127, 533], [150, 481], ...routes[2], [800, 33], [836, -10]],
    [
      [20, 151],
      [96, 157],
      [146, 164],
      [230, 165],
      [294, 137],
      [343, 91],
      [367, 14],
    ],
    [
      [307, 695],
      [299, 588],
      [308, 502],
      [361, 385],
      [329, 328],
      [311, 279],
      [282, 209],
      [305, 152],
      [352, 121],
      [415, 92],
      [495, 82],
      [543, 101],
      [600, 137],
      [644, 188],
      [679, 209],
      [701, 271],
      [758, 326],
      [804, 397],
      [815, 468],
      [792, 533],
      [775, 580],
      [742, 664],
    ],
    [
      [-20, 227],
      [113, 227],
      [169, 219],
      [282, 209],
      [342, 168],
      [421, 133],
      [472, 128],
      [507, 125],
      [543, 101],
      [567, 17],
      [612, -23],
    ],
    [
      [70, 678],
      [132, 611],
      [196, 567],
      [261, 523],
      [308, 502],
      [367, 463],
      [411, 378],
      [399, 302],
      [399, 245],
      [421, 133],
      [415, 92],
      [397, 32],
      [411, -20],
    ],
    [
      [363, 699],
      [395, 598],
      [421, 538],
      [469, 466],
      [534, 373],
      [548, 323],
      [565, 256],
      [580, 174],
      [600, 137],
      [649, 85],
      [690, -32],
    ],
    [
      [-30, 328],
      [83, 329],
      [128, 342],
      [208, 388],
      [275, 411],
      [308, 502],
      [381, 523],
      [421, 538],
      [514, 519],
      [600, 497],
      [642, 454],
      [723, 437],
      [804, 397],
      [922, 365],
      [1040, 294],
    ],
    [
      [-10, 471],
      [54, 451],
      [145, 441],
      [221, 431],
      [248, 362],
      [311, 279],
      [349, 224],
      [342, 168],
      [343, 91],
      [321, -20],
    ],
    [
      [90, 12],
      [218, 79],
      [343, 91],
      [421, 133],
      [485, 169],
      [536, 192],
      [601, 238],
      [638, 303],
      [665, 367],
      [723, 437],
      [730, 521],
      [701, 571],
      [670, 690],
    ],
    [
      [102, 611],
      [221, 583],
      [299, 588],
      [395, 598],
      [479, 602],
      [577, 581],
      [675, 494],
      [723, 437],
      [762, 377],
      [758, 326],
      [793, 292],
      [860, 261],
      [946, 224],
      [1040, 165],
    ],
    [
      [898, 677],
      [900, 568],
      [923, 507],
      [899, 419],
      [922, 365],
      [928, 306],
      [860, 261],
      [833, 157],
      [862, 78],
      [905, -14],
    ],
  ]
  const clusterLocs = [
    [0.24, 0.25],
    [0.405, 0.444],
    [0.544, 0.535],
    [0.752, 0.364],
    [0.347, 0.687],
    [0.672, 0.752],
    [0.86, 0.683],
    [0.54, 0.23],
    [0.183, 0.54],
  ]
  // Original illustrated map geometry for sample locations.
  function streets() {
    const road = (pts, stroke, w) =>
      `<polyline points="${pts.join(' ')}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" fill="none"/>`
    const blocks = range(12)
      .map((i) => {
        const x = (i % 4) * 250,
          y = Math.floor(i / 4) * 219
        return `<pattern id="tile${i}" patternUnits="userSpaceOnUse" width="68" height="44" patternTransform="rotate(${[8, -11, 15, -19, -7, -12, 17, 8, -23, 12, -9, 15][i]})"><path fill="#e0e4e9" d="M1 1h30v19H1zM34 1h33v19H34zM1 23h42v20H1zM46 23h21v20H46z"/><path fill="#d9dde3" d="M4 4h16v9H4zM50 27h13v8H50z"/></pattern><rect x="${x}" y="${y}" width="250" height="219" fill="url(#tile${i})"/>`
      })
      .join('')
    const river = range(111).map((i) => {
      const x = i * 10 - 45
      return [x, Math.round(135 + 0.35 * x + 47 * Math.sin(x * 0.011 + 0.5) + 32 * Math.cos(x * 0.018))]
    })
    return `<svg aria-hidden="true" viewBox="0 0 1000 650" preserveAspectRatio="none">${blocks}<path fill="#d4d9e0" d="M0 0h270L175 110 80 140 0 100ZM750 650l73-61 105-8 47 69ZM26 380l83-18 53 46-48 40-79 11ZM770 248l74 11 23 35-55 28Z"/>${road(river, '#cbdde5', 31)}${roads.map((p, i) => road(p, '#b6c0cb', i < 3 ? 10 : 6) + road(p, 'white', i < 3 ? 7 : 4.5)).join('')}</svg>
 <span style="left:36%;top:13%">Midtown</span><span style="left:17%;top:42%">West Park</span><span style="left:46%;top:81%">Riverside</span><span style="left:86%;top:52%">East End</span>`
  }
  function spark(values, color = ink) {
    const low = Math.min(...values),
      span = Math.max(...values) - low || 1
    const pts = values.map((v, i) => [(i * 120) / (values.length - 1), 34 - (30 * (v - low)) / span])
    return `<svg class="a-spark" viewBox="-2 0 126 39" preserveAspectRatio="none" aria-hidden="true">
 <polygon points="0,38 ${pts.join(' ')} 120,38" fill="${color}" opacity=".055"/>
 <polyline points="${pts.join(' ')}" stroke="${color}" stroke-width="1.65" stroke-linejoin="round" fill="none" vector-effect="non-scaling-stroke"/>
 <circle cx="120" cy="${pts.at(-1)[1]}" r="2" fill="${color}"/></svg>`
  }
  const row = (name, extra = '') => `<div class="a-row"><h3>${name}</h3>${extra}</div>`
  const note = (s) => `<span class="a-note">${s}</span>`
  const mono = (s) => `<span class="a-mono">${s}</span>`
  const track = (v, red = false) =>
    `<span class="a-track"><i style="width:${v}%;background:${red ? accent : ink}"></i></span>`
  function button(action, value, content, active = false, cls = '', attrs = '') {
    return `<button type="button" class="${cls}" aria-pressed="${active}" data-act="${action}" data-val="${value}" ${attrs}>${content}</button>`
  }
  function filter(action, label, opts, current) {
    return `<select class="a-select" data-act="${action}" aria-label="${label}">${opts.map((v, i) => `<option value="${i}" ${i === current ? 'selected' : ''}>${v}</option>`).join('')}</select>`
  }
  function legend(primary, secondary) {
    return `<div class="a-legend"><i></i>${primary}<i></i>${secondary}</div>`
  }
  const stages = {
    'predictive-intelligence': [
      'Customer experience',
      'Predictive intelligence',
      ['Battery voltage', 'Failure risk', 'Daily trips'],
    ],
    'dtc-prediction': [
      'Quality intelligence',
      'DTC prediction',
      ['Event forecast', 'Regional cluster', 'Daily trend'],
    ],
    'vehicle-failure': [
      'Quality intelligence',
      'Vehicle failure prediction',
      ['Failure risk', 'Battery voltage', 'Daily trips'],
    ],
    'fault-codes': [
      'Quality intelligence',
      'DTC analytics',
      ['Fault codes', 'Regional cluster', 'Daily trend'],
    ],
    'driver-analytics': [
      'Fleet optimization',
      'Driver analytics',
      ['Morning trip', 'Midday trip', 'Evening trip'],
    ],
    'defect-correlation': [
      'Quality intelligence',
      'Defect correlation',
      ['Average speed', 'Trip duration', 'Idle time'],
    ],
    'driver-coaching': ['After sales', 'Driver coaching', ['Braking', 'Idling', 'Acceleration']],
  }
  window.RavityWalkthroughs.register('analysis', (surface, key, { dashboard, interact }) => {
    const [section, title, steps] = stages[key]
    const { body, controls, resize, destroy, root } = dashboard({ section, title, css })
    let chart, scene
    function layout(columns, rows, content, filters) {
      body.style.gridTemplateColumns = columns
      body.style.gridTemplateRows = rows
      body.innerHTML = content
      if (filters !== undefined) controls.innerHTML = filters
    }
    function period(index) {
      return filter('period', 'Date range', ['Last 30 days', 'Last 14 days', 'Last 7 days'], index)
    }
    const periods = [30, 14, 7]
    function lineChart({
      name,
      values,
      labels,
      unit = '',
      color = accent,
      low = 0,
      high,
      intervals = 4,
      compare,
      forecast = 0,
      digits = 0,
      inspect,
      initial,
    }) {
      const px = (i) => (i * 100) / (values.length - 1),
        py = (v) => 100 - (100 * (v - low)) / (high - low)
      const pts = (a) => a.map((v, i) => [px(i) * 10, py(v) * 2]).join(' ')
      const cutoff = values.length - forecast
      const observed = values.slice(0, cutoff)
      const prediction = values
        .map((v, i) => [px(i) * 10, py(v) * 2])
        .slice(cutoff - 1)
        .join(' ')
      const projection = forecast
        ? `<polyline points="${prediction}" stroke-dasharray="4 4" fill="none" stroke="${accent}" stroke-width="2.3" vector-effect="non-scaling-stroke" />`
        : ''
      const dash = compare
        ? `<polyline points="${pts(compare)}" fill="none" stroke="${slate}" vector-effect="non-scaling-stroke" stroke-width="1.5" stroke-dasharray="4 4"/>`
        : ''
      const ticks = range(intervals + 1)
        .map(
          (i) =>
            `<div class="a-grid" style="top:${100 - (i * 100) / intervals}%"><span>${num(low + (i * (high - low)) / intervals, Number.isInteger(low + (i * (high - low)) / intervals) ? 0 : digits)}${unit}</span></div>`,
        )
        .join('')
      const xs = range(6)
        .map((i) => Math.round((i * (values.length - 1)) / 5))
        .map(
          (i, k) =>
            `<span class="a-xtick" style="left:${px(i)}%;transform:translateX(-${k === 0 ? 0 : k === 5 ? 100 : 50}%)">${labels[i]}</span>`,
        )
        .join('')
      const text = (i) =>
        `${labels[i]} · ${i >= cutoff ? 'Forecast ' : ''}${num(values[i], digits)}${unit}`
      let pinned = initial
      function update(i, remember = false) {
        if (remember) pinned = i
        const zone = body.querySelector('.a-chart'),
          guide = zone.querySelector('.a-guide'),
          tip = zone.querySelector('.a-tip')
        guide.hidden = tip.hidden = i == null
        if (i == null) return
        zone.setAttribute('aria-valuenow', i)
        zone.setAttribute('aria-valuetext', text(i))
        guide.style.left = px(i) + '%'
        guide.firstElementChild.style.top = py(values[i]) + '%'
        tip.style.left = clamp(px(i), 14, 86) + '%'
        tip.style.top = (py(values[i]) > 55 ? 0 : 100) + '%'
        tip.style.transform = 'translate(-50%,' + (py(values[i]) > 55 ? '0' : '-100%') + ')'
        tip.textContent = text(i)
        inspect?.(i)
      }
      chart = {
        hover: update,
        leave: () => update(pinned),
        init: () => update(initial),
        last: values.length - 1,
      }
      return `<div class="a-chart" role="slider" tabindex="0" aria-label="${name}" aria-valuemin="0" aria-valuemax="${values.length - 1}" aria-valuenow="${initial ?? 0}" aria-valuetext="${text(initial ?? 0)}">${ticks}${xs}
   <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
   <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${color}" stop-opacity=".16"/><stop offset="1" stop-color="${color}" stop-opacity=".01"/></linearGradient></defs>
   <polygon points="0,200 ${pts(values)} 1000,200" fill="url(#area)"/>
   ${dash}<polyline points="${pts(observed)}" fill="none" stroke="${color}" vector-effect="non-scaling-stroke" stroke-width="2.4" stroke-linejoin="round"/>${projection}
   </svg><div hidden class="a-guide"><i></i></div><div class="a-tip" hidden></div>
  </div>`
    }
    function draw() {
      const focus = root.activeElement
      chart = null
      scene.draw()
      chart?.init()
      if (focus?.dataset?.act) {
        const next = [...root.querySelectorAll('[data-act]')].find(
          (el) => el.dataset.act === focus.dataset.act && el.dataset.val === focus.dataset.val,
        )
        const target = next || root.querySelector('[data-act="' + focus.dataset.act + '"]')
        target?.focus({ preventScroll: true })
      }
    }
    const events = new AbortController()
    function on(el, type, fn) {
      el.addEventListener(type, fn, { signal: events.signal })
    }
    function action(event) {
      const el = event.target.closest('[data-act]')
      if (!el || (event.type === 'change') !== el.matches('select')) return
      const next = scene.change(el.dataset.act, Number(el.dataset.val ?? el.value))
      if (typeof next === 'number') interact(next)
      else interact()
      draw()
    }
    on(controls, 'change', action)
    on(controls, 'click', action)
    on(body, 'click', action)
    on(body, 'change', action)
    function trackPoint(e) {
      const zone = e.target.closest('.a-chart')
      if (!zone || !chart) return
      const box = zone.getBoundingClientRect()
      const i = Math.round(chart.last * clamp((e.clientX - box.left) / box.width))
      if (e.type === 'pointerdown') {
        interact()
        zone.focus({ preventScroll: true })
      }
      chart.hover(i, e.type === 'pointerdown' || e.buttons === 1)
    }
    on(body, 'pointermove', trackPoint)
    on(controls, 'pointerdown', () => interact())
    on(body, 'focusin', (e) => {
      if (e.target.matches(':focus-visible')) interact()
    })
    on(controls, 'focusin', (e) => {
      if (e.target.matches(':focus-visible')) interact()
    })
    on(body, 'pointerdown', trackPoint)
    on(body, 'pointerout', (e) => {
      const zone = e.target.closest('.a-chart')
      if (zone && !zone.contains(e.relatedTarget)) chart?.leave()
    })
    on(body, 'keydown', (e) => {
      if (!e.target.matches('.a-chart') || !chart) return
      const i = Number(e.target.getAttribute('aria-valuenow'))
      const next = {
        ArrowLeft: i - 1,
        ArrowRight: i + 1,
        ArrowUp: i + 1,
        ArrowDown: i - 1,
        Home: 0,
        End: chart.last,
      }[e.key]
      if (next == null) return
      e.preventDefault()
      e.stopPropagation()
      interact()
      chart.hover(clamp(next, 0, chart.last), true)
    })
    function risk() {
      const states = key === 'predictive-intelligence' ? [1, 0, 3] : [0, 1, 3]
      const power = ['All powertrains', 'Electric', 'Combustion', 'Hybrid']
      const byVehicle = [1, 2, 3, 2, 3, 1, 2]
      const signals = ['Failure probability', 'Battery voltage', 'Ambient temperature', 'Daily trips']
      let vehicle = 0,
        mode = 0,
        type = 0,
        dates = 0
      const matches = () => riskInputs.map((v, i) => i).filter((i) => !type || byVehicle[i] === type)
      function draw() {
        const n = periods[dates],
          i = vehicle,
          item = riskInputs[i]
        const risk = riskLines[i] || series(i, 30, 17, item[2], 2.45)
        const volt = series(32 + i, 30, item[6] - 0.1, 13.2, -2.2)
        const temp = series(12 + i, 30, 17, 36, 1.1)
        const trips = distribute(series(i + 5, 30, 6, 23, 0.9), item[3])
        const data = [risk, volt, temp, trips].map((a) => a.slice(-n))
        for (let j of [0, 1, 2]) data[j][n - 1] = item[[2, 6, 7][j]]
        const units = ['%', ' V', ' °C', ''],
          digits = [2, 1, 0, 0],
          low = [0, 11, 0, 0],
          high = [100, 14, 40, 40]
        const selected = signals[mode]
        const rows = matches()
        const list = rows
          .map((index) => {
            const [id, location, v] = riskInputs[index]
            return button(
              'vehicle',
              index,
              `<span>${id}<small>${location}</small></span>${track(v, i === index)}<b>${v.toFixed(2)}%</b>`,
              i === index,
              'a-item a-vehicle',
            )
          })
          .join('')
        const cards = range(4)
          .filter((j) => j !== mode)
          .map((j) =>
            button(
              'metric',
              j,
              `<span>${j === 3 ? 'Trip history' : signals[j]}</span><div class="a-value">${j === 3 ? sum(data[j]) : num(data[j].at(-1), digits[j])} <small>${j === 3 ? 'trips' : units[j]}</small></div>${spark(data[j], j === 0 || j === 1 ? accent : ink)}`,
              false,
              'panel a-smallcard',
            ),
          )
          .join('')
        const mainChart = lineChart({
          name: selected,
          values: data[mode],
          labels: month.slice(-n),
          unit: units[mode],
          low: low[mode],
          high: high[mode],
          intervals: mode === 1 ? 3 : 4,
          digits: [1, 1, 0, 0][mode],
          compare: mode === 0 ? series(82, 30, 19, 27, 0.45).slice(-n) : null,
        })
        layout(
          '270px 1fr',
          '351px 143px',
          `
   <div class="panel a-list" style="grid-row:1 / 3">
   ${row('Vehicle watchlist', note(rows.length + ' vehicles'))}
   <div class="a-row a-labels"><span>Vehicle</span>Failure risk</div>
   ${list}<div class="a-listfoot">${power[byVehicle[i]]} <span>${num(item[4])} km in April</span></div></div>
   <div class="panel a-graph">${row(selected, mono(item[0]))}
   <div class="a-row a-summary"><strong>${num(data[mode].at(-1), digits[mode])}${units[mode]}</strong>
   ${mode === 0 ? legend('Selected vehicle', 'Fleet average') : note('Latest reading')}</div>${mainChart}</div>
   <div class="a-cards">${cards}</div>`,
          filter('power', 'Powertrain', power, type) + period(dates),
        )
      }
      return {
        draw,
        select(step) {
          mode = states[step]
          type = 0
          vehicle = [0, 1, 2][step]
        },
        change(action, v) {
          if (action === 'power') {
            type = v
            if (!matches().includes(vehicle)) vehicle = matches()[0]
          }
          if (action === 'period') dates = v
          if (action === 'vehicle') vehicle = v
          if (action === 'metric') {
            mode = v
            if (states.includes(v)) return states.indexOf(v)
          }
        },
      }
    }

    function faults() {
      let dates = 0,
        code = 0,
        status = 0,
        cluster = -1,
        inspectDaily = false
      const areas = [
        'Northwest',
        'Central',
        'South central',
        'Northeast',
        'Southwest',
        'Southeast',
        'East',
        'North',
        'West',
      ]
      const totals = [17237, 3518, 1792, 11927]
      const daily = codeTotals.map((v, i) => distribute(series(i + 460, 30, 0, v / 11, 1.5), v))
      function draw() {
        const n = periods[dates]
        const factor = totals[status] / totals[0],
          slice = daily.map((a) => a.slice(-n))
        const counts = slice.map((a) => Math.round(sum(a) * factor))
        const clusters = distribute(clusterScores[code], counts[code])
        if (cluster >= 0 && !clusters[cluster]) cluster = -1
        const amount = cluster < 0 ? counts[code] : clusters[cluster]
        const vals = distribute(slice[code], amount)
        const dayLabels = month.slice(-n),
          predict = key === 'dtc-prediction'
        const next = distribute(series(code + 25, 7, 3, 12, 1.1), Math.round(((amount * 7) / n) * 1.14))
        if (predict) {
          vals.push(...next)
          dayLabels.push(...range(7).map((i) => 'May ' + pad(i + 1)))
        }
        const metrics = [0, 1, 2, 3].map((i) => Math.round((totals[i] * n) / 30))
        metrics[0] = sum(metrics.slice(1))
        const max = Math.max(15, Math.ceil(Math.max(...counts) / 15) * 15)
        const bars = counts
          .map((count, i) =>
            button(
              'code',
              i,
              `<span class="a-bar" style="height:${(count / max) * 100}%"><b>${count}</b></span><small>${codes[i]}</small>`,
              i === code,
              'a-column',
            ),
          )
          .join('')
        const dots = clusterLocs
          .map(([x, y], i) =>
            !clusters[i]
              ? ''
              : button(
                  'cluster',
                  i,
                  clusters[i],
                  i === cluster,
                  'a-cluster',
                  `aria-label="${areas[i]}, ${clusters[i]} events" title="${areas[i]} · ${clusters[i]} events" style="left:${x * 100}%;top:${y * 100}%;width:${23 + Math.sqrt(clusters[i]) * 2.6}px"`,
                ),
          )
          .join('')
        const line = lineChart({
          name: 'Daily occurrences',
          initial: inspectDaily ? vals.indexOf(Math.max(...vals)) : undefined,
          values: vals,
          high: Math.max(3, Math.ceil(Math.max(...vals) / 3) * 3),
          intervals: 3,
          labels: dayLabels,
          forecast: predict ? 7 : 0,
          color: predict ? ink : accent,
        })
        const labels = ['Fault codes recorded', 'Active', 'Pending', 'Historical']
        layout(
          '500px 1fr',
          '84px 242px 156px',
          `
   <div class="panel a-totals">${metrics.map((v, i) => button('status', i, `<span>${labels[i]}</span><strong>${num(v)}</strong>${spark(series(36 + i, n, 1, 9, 0.78), status === i ? accent : ink)}`, i === status, 'a-count')).join('')}</div>
   <div class="panel a-graph">${row('Most frequent fault codes', note(status ? labels[status] : 'All statuses'))}
    <div class="a-bars">${barGrid(max, 3)}${bars}</div></div>
   <div class="panel a-graph a-mapwrap">${row('Geographic distribution', mono(codes[code]))}
    <div class="a-map">${streets()}${dots}</div></div>
   <div class="panel a-graph a-full">${row(predict ? 'Daily events and 7-day forecast' : 'Daily occurrences', `<div class="a-info">${cluster >= 0 ? button('cluster', -1, areas[cluster] + ' ×', true, 'a-tag') : ''}${codes[code]} · ${amount} events${predict ? ' · ' + sum(next) + ' forecast' : ''}</div>`)}${line}</div>`,
          filter(
            'filter-code',
            'Fault code',
            codes.map((v) => 'Code ' + v),
            code,
          ) + period(dates),
        )
      }
      return {
        draw,
        select(i) {
          inspectDaily = i === 2
          code = [0, 1, 3][i]
          cluster = i === 1 ? 2 : -1
          status = 0
          dates = 0
        },
        change(a, v) {
          inspectDaily = false
          if (a === 'status') status = status === v ? 0 : v
          if (a === 'period') dates = v
          if (a === 'cluster') {
            cluster = cluster === v ? -1 : v
            return cluster < 0 ? 0 : 1
          }
          if (a === 'code' || a === 'filter-code') {
            code = v
            cluster = -1
            return 0
          }
        },
      }
    }
    function barGrid(max, n) {
      return range(n + 1)
        .map(
          (i) =>
            `<div class="a-grid" style="top:${100 - (i * 100) / n}%"><span>${(i * max) / n}</span></div>`,
        )
        .join('')
    }
    function driving() {
      let trip = 0,
        driver = 0,
        date = 0
      const positions = [47, 31, 54],
        names = ['Driver 0248', 'Driver 0725', 'Driver 0165']
      function draw() {
        const current = trips[trip],
          offset = driver * 3 + date,
          route = routes[(trip + offset) % 3]
        const id = trip + offset * 5
        const scores = current[4].map((v, j) =>
          clamp(Math.round(v + 7 * Math.sin(offset * (j + 1))), 52, 100),
        )
        const distance = Number((parseFloat(current[2]) * (1 + 0.025 * offset)).toFixed(1))
        const peak = current[6] + (offset % 4)
        const speed = series(94 + id * 3, 84, 0, peak, 0.34)
        speed[0] = speed[83] = 0
        speed[speed.indexOf(Math.max(...speed))] = peak
        const average = (distance * 60) / parseFloat(current[3])
        let lo = 0,
          hi = 10
        for (let j = 0; j < 25; j++) {
          const mid = (lo + hi) / 2,
            avg = sum(speed.map((v) => peak * (v / peak) ** mid)) / 83
          if (avg > average) lo = mid
          else hi = mid
        }
        const values = speed.map((v) => Math.round(peak * (v / peak) ** hi))
        const labels = values.map((_, i) => timeOfTrip(trip, i / 83))
        const inspect = (i) => {
          const q = (i * (route.length - 1)) / 83,
            j = Math.min(Math.floor(q), route.length - 2)
          const [x, y] = route[j].map((v, k) => lerp(v, route[j + 1][k], q - j))
          const marker = body.querySelector('.a-location')
          marker.style.setProperty('--offset', x < 135 ? '18px' : x > 865 ? '-18px' : '0px')
          marker.style.left = x / 10 + '%'
          marker.style.top = y / 6.5 + '%'
          body.querySelector('.a-position').textContent = values[i] + ' km/h at ' + labels[i]
        }
        const speedChart = lineChart({
          name: 'Vehicle speed',
          values,
          labels,
          low: 0,
          high: 80,
          intervals: 2,
          unit: ' km/h',
          color: ink,
          inspect,
          initial: positions[trip],
        })
        const tab = trips
          .map((t, i) => button('trip', i, 'Trip ' + pad(i + 1), trip === i, 'a-tab'))
          .join('')
        const summary = ['Acceleration', 'Braking', 'Speed control', 'Cornering']
          .map(
            (label, j) =>
              `<div class="a-score">${label}${track(scores[j], scores[j] === Math.min(...scores))}<b>${scores[j]}</b></div>`,
          )
          .join('')
        const svg = `<svg aria-hidden="true" viewBox="0 0 1000 650" preserveAspectRatio="none">
   <polyline points="${route.join(' ')}" fill="none" stroke="white" stroke-width="12"/>
   <polyline points="${route.join(' ')}" fill="none" stroke="${accent}" stroke-width="7"/>
   <circle cx="${route[0][0]}" cy="${route[0][1]}" r="12" stroke="white" stroke-width="4" fill="${ink}"/>
   <circle cx="${route.at(-1)[0]}" cy="${route.at(-1)[1]}" r="12" stroke="${ink}" stroke-width="4" fill="white"/>
   </svg>`
        layout(
          '356px 1fr',
          '338px 156px',
          `
  <div class="panel a-graph">${row('Trip performance', mono(current[0]))}
   <div class="segments a-segs">${tab}</div>
   <div class="a-data"><div>Driving score<strong>${Math.round(sum(scores) / 4)} <small>/ 100</small></strong></div><div>Distance<b>${distance} km</b></div><div>Duration<b>${current[3]}</b></div></div>${summary}
  </div>
  <div class="panel a-graph a-mapwrap">${row('Trip route', note(current[0] + ' – ' + current[1]))}
   <div class="a-map a-route" role="group" aria-label="Inspect trip route">${streets()}${svg}
   ${route.map(([x, y], i) => `<button type="button" data-location="${Math.round((i * 83) / (route.length - 1))}" aria-label="Inspect route at ${timeOfTrip(trip, i / (route.length - 1))}" style="left:${x / 10}%;top:${y / 6.5}%"></button>`).join('')}
   <div class="a-location"><span class="a-position"></span></div></div>
  </div>
  <div class="panel a-graph a-full">${row('Vehicle speed', note('Peak speed ' + peak + ' km/h'))}${speedChart}</div>`,
          filter('driver', 'Driver', names, driver) +
            filter('date', 'Trip date', ['Apr 30, 2025', 'Apr 29, 2025', 'Apr 28, 2025'], date),
        )
      }
      function routePoint(e) {
        const pt = e.target.closest('[data-location]')
        if (!pt) return
        if (e.type === 'click') interact()
        chart.hover(Number(pt.dataset.location), e.type === 'click')
      }
      on(body, 'pointerover', routePoint)
      on(body, 'focusin', routePoint)
      on(body, 'click', routePoint)
      return {
        draw,
        select(i) {
          trip = i
        },
        change(a, v) {
          if (a === 'driver') driver = v
          if (a === 'date') date = v
          if (a === 'trip') {
            trip = v
            return v
          }
        },
      }
    }
    function correlation() {
      const measures = corrSegments.concat([
        [
          'Engine load',
          '%',
          [52, 48, 67, 73, 45, 39, 68, 78, 42, 63],
          [40, 51, 55, 60, 42, 41, 55, 62, 45, 43],
          100,
        ],
        [
          'Battery voltage',
          'V',
          [12, 11.4, 12.3, 12.1, 11.6, 12.4, 12.8, 11.5, 11.8, 12.5],
          [13, 13.5, 12.6, 12.9, 13.2, 12.7, 12.4, 13.4, 12.9, 13.1],
          16,
        ],
        [
          'Energy use',
          'kWh',
          [3.2, 2.9, 4.2, 3.8, 4.9, 5.3, 5.9, 3.4, 3.8, 5.7],
          [2.6, 2.8, 3.7, 3.2, 4.5, 3.9, 4.2, 3.2, 3.1, 4.8],
          8,
        ],
      ])
      let metric = 0,
        selection = 7,
        mode = 0
      const power = ['All powertrains', 'Electric', 'Combustion', 'Hybrid', 'Plug-in hybrid']
      const coefficient = [0.84, 0.72, 0.63, 0.59, -0.46, 0.38]
      function factor(i, j) {
        return i === 4 ? [1, 0.985, 1.01, 1, 0.99][j] : [1, 0.85, 1.12, 1.05, 0.98][j]
      }
      function draw() {
        const [name, unit, a, b, max] = measures[metric],
          mult = factor(metric, mode)
        const list = measures
          .map(([label], i) => {
            const v = coefficient[i] + (mode === 0 ? 0 : Math.sin(i + mode) * 0.07)
            return button(
              'metric',
              i,
              label + mono((v > 0 ? '+' : '') + v.toFixed(2)),
              metric === i,
              'a-item a-signal',
            )
          })
          .join('')
        const bars = a
          .map((v, i) => {
            const t = pad(i + 1),
              x = v * mult,
              y = b[i] * mult,
              fmt = (n) => num(n, metric > 3 || mode ? 1 : 0)
            const aria = `Trip ${t}, with defect ${fmt(x)} ${unit}, without defect ${fmt(y)} ${unit}`
            return button(
              'pair',
              i,
              `<span class="a-bar" style="height:${(100 * x) / max}%"></span><span class="a-bar" style="height:${(100 * y) / max}%"></span>
   <b class="a-bubble" style="bottom:${(Math.max(x, y) * 100) / max}%">${fmt(x)} / ${fmt(y)}</b>
   <small>T-${t}</small>`,
              selection === i,
              'a-column a-pair',
              `aria-label="${aria}"`,
            )
          })
          .join('')
        const cards = power
          .slice(1)
          .map((v, i) => {
            const x = a[selection] * factor(metric, i + 1),
              y = b[selection] * factor(metric, i + 1)
            return button(
              'power',
              i + 1,
              `<span>${v}</span>
   <div class="a-twin"><i style="width:${(x * 100) / max}%"></i><i style="width:${(y * 100) / max}%"></i></div>
   <b>${num(x, 1)}</b> <small>vs ${num(y, 1)} ${unit}</small>`,
              i + 1 === mode,
              'a-power',
            )
          })
          .join('')
        layout(
          '254px 1fr',
          '316px 178px',
          `
   <div class="panel a-list">${row('Metrics')}<div class="a-row a-labels">Signal<span>Correlation</span></div>${list}</div>
   <div class="panel a-graph">${row(name + ' per trip', legend('With defect', 'Without defect'))}
    <div class="a-bars a-double">${barGrid(max, 4)}${bars}</div></div>
   <div class="panel a-full a-graph">${row('Powertrain comparison', note('Trip ' + pad(selection + 1) + '  /  ' + name + ' (' + unit + ')'))}
    <div class="a-powers">${cards}</div></div>`,
          filter('power', 'Powertrain', power, mode) +
            filter(
              'pair',
              'Selected trip',
              range(10).map((i) => 'Trip ' + pad(i + 1)),
              selection,
            ),
        )
      }
      return {
        draw,
        select(i) {
          metric = i
          selection = [7, 4, 6][i]
        },
        change(a, v) {
          if (a === 'pair') selection = v
          if (a === 'power') mode = mode === v ? 0 : v
          if (a === 'metric') {
            metric = v
            if (v < 3) return v
          }
        },
      }
    }
    function coach() {
      const drivers = [
        ['0593', 173, 97, [99, 98, 95, 97, 96]],
        ['0167', 188, 94, [98, 96, 98, 81, 97]],
        ['0904', 238, 91, [89, 91, 88, 92, 95]],
        ['0725', 162, 87, [94, 96, 64, 91, 90]],
        ['0372', 244, 83, [78, 93, 87, 81, 76]],
        ['0198', 150, 82, [93, 70, 81, 83, 83]],
        ['0165', 192, 78, [70, 85, 90, 83, 62]],
        ['0671', 177, 73, [87, 60, 68, 77, 73]],
      ]
      const fleet = [72, 65, 57, 77, 83],
        labels = ['Speed control', 'Cornering', 'Braking', 'Acceleration', 'Idling']
      const names = [
        'Speed events',
        'Sharp turns',
        'Harsh braking',
        'Rapid acceleration',
        'Extended idling',
      ]
      let driver = 3,
        axis = 2,
        team = 0,
        order = 0
      const matching = () =>
        range(8)
          .filter((i) => !team || (i % 2) + 1 === team)
          .sort((i, j) => (order === 0 ? i - j : order === 1 ? j - i : drivers[j][1] - drivers[i][1]))
      function choose(i) {
        driver = i
        const vals = drivers[i][3]
        axis = vals.indexOf(Math.min(...vals))
      }
      function draw() {
        const [id, , , scores] = drivers[driver],
          visible = matching()
        const list = visible
          .map((i) => {
            const [driverID, count, score] = drivers[i]
            return button(
              'profile',
              i,
              `${mono(pad(i + 1))}<b>Driver ${driverID}</b><span>${count}</span>${spark(series(i + 224, 18, 0, 5, 1.2), driver === i ? accent : slate)}<strong>${score}</strong>`,
              driver === i,
              'a-item a-leader',
            )
          })
          .join('')
        const pos = (i, v) => [
          210 + Math.sin((i * 2 * Math.PI) / 5) * v,
          149 - Math.cos((i * 2 * Math.PI) / 5) * v,
        ]
        const points = (values) => values.map((v, i) => pos(i, v * 1.22)).join(' ')
        const polygon = (v, fill, stroke, sw, attr = '') =>
          `<polygon points="${points(v)}" stroke="${stroke}" stroke-width="${sw}" fill="${fill}" ${attr}/>`
        const radar = `<div class="a-radar"><svg aria-hidden="true" viewBox="0 0 420 292">${[100, 80, 60, 40, 20].map((v, i) => polygon(Array(5).fill(v), i % 2 ? 'white' : '#f9fafc', '#dadee4', 1)).join('')}
   ${scores.map((_, i) => `<polyline points="210,149 ${pos(i, 122)}" stroke="#dadee4"/>`).join('')}
   ${polygon(fleet, '#9aadba27', slate, 2, 'stroke-dasharray="5 4"')}${polygon(scores, '#ff3d8e1c', accent, 2.4)}
   ${scores
     .map((v, i) => {
       const [x, y] = pos(i, v * 1.22)
       return `<circle cx="${x}" cy="${y}" r="${axis === i ? 6 : 3.6}" fill="${axis === i ? accent : 'white'}" stroke="${accent}" stroke-width="2"/>`
     })
     .join('')}</svg>
   ${labels.map((label, i) => button('axis', i, label, axis === i, 'a-axis a-axis' + i)).join('')}</div>`
        const events = Math.round((100 - scores[axis]) * 0.42)
        const details = `<div class="a-details">${row(labels[axis], note(names[axis] + ' · ' + events + ' events'))}
   <div class="a-comparison">Driver ${id}${track(scores[axis], true)}<b>${scores[axis]}</b></div>
   <div class="a-comparison">Fleet average${track(fleet[axis])}<b>${fleet[axis]}</b></div></div>`
        layout(
          '450px 1fr',
          '506px',
          `
   <div class="panel a-list">${row('Driver leaderboard', note(visible.length + ' drivers'))}
    <div class="a-labels a-leader"><span>Rank</span><span>Driver</span><span>Trips</span><span>Trend</span><span>Score</span></div>${list}
    <div class="a-listfoot">${sum(visible.map((i) => drivers[i][1])).toLocaleString('en-US')} trips <span>Last 30 days</span></div>
   </div>
   <div class="panel a-graph">${row('Driver ' + id, legend('Driver', 'Fleet average'))}${radar}${details}</div>`,
          filter('team', 'Team', ['All teams', 'Team A', 'Team B'], team) +
            filter('sort', 'Sort leaderboard', ['Highest score', 'Lowest score', 'Most trips'], order),
        )
      }
      return {
        draw,
        select(i) {
          team = order = 0
          choose([3, 6, 1][i])
        },
        change(a, v) {
          if (a === 'team') {
            team = v
            if (!matching().includes(driver)) choose(matching()[0])
          }
          if (a === 'sort') order = v
          if (a === 'profile') choose(v)
          if (a === 'axis') axis = v
          if ([2, 4, 3].includes(axis)) return [2, 4, 3].indexOf(axis)
        },
      }
    }
    scene = {
      'vehicle-failure': risk,
      'predictive-intelligence': risk,
      'fault-codes': faults,
      'dtc-prediction': faults,
      'driver-analytics': driving,
      'defect-correlation': correlation,
      'driver-coaching': coach,
    }[key]()
    return {
      steps,
      select(i) {
        scene.select(i)
        draw()
      },
      resize,
      destroy() {
        events.abort()
        destroy()
      },
    }
  })
})()
