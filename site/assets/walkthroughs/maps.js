;(() => {
  'use strict'

  // The base layer is drawn from street geometry once for each map district.
  // Routes, hit targets, labels and all dashboard controls use DOM elements.
  const w = 930,
    h = 516
  const tau = 2 * Math.PI,
    sin = Math.sin,
    cos = Math.cos,
    pi = Math.PI,
    round = Math.round
  const mix = (a, b, t) => a * (1 - t) + b * t
  const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n))
  const seed = (s) => () => ((s = (Math.imul(1664525, s) + 1013904223) | 0) >>> 0) / 4294967296
  const outlines = [
    [
      [0.04, 0.8],
      [0.14, 0.75],
      [0.28, 0.765],
      [0.32, 0.69],
      [0.43, 0.645],
      [0.48, 0.5],
      [0.565, 0.49],
      [0.637, 0.375],
      [0.755, 0.39],
      [0.81, 0.28],
      [0.935, 0.225],
    ],
    [
      [0.055, 0.24],
      [0.115, 0.205],
      [0.19, 0.24],
      [0.32, 0.43],
      [0.41, 0.39],
      [0.49, 0.46],
      [0.505, 0.615],
      [0.666, 0.648],
      [0.7, 0.72],
      [0.785, 0.684],
      [0.846, 0.55],
      [0.945, 0.58],
    ],
    [
      [0.07, 0.67],
      [0.21, 0.62],
      [0.31, 0.49],
      [0.29, 0.36],
      [0.365, 0.28],
      [0.52, 0.245],
      [0.6, 0.33],
      [0.71, 0.329],
      [0.757, 0.45],
      [0.815, 0.475],
      [0.93, 0.365],
    ],
    [
      [0.12, 0.84],
      [0.28, 0.73],
      [0.375, 0.695],
      [0.39, 0.6],
      [0.41, 0.43],
      [0.565, 0.41],
      [0.58, 0.31],
      [0.69, 0.22],
      [0.76, 0.16],
      [0.87, 0.125],
    ],
    [
      [0.06, 0.39],
      [0.158, 0.412],
      [0.25, 0.326],
      [0.3, 0.36],
      [0.43, 0.57],
      [0.56, 0.59],
      [0.635, 0.48],
      [0.69, 0.525],
      [0.75, 0.68],
      [0.87, 0.744],
      [0.94, 0.71],
    ],
    [
      [0.08, 0.12],
      [0.185, 0.21],
      [0.235, 0.32],
      [0.305, 0.32],
      [0.415, 0.465],
      [0.525, 0.425],
      [0.65, 0.45],
      [0.75, 0.56],
      [0.78, 0.68],
      [0.93, 0.8],
    ],
    [
      [0.04, 0.8],
      [0.14, 0.75],
      [0.236, 0.685],
      [0.3, 0.53],
      [0.38, 0.45],
      [0.46, 0.34],
      [0.57, 0.26],
      [0.67, 0.272],
      [0.81, 0.28],
      [0.935, 0.225],
    ],
    [
      [0.055, 0.24],
      [0.115, 0.205],
      [0.27, 0.22],
      [0.352, 0.128],
      [0.468, 0.14],
      [0.52, 0.245],
      [0.61, 0.29],
      [0.645, 0.5],
      [0.8, 0.501],
      [0.945, 0.58],
    ],
    [
      [0.29, 0.915],
      [0.365, 0.86],
      [0.4, 0.715],
      [0.505, 0.615],
      [0.565, 0.49],
      [0.605, 0.285],
      [0.602, 0.123],
      [0.67, 0.04],
    ],
  ]
  function soften(raw, res = 9) {
    const p = [raw[0]]
    for (let i = 1; i < raw.length - 1; i++) {
      const a = raw[i - 1],
        b = raw[i],
        d = raw[i + 1]
      const start = a.map((v, j) => mix(v, b[j], 0.83)),
        end = d.map((v, j) => mix(v, b[j], 0.83))
      for (let k = 0; k <= res; k++) {
        let t = k / res
        p.push(start.map((v, j) => mix(mix(v, b[j], t), mix(b[j], end[j], t), t)))
      }
    }
    p.push(raw.at(-1))
    return p
  }
  function buildRoute(points) {
    const s = soften(points),
      cum = [0]
    for (let i = 1; i < s.length; i++)
      cum.push(cum.at(-1) + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]))
    const len = cum.at(-1)
    function at(t) {
      let d = clamp(t) * len,
        i = 1
      while (cum[i] < d && i < s.length - 1) i++
      let a = s[i - 1],
        b = s[i],
        u = (d - cum[i - 1]) / (cum[i] - cum[i - 1])
      return [mix(a[0], b[0], u), mix(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]
    }
    function slice(start = 0, end = 1) {
      let l = clamp(start),
        r = clamp(end)
      return [at(l), ...s.filter((p, i) => cum[i] > len * l && cum[i] < len * r), at(r)]
    }
    return { s, at, slice, len, points }
  }

  function paintCity(canvas, variant) {
    const c = canvas.getContext('2d', { alpha: false })
    canvas.width = w * 2
    canvas.height = h * 2
    c.scale(2, 2)
    function finish(fill, stroke, width = 1) {
      if (fill) {
        c.fillStyle = fill
        c.fill()
      }
      if (stroke) {
        c.lineWidth = width
        c.strokeStyle = stroke
        c.stroke()
      }
    }
    function rect(x, y, width, height, fill, r = 0, stroke = null) {
      c.beginPath()
      if (r) c.roundRect(x, y, width, height, r)
      else c.rect(x, y, width, height)
      finish(fill, stroke)
    }
    function disk(x, y, r, fill) {
      c.beginPath()
      c.arc(x, y, r, 0, tau)
      finish(fill)
    }
    function poly(points, color, width = 1, fill = null, dash = []) {
      c.beginPath()
      points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
      c.setLineDash(dash)
      finish(fill, color, width)
      c.setLineDash([])
    }
    function rule(x, y, x2, y2, color, width) {
      poly(
        [
          [x, y],
          [x2, y2],
        ],
        color,
        width,
      )
    }
    function nameplate(s, x, y, align, size, color, spacing) {
      c.font = '480 ' + size + 'px Inter,Arial,sans-serif'
      c.textBaseline = 'middle'
      c.textAlign = align
      c.letterSpacing = spacing + 'px'
      c.strokeStyle = '#f2f4ef'
      c.lineWidth = 3
      c.strokeText(s, x, y)
      c.fillStyle = color
      c.fillText(s, x, y)
    }
    const mono = (s, x, y, size, color, align) => nameplate(s, x, y, align, size, color, 0)
    let r = seed(27145 + variant * 994)
    c.lineJoin = 'round'
    c.lineCap = 'round'
    const X = (u) => (variant % 2 === 1 ? w * (1 - u) : w * u),
      Y = (v) => (variant % 4 > 1 ? h * (1 - v) : h * v)
    const map = (arr) => arr.map(([u, v]) => [X(u), Y(v)])
    function land(plot, angle, factor) {
      c.save()
      poly(map(plot), null, 0)
      c.clip()
      c.translate(w / 2, h / 2)
      c.rotate(angle)
      const sw = w * 1.7,
        sh = h * 2.3
      rect(-sw / 2, -sh / 2, sw, sh, '#e6ebf1')
      for (let xx = -sw / 2; xx < sw / 2;) {
        let bw = (18 + r() * 25) * factor,
          offset = (r() - 0.5) * 25
        let row = 0
        for (let yy = -sh / 2 + offset; yy < sh / 2;) {
          let bh = (12 + r() * 20) * factor
          let green = r() < 0.045
          const light = green
            ? ['#d3dfcc', '#caddc8', '#dfebd4']
            : ['#e9edf2', '#e2e8ef', '#e0e6ed', '#e5eaf1', '#e0e6ee', '#e0e4e9']
          const pad = r() > 0.88 ? 2.4 : 1.15,
            iy = yy + 1
          rect(xx + pad, iy, bw - 2 * pad, bh - 2.5, light[round(r() * (light.length - 1))], 1.2)
          if (!green) {
            const size = 3 + 5 * r()
            for (let x = xx + pad + 2; x < xx + bw - 5; x += size + 1 + 2 * r()) {
              let cw = Math.min(size, xx + bw - x - 2.8)
              if (r() < 0.83)
                rect(x, iy + 2, cw, 2 + (0.35 * bh - 2) * r(), r() < 0.3 ? '#d6dbe2' : '#dce0e5', 0.6)
              if (r() < 0.89)
                rect(
                  x,
                  yy + bh - 4,
                  cw,
                  -(2 + (0.33 * bh - 2) * r()),
                  r() < 0.2 ? '#d6dbe2' : '#d8dde3',
                  0.5,
                )
            }
          }
          row++
          rule(xx, yy, xx + bw, yy, '#fbfcfd', row % 5 === 0 ? 4 : 2.2)
          yy += bh
        }
        rule(xx, -sh / 2, xx, sh / 2, '#fbfbfc', r() < 0.13 ? 4.6 : 2.3)
        xx += bw
      }
      c.restore()
    }
    rect(0, 0, w, h, '#e1e7ee')
    land(
      [
        [-0.2, -0.2],
        [1.2, -0.2],
        [1.2, 1.2],
        [-0.2, 1.2],
      ],
      0.16 + variant * 0.06,
      1.15,
    )
    land(
      [
        [-0.2, -0.2],
        [0.28, -0.2],
        [0.33, 0.14],
        [0.42, 0.32],
        [0.34, 0.53],
        [0.22, 0.61],
        [-0.2, 0.7],
      ],
      -0.47 + r() * 0.15,
      1,
    )
    land(
      [
        [0.44, -0.2],
        [0.99, -0.2],
        [1.2, 0.2],
        [1.2, 0.49],
        [0.73, 0.5],
        [0.61, 0.33],
        [0.55, 0.16],
      ],
      -0.28 - r() * 0.18,
      1.32,
    )
    land(
      [
        [0.275, 0.645],
        [0.38, 0.5],
        [0.48, 0.49],
        [0.63, 0.714],
        [0.675, 1.2],
        [0.31, 1.2],
      ],
      0.94 - r() * 0.18,
      1.08,
    )
    land(
      [
        [0.712, 0.58],
        [1.1, 0.525],
        [1.2, 1.2],
        [0.54, 1.2],
        [0.625, 0.75],
      ],
      -0.125 - r() * 0.18,
      1.2,
    )
    function park(u, v, rx, ry, step = 14) {
      const x = X(u),
        y = Y(v)
      const p = Array.from({ length: step }, (_, i) => {
        let t = (tau * i) / step,
          d = 0.78 + r() * 0.42
        return [x + w * rx * d * cos(t), y + h * ry * d * sin(t)]
      })
      c.save()
      poly([...p, p[0]], '#c8cfd7', 1.4, '#cedecb')
      c.clip()
      for (let i = 0; i < rx * ry * w * h * 0.023; i++)
        disk(
          x + (r() - 0.5) * w * rx * 2,
          y + (r() - 0.5) * h * ry * 2,
          1 + r() * 3,
          r() < 0.5 ? '#c7d9c6' : '#d5e4cf',
        )
      for (let i = -1; i < 3; i++)
        poly(
          soften(
            [
              [x - w * rx, y - h * ry + i * h * ry * 0.55],
              [x, y + i * h * ry * 0.4],
              [x + w * rx, y + i * h * ry * 0.6],
            ],
            8,
          ),
          '#eff3e5',
          1.3,
        )
      c.restore()
    }
    park(0.045, 0.23, 0.09, 0.14)
    park(0.48, 0.11, 0.062, 0.1)
    park(0.948, 0.82, 0.13, 0.18)
    park(0.6, 0.65, 0.061, 0.052)
    park(0.28, 0.92, 0.068, 0.09)
    park(0.725, 0.303, 0.053, 0.07)
    park(0.16, 0.5, 0.05, 0.049)
    park(0.752, 0.03, 0.046, 0.056)
    const river = soften(
      map([
        [-0.06, 0.43],
        [0.04, 0.395],
        [0.117, 0.42],
        [0.22, 0.565],
        [0.283, 0.579],
        [0.345, 0.506],
        [0.41, 0.498],
        [0.47, 0.53],
        [0.539, 0.676],
        [0.607, 0.72],
        [0.66, 0.705],
        [0.71, 0.6],
        [0.779, 0.557],
        [0.86, 0.568],
        [0.94, 0.44],
        [1.1, 0.42],
      ]),
    )
    const water = (variant === 7 ? 32 : 20) + w * 0.012
    poly(river, '#d1f4f1', water + 12)
    poly(river, '#b2cdd1', water + 3)
    poly(river, '#bad6db', water)
    for (let i = 0; i < 4; i++) {
      let rr = river.map(([x, y], j) => [x + 0.9 * sin(j / 9), y + (i - 1.5) * 3 + 0.9 * sin(j / 9)])
      poly(rr, '#b4d1d6', 0.8)
    }
    const rail = soften(
      map([
        [0.17, 1.2],
        [0.26, 0.87],
        [0.28, 0.67],
        [0.327, 0.57],
        [0.52, 0.21],
        [0.79, -0.12],
      ]),
    )
    poly(rail, '#cbd1d9', 6)
    poly(rail, '#f5f7f9', 3.8)
    poly(rail, '#b6c0cb', 2, null, [8, 6])
    const roads = [
      [
        [-0.05, 0.135],
        [0.12, 0.165],
        [0.3, 0.205],
        [0.43, 0.355],
        [0.595, 0.4],
        [0.71, 0.323],
        [0.84, 0.31],
        [1.1, 0.38],
      ],
      [
        [0.095, -0.12],
        [0.146, 0.173],
        [0.12, 0.242],
        [0.21, 0.435],
        [0.315, 0.46],
        [0.36, 0.58],
        [0.33, 0.79],
        [0.45, 1.13],
      ],
      [
        [0.7, -0.05],
        [0.68, 0.228],
        [0.59, 0.343],
        [0.51, 0.41],
        [0.491, 0.493],
        [0.54, 0.728],
        [0.59, 0.828],
        [0.84, 1.17],
      ],
      [
        [0.9, -0.18],
        [0.834, 0.204],
        [0.732, 0.348],
        [0.767, 0.616],
        [0.71, 0.71],
        [0.63, 0.8],
        [0.58, 0.83],
        [0.563, 1.2],
      ],
      [
        [-0.2, 0.895],
        [0.18, 0.84],
        [0.31, 0.75],
        [0.5, 0.767],
        [0.77, 0.7],
        [0.87, 0.8],
        [1.2, 0.86],
      ],
      [
        [0.35, -0.2],
        [0.26, 0.124],
        [0.23, 0.265],
        [0.27, 0.334],
        [0.306, 0.445],
        [0.44, 0.475],
        [0.545, 0.391],
        [0.63, 0.321],
        [0.675, 0.17],
        [0.62, -0.12],
      ],
      [
        [-0.1, 0.314],
        [0.155, 0.27],
        [0.275, 0.28],
        [0.35, 0.35],
        [0.375, 0.6],
        [0.475, 0.665],
        [0.58, 0.72],
        [0.7, 0.945],
        [1.08, 0.95],
      ],
      [
        [0.82, -0.17],
        [0.79, 0.089],
        [0.65, 0.164],
        [0.43, 0.155],
        [0.327, 0.13],
        [0.267, 0.225],
        [0.15, 0.421],
        [-0.05, 0.591],
      ],
      [
        [-0.2, 0.98],
        [0.18, 0.79],
        [0.24, 0.612],
        [0.345, 0.558],
        [0.477, 0.57],
        [0.58, 0.55],
        [0.7, 0.454],
        [0.895, 0.423],
        [1.1, 0.535],
      ],
    ]
    const ways = roads.map((p) => soften(map(p)))
    const tracks = outlines.map((a) => buildRoute(map(a)))
    const joints = tracks.slice(0, 5).map((k) => k.s)
    for (const a of ways) poly(a, '#c7ced7', 7)
    for (const a of ways) poly(a, '#fcfcfd', 5.5)
    for (const a of joints) poly(a, '#cad1d9', 7)
    for (const a of joints) poly(a, '#fcfcfd', 5.6)
    const trunks = [
      [
        [-0.06, 0.74],
        [0.112, 0.567],
        [0.275, 0.632],
        [0.405, 0.51],
        [0.48, 0.43],
        [0.562, 0.326],
        [0.62, 0.301],
        [0.76, 0.16],
        [1.1, 0.16],
      ],
      [
        [0.29, -0.1],
        [0.36, 0.135],
        [0.38, 0.27],
        [0.395, 0.427],
        [0.421, 0.63],
        [0.57, 0.78],
        [0.63, 1.1],
      ],
      [
        [-0.15, 0.048],
        [0.06, 0.1],
        [0.15, 0.148],
        [0.38, 0.18],
        [0.563, 0.17],
        [0.69, 0.24],
        [0.75, 0.425],
        [0.815, 0.66],
        [0.97, 0.71],
        [1.05, 0.8],
      ],
    ].map((a) => soften(map(a)))
    for (const a of trunks) {
      poly(a, '#bbc3cd', 11)
      poly(a, '#f9fafc', 9)
      poly(a, '#e5e2d6', 2)
    }
    const nameSets = [
      ['NORTH PARK', 'RIDGEWAY', 'BROOKFIELD', 'RIVERSIDE', 'SOUTH END', 'INDUSTRIAL AREA'],
      ['WESTFIELD', 'LAKE VIEW', 'CENTRAL', 'EAST GATE', 'OLD TOWN', 'PARKSIDE'],
      ['NORTH POINT', 'HILLSIDE', 'UNION YARD', 'MILL DISTRICT', 'LAKE SIDE', 'CIVIC CENTER'],
      ['GREEN PARK', 'THE RIDGE', 'SECTOR 12', 'KINGSWAY', 'OLD CITY', 'NORTH CAMPUS'],
    ]
    let names = nameSets[variant % 4]
    let points = [
      [0.153, 0.111],
      [0.515, 0.25],
      [0.845, 0.431],
      [0.17, 0.673],
      [0.556, 0.876],
      [0.782, 0.875],
    ]
    points.forEach(([u, v], i) => {
      if ((w > 540 || i % 2 === 0) && !(variant === 2 && [1, 2].includes(i)))
        nameplate(names[i], X(u), Y(v), 'center', w > 700 ? 14 : 12, '#51667f', 1.65)
    })
    let roadNames = [
      ['Airport Road', 0.18, 0.192, 9],
      ['Ring Road', 0.808, 0.144, -2],
      ['Depot Street', 0.58, 0.757, -5],
      ['Station Road', 0.349, 0.773, -74],
      ['Industrial Ave', 0.836, 0.77, 32],
      ['Park Lane', 0.396, 0.32, 78],
    ]
    for (const [s, u, v, a] of roadNames) {
      c.save()
      c.translate(X(u), Y(v))
      c.rotate(((a * pi) / 180) * (variant % 2 ? -1 : 1) * (variant % 4 > 1 ? -1 : 1))
      nameplate(s, 0, 0, 'center', 12, '#68809e', 0.1)
      c.restore()
    }
    for (const [u, v, s] of [
      [0.206, 0.6, '41'],
      [0.604, 0.303, '16'],
      [0.778, 0.515, '09'],
      [0.381, 0.21, '23'],
    ]) {
      let x = X(u),
        y = Y(v)
      rect(x - 12, y - 8, 24, 16, '#fbfcfd', 3, '#c1c9d2')
      mono(s, x, y + 0.4, 10.5, '#5e7592', 'center')
    }

    return tracks
  }

  const css = `
.m-geo {position:relative;overflow:hidden;border-radius:9px;border:1px solid #d4d9e0;background:#e6ebf1;isolation:isolate}
.m-world,.m-world canvas,.m-road,.m-pins{position:absolute;inset:0;width:100%;height:100%}
.m-world{transform-origin:0 0;transition:transform .32s}
.m-world canvas,.m-road{display:block;pointer-events:none}
.m-pins{pointer-events:none}
.m-world .m-pin{pointer-events:auto;position:absolute;transform:translate(-50%,-50%) scale(var(--inverse,1));width:29px;height:29px;border:2px solid #ffffff;color:white;background:#23343e;box-shadow:0 1px 6px #152b3b33;border-radius:50%;display:grid;place-items:center;font:500 11px Inter;transition:box-shadow .2s,background .2s}
.m-world .m-pin[aria-pressed=true]{background:#e42474;box-shadow:0 0 0 6px #f7398844,0 1px 5px #0c302e44;z-index:3}
.m-world .m-pin:hover,.m-world .m-pin:focus-visible{background:#c1185e;z-index:4}
.m-pin .m-tip{position:absolute;bottom:calc(100% + 8px);background:#17232b;color:white;width:max-content;padding:5px 9px;border-radius:5px;font:500 11px Inter;white-space:nowrap;pointer-events:none;opacity:0}
.m-pin:is(:hover,:focus-visible,[aria-pressed=true]) .m-tip{opacity:1}
.m-pin.m-lower .m-tip{bottom:auto;top:calc(100% + 8px)}
.m-keys,.m-zooms,.m-flag{position:absolute;display:flex;background:white;border-radius:6px;box-shadow:0 2px 8px #10263417;z-index:5}
.m-keys{top:12px;left:12px;gap:13px;padding:8px 11px;color:#35404a;font:480 11px Inter;pointer-events:none}
.m-keys span,.m-tag{display:inline-flex;align-items:center;gap:6px}
.m-keys i,.m-tag i{width:14px;height:3px;display:inline-block;border-radius:3px;background:var(--col)}
.m-zooms{bottom:12px;right:12px;flex-direction:column}
.m-zooms button{font:400 20px Inter;width:31px;height:31px;color:#273239}
.m-zooms button+button{border-top:1px solid #dde2e7}
.m-zooms button:hover{background:#eef2f6}
.m-zooms button:disabled{opacity:.38;cursor:default}
.m-flag{bottom:12px;left:12px;padding:8px 11px;gap:14px;align-items:center;font-size:12px;pointer-events:none;max-width:85%}
.m-flag span{color:#4c5f77;font-size:11px}
.m-flag b{font-weight:550}
.m-aside.panel{padding:15px;display:flex;flex-direction:column;min-height:0}
.m-head{display:flex;align-items:center;justify-content:space-between;gap:9px}
.m-head h3{margin:0;line-height:1.25;font-size:15px;font-weight:550}
.m-label{font:400 10px Plex,monospace;text-transform:uppercase;letter-spacing:.07em;color:#536882}
.m-metrics{display:flex;gap:14px;justify-content:space-between;margin:17px 0 16px}
.m-metrics span,.m-total span{display:block;font-size:11px;color:#526780;margin-bottom:5px}
.m-metrics strong,.m-total strong{font:500 23px/1.1 Inter;letter-spacing:-.04em}
.m-metrics small{font-size:12px;font-weight:440;color:#495b72;letter-spacing:0}
.m-aside .m-list{display:grid;flex-grow:1;margin:7px -15px -8px;grid-auto-rows:minmax(0,1fr)}
.m-aside button.m-row{display:flex;align-items:center;justify-content:space-between;text-align:left;padding:0 15px;gap:8px;color:#1b252a;border-top:1px solid #eaeef3;font:460 12px Inter;position:relative}
.m-row>span:first-child{display:flex;align-items:center;gap:9px}
.m-row em{font:400 11px Plex,monospace;color:#526781}
.m-row .m-n{display:grid;place-items:center;width:23px;height:23px;border-radius:50%;background:#ecf0f4;color:#27343c;font:500 11px Inter}
.m-aside button.m-row:hover{background:#f3f6f9}
.m-aside button.m-row[aria-pressed=true]{box-shadow:inset 3px 0 #ed3b85;color:#ae1655;background:#ffebf3}
.m-row[aria-pressed=true] .m-n{background:#e62f7b;color:white}
.m-row small{display:block;color:#4d6179;font-size:11px;line-height:1.4;margin-top:2px}
.m-total{margin-top:12px;margin-bottom:13px}
.m-total strong{font-size:31px}
.m-chart.panel{grid-column:1/-1;padding:12px 17px 13px}
.m-chart .m-head{height:30px}
.m-chart .m-head>span{display:flex;align-items:center;gap:14px}
.m-chart .m-head output{font:450 12px Plex,monospace;color:#202d37}
.m-chart .m-bars{display:flex;height:106px;gap:4px;margin-top:8px;background:repeating-linear-gradient(to top,transparent 0 27px,#e5eaf0 27px 28px);background-size:100% 84px;background-repeat:no-repeat}
.m-chart button.m-bar{display:flex;flex:1;min-width:0;height:100%;align-items:center;justify-content:end;flex-direction:column;gap:5px;color:#4d6179;font:400 10px Plex,monospace}
.m-bar i{display:block;background:#a6b1be;width:92%;border-radius:2px 2px 0 0;transition:height .22s}
.m-bar[aria-pressed=true] i{background:#ed3b85}
.m-bar:hover i,.m-bar:focus-visible i{background:#334f60}
.m-chart .m-plot{position:relative;margin:12px 12px 0 36px;height:83px}
.m-plot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.m-plot input{position:absolute;appearance:none;-webkit-appearance:none;top:0;left:-8px;width:calc(100% + 16px);height:100%;opacity:0;cursor:crosshair;margin:0;padding:0}
.m-plot:focus-within{outline:2px solid #d51a68;outline-offset:5px}
.m-plot .m-y,.m-plot .m-x{font:400 10px Plex,monospace;position:absolute;color:#51657e}
.m-plot .m-x{bottom:-20px;transform:translateX(-50%)}
.m-plot .m-y{left:-10px;transform:translate(-100%,-50%)}
.m-compare{display:grid;grid-template-columns:1.35fr 1fr 1fr;align-items:stretch;margin-top:13px;flex:1}
.m-compare>div,.m-compare>button{display:grid;grid-template-rows:repeat(6,1fr);text-align:center;width:100%;font:500 12px Inter}
.m-compare>div{color:#495c73;text-align:left;font-weight:420}
.m-compare span{display:flex;align-items:center;border-top:1px solid #e4e9f0}
.m-compare button span{justify-content:center}
.m-compare button:hover{background:#f3f6f9}
.m-compare button[aria-pressed=true]{background:#ffecf4;color:#b41658}
.m-compare button span:first-child{gap:5px}
.m-compare button i{height:6px;width:6px;border-radius:50%;background:var(--col)}
.m-compare button span:nth-child(2){font-size:14px}
.m-chart .segments button{font-size:11px;padding:5px 10px}

.m-advice,.m-record{margin-top:15px;padding-top:15px;border-top:1px solid #dfe5ed}
.m-advice .m-label{color:#be175d}
.m-advice h4,.m-record h4{margin:5px 0;font:530 19px/1.2 Inter;letter-spacing:-.035em}
.m-advice p,.m-note p,.m-review p{color:#495b72;font-size:12px;line-height:1.5}
.m-apply.control{background:#19242b;color:white;width:100%;margin-top:auto;font-size:13px}
.m-apply.control:hover{background:#344a56}
.m-check-toggle{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:38px;font-size:12px;font-weight:530;border-top:1px solid #dfe5ed}
.m-check-toggle span{font-size:17px}
.m-review{padding-bottom:6px}
.m-stop{margin-bottom:16px}.m-stop .m-record{padding:0;border:0;margin-top:0}.m-stop .m-metrics strong{font-size:18px}.m-stop .m-note{margin-top:12px;min-height:0}
.m-checks.m-list{margin-top:12px;flex:1;grid-template-rows:repeat(3,1fr)}
.m-note{margin-top:19px;min-height:97px;padding:11px 12px;background:#f3f5f8;border-radius:6px}
.m-note b{display:block;margin-bottom:4px;font-weight:550;font-size:13px}
.m-status{font-size:11px;color:#1a6661;background:#def7f5;padding:3px 7px;border-radius:5px}
.m-status.m-issue{background:#fff1d4;color:#7b4e15}
.m-filter{font-size:12px}
.m-fleet .m-list{align-content:start;grid-auto-rows:50px}
.m-world .m-line-hit{pointer-events:stroke;cursor:pointer}
.m-line-hit:hover{stroke:#223e522e}
.m-geo button:focus-visible,.m-aside button:focus-visible,.m-chart button:focus-visible{outline:2px solid #126399;outline-offset:-2px}
@media(prefers-reduced-motion:reduce){.m-world,.m-world .m-pin,.m-bar i{transition:none}}
`
  const colors = ['#ed3b85', '#3f6379', '#279d95', '#e99c40']
  const unit = (v, n = 0) =>
    v.toLocaleString('en-US', { maximumFractionDigits: n, minimumFractionDigits: n })
  const point = (v) => Math.round(v * 100) / 100
  const join = (arr, fn) => arr.map(fn).join('')
  const pressed = (yes) => 'aria-pressed="' + !!yes + '"'
  const badge = (n) => '<span class="m-n">' + n + '</span>'
  const segment = (field, labels, active) =>
    '<div class="segments">' +
    join(
      labels,
      (s, i) =>
        '<button type="button" data-' +
        field +
        '="' +
        i +
        '" ' +
        pressed(i === active) +
        '>' +
        s +
        '</button>',
    ) +
    '</div>'
  const heading = (name, label = '') =>
    '<div class="m-head"><h3>' + name + '</h3><span class="m-label">' + label + '</span></div>'
  const metrics = (rows) =>
    '<div class="m-metrics">' +
    join(
      rows,
      ([label, n, u]) =>
        '<div><span>' +
        label +
        '</span><strong>' +
        n +
        (u ? '<small> ' + u + '</small>' : '') +
        '</strong></div>',
    ) +
    '</div>'
  const keys = (rows) =>
    join(rows, ([label, col]) => '<span><i style="--col:' + col + '"></i>' + label + '</span>')
  function stroke(track, col, weight = 7, start = 0, end = 1, index = null) {
    const line = track
      .slice(start, end)
      .map(([x, y]) => point(x) + ',' + point(y))
      .join(' ')
    const draw = (color, width, extra = '') =>
      '<polyline points="' +
      line +
      '" stroke="' +
      color +
      '" stroke-width="' +
      width +
      '" ' +
      extra +
      '/>'
    return (
      draw('#ffffff', weight + 4) +
      draw(col, weight) +
      (index == null ? '' : draw('transparent', 24, 'class="m-line-hit" data-route="' + index + '"'))
    )
  }
  function pin(track, t, field, i, title, label, active, content) {
    const [x, y, a] = track.at(t)
    return (
      '<button class="m-pin ' +
      (y < 115 ? 'm-lower' : '') +
      '" type="button" data-' +
      field +
      '="' +
      i +
      '" aria-label="' +
      title +
      '" ' +
      pressed(active) +
      ' style="left:' +
      (x / w) * 100 +
      '%;top:' +
      (y / h) * 100 +
      '%">' +
      (content || label) +
      '<span class="m-tip">' +
      title +
      '</span></button>'
    )
  }
  function trace(values, color, width = 2) {
    return (
      '<polyline fill="none" stroke="' +
      color +
      '" stroke-linejoin="round" stroke-width="' +
      width +
      '" points="' +
      values
        .map((v, i) => point((850 * i) / (values.length - 1)) + ',' + point(83 - 83 * v))
        .join(' ') +
      '"/>'
    )
  }
  function linesChart({ title, tools = '', values, colors, labels, levels, aria, marks = [] }) {
    const svg =
      join(
        levels,
        (_, i) =>
          '<line x1="0" y1="' +
          (83 * i) / (levels.length - 1) +
          '" x2="850" y2="' +
          (83 * i) / (levels.length - 1) +
          '" stroke="#e0e4e8"/>',
      ) +
      join(values, (v, i) => trace(v, colors[i], i ? 1.6 : 1.8)) +
      join(
        marks,
        (v) =>
          '<line x1="' +
          850 * v +
          '" x2="' +
          850 * v +
          '" y1="0" y2="83" stroke="#ed3b85" opacity=".58"/><circle cx="' +
          850 * v +
          '" cy="0" r="3.5" fill="#ed3b85"/>',
      )
    return (
      '<div class="m-head"><h3>' +
      title +
      '</h3><span><output></output>' +
      tools +
      '</span></div><div class="m-plot"><svg viewBox="0 0 850 83" preserveAspectRatio="none" aria-hidden="true">' +
      svg +
      '<g class="m-trace"></g></svg>' +
      join(
        levels,
        (v, i) =>
          '<span class="m-y" style="top:' + (100 * i) / (levels.length - 1) + '%">' + v + '</span>',
      ) +
      join(
        labels,
        (v, i) =>
          '<span class="m-x" style="left:' + (100 * i) / (labels.length - 1) + '%">' + v + '</span>',
      ) +
      '<input type="range" aria-label="' +
      aria +
      '" min="0" max="1000" step="1"></div>'
    )
  }
  function plotPosition(chart, t, text, series, colors) {
    const p = round(850 * t)
    chart.querySelector('output').textContent = text
    const input = chart.querySelector('input')
    input.value = round(t * 1000)
    input.setAttribute('aria-valuetext', text)
    chart.querySelector('.m-trace').innerHTML =
      '<line x1="' +
      p +
      '" x2="' +
      p +
      '" y1="-4" y2="87" stroke="#1a242a"/>' +
      join(
        series,
        (data, i) =>
          '<circle cx="' +
          p +
          '" cy="' +
          83 * (1 - data[round((data.length - 1) * t)]) +
          '" r="4.5" fill="' +
          colors[i] +
          '" stroke="white" stroke-width="2"/>',
      )
  }

  function roadScene(api, key) {
    const { controls, aside, chart } = api
    const routes = [
      {
        id: '07',
        km: 10,
        min: 17,
        alerts: 14,
        events: [
          [0.16, 'Speed bump'],
          [0.36, 'Rough surface'],
          [0.56, 'Pothole'],
          [0.79, 'Speed bump'],
        ],
      },
      {
        id: '08',
        km: 13,
        min: 23,
        alerts: 56,
        events: [
          [0.21, 'Speed bump'],
          [0.43, 'Pothole'],
          [0.67, 'Speed bump'],
          [0.84, 'Rough surface'],
        ],
      },
    ]
    let trip = key === 'road-condition' ? 0 : 1,
      event = 0,
      metric = 0,
      track,
      signal,
      position = 0
    const colors = ['#263844']
    const distance = (t) => unit(t * routes[trip].km, 1) + ' km'
    const scrub = (t) => {
      position = t
      const reading = signal[round(t * (signal.length - 1))]
      const label = metric ? unit(reading * 80) + ' km/h' : unit(3 * reading - 1.5, 2) + ' g'
      plotPosition(chart, t, distance(t) + '  ·  ' + label, [signal], colors)
      api.locate(track, t)
    }
    function draw(reset = true) {
      const r = routes[trip],
        evt = r.events[event]
      if (reset) position = evt[0]
      controls.innerHTML =
        '<span class="muted m-filter">19 Sep 2024</span>' +
        segment('trip', ['Trip 07', 'Trip 08'], trip)
      const index = trip ? 2 : 0
      track = api.map(index)[index]
      const paths =
        stroke(track, '#228982', 8) +
        join(r.events, ([t, name]) =>
          stroke(track, name === 'Speed bump' ? '#eea43e' : '#ed3b85', 8, t - 0.037, t + 0.037),
        )
      const pins = join(r.events, ([t, name], i) =>
        pin(track, t, 'event', i, name + ' · ' + distance(t), i + 1, i === event),
      )
      api.layer(
        paths,
        pins,
        keys([
          ['Good', '#228982'],
          ['Average', '#eea43e'],
          ['Poor', '#ed3b85'],
        ]),
        '<b>' + evt[1] + '</b><span>At ' + distance(evt[0]) + '</span>',
      )
      aside.innerHTML =
        heading('Trip summary', 'Vehicle 5742') +
        metrics([
          ['Distance', r.km, 'km'],
          ['Drive time', r.min, 'min'],
          ['Alerts', r.alerts],
        ]) +
        '<span class="m-label">Key road events</span><div class="m-list">' +
        join(
          r.events,
          ([t, name], i) =>
            '<button class="m-row" data-event="' +
            i +
            '" ' +
            pressed(i === event) +
            '><span>' +
            badge(i + 1) +
            name +
            '</span><em>' +
            distance(t) +
            '</em></button>',
        ) +
        '</div>'
      const random = seed(114 + trip)
      signal = Array.from({ length: 501 }, (_, i) => {
        const t = i / 500
        const rough = r.events.reduce((a, [p]) => a + Math.exp(-Math.pow((t - p) / 0.015, 2)), 0)
        return metric
          ? clamp(0.55 + 0.17 * sin(i * 0.056) + 0.09 * sin(i * 0.16) + random() * 0.04 - 0.35 * rough)
          : clamp(0.5 + (0.115 + 0.85 * rough) * (random() - 0.5) + 0.024 * cos(i * 0.12))
      })
      chart.innerHTML = linesChart({
        title: metric ? 'Vehicle speed' : 'Vertical acceleration',
        tools: segment('metric', ['Acceleration', 'Speed'], metric),
        values: [signal],
        colors,
        labels: Array.from({ length: 11 }, (_, i) => unit((i * r.km) / 10, trip ? 1 : 0)),
        levels: metric ? ['80', '40', '0'] : ['1.5', '0', '−1.5'],
        aria: 'Distance along route in kilometers',
        marks: r.events.map(([t]) => t),
      })
      scrub(position)
    }
    return {
      steps: ['First event', 'Surface change', 'Impact', 'Last event'],
      select(i) {
        event = i
        draw()
      },
      action(k, i) {
        if (k === 'metric') {
          metric = i
          draw(false)
          return
        }
        if (k === 'trip') {
          trip = i
          event = 0
        } else if (k === 'event') event = i
        draw()
        return event
      },
      scrub,
    }
  }
  function fleetScene(api) {
    const { controls, aside, summary } = api
    const states = ['All vehicles', 'In transit', 'At depot', 'Service due']
    const vehicles = [
      [739, 1, 3, 0.32, 38, 62, '14:45', 'Central'],
      [542, 1, 1, 0.52, 54, 78, '14:20', 'Lake View'],
      [158, 3, 6, 0.83, 0, 41, '—', 'North depot'],
      [226, 1, 4, 0.75, 48, 49, '15:10', 'Old Town'],
      [489, 1, 0, 0.23, 29, 33, '15:35', 'Parkside'],
      [367, 2, 2, 0.22, 0, 95, '—', 'East depot'],
      [652, 1, 8, 0.79, 41, 52, '14:32', 'Westfield'],
    ]
    const featured = [1, 0, 2, 5]
    let vehicle = 1,
      filter = 0
    const tracks = api.map(1)
    aside.classList.add('m-fleet')
    statStrip(summary, [
      ['Fleet size', '126'],
      ['On the road', '94'],
      ['At depot', '24'],
      ['Service alerts', '8'],
      ['Fuel efficiency', '8.6 km/L'],
    ])
    controls.innerHTML =
      '<label class="muted m-filter" for="vehicle-status">Vehicle status</label><select class="control" id="vehicle-status">' +
      join(states, (s, i) => '<option value="' + i + '">' + s + '</option>') +
      '</select>'
    function draw() {
      const visible = vehicles.map((v, i) => i).filter((i) => filter === 0 || filter === vehicles[i][1])
      if (!visible.includes(vehicle)) vehicle = visible[0]
      controls.querySelector('select').value = filter
      const [id, state, path, t, speed, fuel, eta, place] = vehicles[vehicle],
        track = tracks[path]
      const pins = join(visible, (i) => {
        const [v, s, p, u] = vehicles[i]
        const a = tracks[p].at(u)[2]
        const glyph =
          s === 1
            ? '<svg width="16" height="16" viewBox="-8 -8 16 16" style="transform:rotate(' +
              a +
              'rad)"><path d="M7 0L-6 -6L-3 0L-6 6Z" fill="white"/></svg>'
            : s === 2
              ? 'P'
              : '!'
        return pin(tracks[p], u, 'vehicle', i, 'Vehicle ' + v, v, vehicle === i, glyph)
      })
      const flag =
        '<b>Vehicle ' +
        id +
        '</b><span>' +
        speed +
        ' km/h</span><span>Fuel ' +
        fuel +
        '%</span><span>' +
        (eta === '—' ? place : 'ETA ' + eta) +
        '</span>'
      api.layer(
        stroke(track, state === 3 ? '#de1b6d' : colors[0], 7),
        pins,
        keys([['Route to ' + place, colors[0]]]),
        flag,
      )
      aside.innerHTML =
        heading('Vehicle activity', visible.length + ' shown') +
        '<div class="m-list">' +
        join(visible, (i) => {
          const [v, s, path, q, k] = vehicles[i]
          return (
            '<button class="m-row" data-vehicle="' +
            i +
            '" ' +
            pressed(i === vehicle) +
            '><span>' +
            badge(i + 1) +
            '<span>Vehicle ' +
            v +
            '<small>' +
            states[s] +
            '</small></span></span><em>' +
            k +
            ' km/h</em></button>'
          )
        }) +
        '</div>' +
        (filter > 1
          ? '<div class="m-stop"><div class="m-record"><span class="m-label">Current location</span><h4>' +
            place +
            '</h4></div>' +
            metrics([
              ['Fuel level', fuel, '%'],
              ['Speed', speed, 'km/h'],
              ['Updated', state === 3 ? '14:08' : '14:12'],
            ]) +
            '<div class="m-note"><b>' +
            (state === 3 ? 'Maintenance required' : 'Depot check-in') +
            '</b><p>' +
            (state === 3
              ? 'A service alert is open. The vehicle is off the road while the depot team completes its inspection.'
              : 'The vehicle is parked at the depot and available for assignment. No open maintenance alerts.') +
            '</p></div></div>'
          : '') +
        (filter ? '<button class="control" data-filter="0">Show all vehicles</button>' : '')
    }
    return {
      steps: ['Vehicle 542', 'Vehicle 739', 'Service alert', 'At depot'],
      select(i) {
        filter = 0
        vehicle = featured[i]
        draw()
      },
      action(k, i) {
        if (k === 'filter') filter = i
        else vehicle = i
        draw()
        const idx = featured.indexOf(vehicle)
        return idx < 0 ? undefined : idx
      },
    }
  }
  function trafficScene(api) {
    const { controls, chart, aside } = api
    const roads = [
      ['Station Road', 8, 0.55, 1],
      ['Ring Road', 0, 0.29, 0.765],
      ['Airport Road', 1, 0.25, 0.667],
      ['Park Lane', 2, 0.76, 0.52],
    ]
    const tracks = api.map(7),
      hours = [8, 12, 18, 21]
    let road = 0,
      hour = 8,
      weekend = 0
    const time = (h) => String(h).padStart(2, '0') + ':00'
    function rate(i, hour) {
      const hh = hour + 0.45 + 0.16 * i
      const peak = weekend
        ? 0.26 + 0.64 * Math.exp(-((hh - 13) ** 2) / 13) + 0.31 * Math.exp(-((hh - 19) ** 2) / 8)
        : 0.18 + 1.05 * Math.exp(-((hh - 8.3) ** 2) / 3.1) + 0.96 * Math.exp(-((hh - 17.7) ** 2) / 4.5)
      return round((peak * 1172 + 337) * 1.15 * roads[i][3] * (1 + 0.043 * sin(hh * 0.64 + i)))
    }
    const shade = (v) =>
      v > 1500
        ? '#c81962'
        : v > 1000
          ? '#e93580'
          : v > 740
            ? '#e29e40'
            : v > 485
              ? '#af995c'
              : '#269890'
    function draw() {
      controls.innerHTML = segment('weekend', ['Weekday', 'Weekend'], weekend)
      const seq = roads
        .map((_, i) => i)
        .filter((i) => i !== road)
        .concat(road)
      const lines = join(seq, (i) => {
        const tr = tracks[roads[i][1]],
          width = i === road ? 12 : 7
        const value = rate(i, hour)
        return (
          stroke(tr, shade(value), width, 0, 1, i) +
          join([0.12, 0.36, 0.61, 0.79], (z, k) =>
            stroke(tr, shade(value * (1 + 0.28 * cos(k + hour * 0.7))), width, z, z + 0.073, i),
          )
        )
      })
      const pins = join(roads, ([name, path, t], i) =>
        pin(tracks[path], t, 'road', i, name, i + 1, road === i),
      )
      const value = unit(rate(road, hour))
      api.layer(
        lines,
        pins,
        keys([
          ['Light', '#269890'],
          ['Moderate', '#e29e40'],
          ['Heavy', '#c81962'],
        ]),
        '<b>' + roads[road][0] + '</b><span>' + value + ' vehicles / hr</span>',
      )
      aside.innerHTML =
        heading('Traffic volume', time(hour)) +
        '<div class="m-total"><span>' +
        roads[road][0] +
        ' · Vehicles per hour</span><strong>' +
        value +
        '</strong></div><span class="m-label">Roads in view</span><div class="m-list">' +
        join(
          roads,
          ([name], i) =>
            '<button class="m-row" data-road="' +
            i +
            '" ' +
            pressed(road === i) +
            '><span>' +
            badge(i + 1) +
            name +
            '</span><em>' +
            unit(rate(i, hour)) +
            '</em></button>',
        ) +
        '</div>'
      chart.innerHTML =
        heading(
          'Hourly distribution · ' + roads[road][0],
          time(hour) + ' · ' + value + ' vehicles per hour',
        ) +
        '<div class="m-bars">' +
        join(
          Array.from({ length: 24 }, (_, i) => i),
          (i) => {
            let value = rate(road, i)
            return (
              '<button type="button" class="m-bar" data-hour="' +
              i +
              '" ' +
              pressed(hour === i) +
              ' aria-label="' +
              time(i) +
              ', ' +
              unit(value) +
              ' vehicles per hour" title="' +
              time(i) +
              ' · ' +
              unit(value) +
              ' vehicles per hour"><i style="height:' +
              (value / 2200) * 81 +
              'px"></i>' +
              String(i).padStart(2, '0') +
              '</button>'
            )
          },
        ) +
        '</div>'
    }
    return {
      steps: ['Morning peak', 'Midday', 'Evening peak', 'Late evening'],
      select(i) {
        hour = hours[i]
        draw()
      },
      action(k, i) {
        if (k === 'hour') hour = i
        else if (k === 'weekend') weekend = i
        else road = i
        draw()
        const idx = hours.indexOf(hour)
        return idx < 0 ? undefined : idx
      },
    }
  }
  function emissionScene(api) {
    const { controls, aside, chart } = api
    const map = api.map(4),
      routes = [map[0], map[6]]
    const titles = ['Trip 07', 'Trip 08'],
      dist = [10, 13]
    const values = [
      ['1.72 kg', '10 km', '17 min', '36 km/h', '14'],
      ['2.68 kg', '13 km', '23 min', '34 km/h', '56'],
    ]
    const traces = [0, 1].map((metric) =>
      [0, 1].map((i) => {
        const rand = seed(32 + i * 28 + metric)
        const data = Array.from(
          { length: 145 },
          (_, j) =>
            0.09 * sin(j * 0.11 + i) +
            0.06 * cos(j * 0.23 + i) +
            (0.5 - rand()) * 0.16 +
            0.04 * cos(j * 0.63),
        )
        const avg = data.reduce((a, b) => a + b) / data.length
        const center = metric ? [0.45, 0.425][i] : [0.36, 0.531][i]
        return data.map((v) => v - avg + center)
      }),
    )
    let trip = 0,
      metric = 0,
      position = 0.62
    function scrub(t) {
      position = t
      const reading = traces[metric][trip][round(t * 144)]
      plotPosition(
        chart,
        t,
        titles[trip] +
          ' · ' +
          unit(t * dist[trip], 1) +
          ' km · ' +
          (metric ? unit(reading * 80) + ' km/h' : unit(100 + reading * 200) + ' g/km'),
        traces[metric],
        colors,
      )
      api.locate(routes[trip], t, colors[trip])
    }
    function draw() {
      controls.innerHTML = segment('trip', titles, trip)
      const lines = join([1 - trip, trip], (i) =>
        stroke(routes[i], colors[i], i === trip ? 9 : 5, 0, 1, i),
      )
      const pins = join(routes, (tr, i) =>
        pin(tr, i ? 0.45 : 0.72, 'trip', i, titles[i], i ? '08' : '07', trip === i),
      )
      api.layer(
        lines,
        pins,
        keys(titles.map((s, i) => [s, colors[i]])),
        '<b>' +
          titles[trip] +
          '</b><span>' +
          values[trip][0] +
          ' CO₂</span><span>' +
          values[trip][2] +
          '</span>',
      )
      aside.innerHTML =
        heading('Trip comparison', 'Vehicle 5742') +
        '<div class="m-compare"><div>' +
        join(
          ['Measure', 'CO₂ emissions', 'Distance', 'Drive time', 'Average speed', 'Alerts'],
          (s) => '<span>' + s + '</span>',
        ) +
        '</div>' +
        join(
          values,
          (v, i) =>
            '<button data-trip="' +
            i +
            '" ' +
            pressed(trip === i) +
            ' aria-label="Select ' +
            titles[i] +
            '"><span><i style="--col:' +
            colors[i] +
            '"></i>' +
            titles[i] +
            '</span>' +
            join(v, (x) => '<span>' + x + '</span>') +
            '</button>',
        ) +
        '</div>'
      chart.innerHTML = linesChart({
        title: metric ? 'Vehicle speed' : 'CO₂ intensity',
        tools: segment('metric', ['CO₂', 'Speed'], metric),
        values: traces[metric],
        colors,
        labels: ['0%', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'],
        levels: metric ? ['80', '40', '0'] : ['300', '200', '100'],
        aria: 'Distance through selected trip',
      })
      scrub(position)
    }
    return {
      steps: ['Trip 07', 'Trip 08', 'Speed comparison'],
      select(i) {
        trip = i === 0 ? 0 : 1
        metric = i === 2 ? 1 : 0
        position = [0.58, 0.78, 0.31][i]
        draw()
      },
      action(k, i) {
        if (k === 'metric') metric = i
        else trip = i
        draw()
        return metric ? 2 : trip
      },
      scrub,
    }
  }

  function statStrip(summary, rows) {
    summary.innerHTML = join(
      rows,
      ([name, n]) => '<div><span>' + name + '</span><strong>' + n + '</strong></div>',
    )
  }
  function routingScene(api) {
    const { controls, aside, summary } = api
    const roads = api.map(0),
      tracks = [roads[6], roads[0]]
    const labels = ['Original route', 'Recommended route']
    const eta = ['15:00', '14:15'],
      cols = [colors[1], colors[0]]
    let route = 1,
      review = false,
      chosen = null
    statStrip(summary, [
      ['Fleet efficiency', '90%'],
      ['AI decisions', '250'],
      ['Open exceptions', '50'],
      ['Time saved', '9 hr'],
      ['Engine use', '168 hr'],
    ])
    function draw() {
      controls.innerHTML = segment('route', labels, route)
      const lines = join([1 - route, route], (i) =>
        stroke(tracks[i], cols[i], i === route ? 9 : 5, 0, 1, i),
      )
      const buttons = join(tracks, (track, i) =>
        pin(track, 0.54, 'route', i, labels[i] + ' · ' + eta[i], i ? 'B' : 'A', route === i),
      )
      const routeColor = cols[route]
      api.layer(
        lines,
        buttons,
        keys(labels.map((s, i) => [s, cols[i]])),
        '<b>Truck 739</b><span>Via ' +
          (route ? 'Station Road' : 'Ring Road') +
          '</span><span>ETA ' +
          eta[route] +
          '</span>',
      )
      api.locate(tracks[route], 0.115, routeColor)
      const accepted = route === chosen
      aside.innerHTML =
        heading('Routing agent', 'Truck 739') +
        '<div class="m-advice"><span class="m-label">' +
        (accepted ? 'Route selected' : route ? 'Recommended' : 'Original route') +
        '</span><h4>' +
        (accepted
          ? 'Arrival at ' + eta[route]
          : route
            ? 'Avoid a 45-minute delay'
            : 'Delay on Ring Road') +
        '</h4><p>' +
        (route
          ? 'Take Station Road to avoid congestion on Ring Road and reach the depot by 14:15.'
          : 'Slow traffic on Ring Road means the truck will reach the depot at 15:00.') +
        '</p></div>' +
        metrics([
          ['Original ETA', eta[0]],
          ['Updated ETA', eta[1]],
          ['Time saved', '45', 'min'],
        ]) +
        '<button class="m-check-toggle" data-check="' +
        (review ? 0 : 1) +
        '" aria-expanded="' +
        review +
        '">Driver and vehicle checks <span>' +
        (review ? '−' : '+') +
        '</span></button>' +
        (review
          ? '<div class="m-review"><p>✓ Driving time within limit</p><p>✓ Vehicle available for this trip</p></div>'
          : '') +
        '<button class="control m-apply" data-apply="' +
        (accepted ? -1 : route) +
        '">' +
        (accepted ? 'Undo route selection' : 'Use ' + labels[route].toLowerCase()) +
        '</button>'
    }
    return {
      steps: ['Traffic delay', 'Recommended route', 'Safety checks'],
      select(i) {
        route = i ? 1 : 0
        review = i === 2
        draw()
      },
      action(k, i) {
        if (k === 'check') review = !!i
        else if (k === 'route') {
          route = i
          review = false
        } else chosen = i < 0 ? null : i
        draw()
        return review ? 2 : route
      },
    }
  }
  function complianceScene(api) {
    const { controls, aside, summary } = api
    const vehicles = [
      {
        id: 1829,
        path: 1,
        t: 0.693,
        status: 'Stopped',
        location: 'Industrial Area',
        km: 67787,
        at: '16:21:50',
        speed: 0,
        issue: 2,
        notes: [
          'Emissions are in the expected range for this vehicle.',
          'No open vehicle safety alerts.',
          'The driver is approaching the daily limit. Review the hours log before dispatch.',
        ],
      },
      {
        id: 5742,
        path: 6,
        t: 0.334,
        status: 'Moving',
        location: 'Ring Road',
        km: 41526,
        at: '16:22:11',
        speed: 36,
        issue: 1,
        notes: [
          'Emissions are within the fleet target.',
          'Water detected in the fuel. Check the filter at the next stop.',
          'Driving time is within the daily limit.',
        ],
      },
      {
        id: 2264,
        path: 2,
        t: 0.637,
        status: 'Moving',
        location: 'Union Yard',
        km: 59812,
        at: '16:22:43',
        speed: 42,
        issue: -1,
        notes: [
          'Recent emissions remain within the expected range.',
          'No open vehicle safety alerts.',
          'Driving time is within the daily limit.',
        ],
      },
    ]
    const roads = api.map(6),
      labels = ['Emission readings', 'Vehicle safety', 'Operating hours']
    let vehicle = 0,
      check = 2
    function draw() {
      const v = vehicles[vehicle]
      controls.innerHTML =
        '<span class="m-filter muted">North fleet</span>' +
        segment(
          'vehicle',
          vehicles.map((x) => 'VH ' + x.id),
          vehicle,
        )
      statStrip(summary, [
        ['Vehicle', v.id],
        ['Status', v.status],
        ['Speed', v.speed + ' km/h'],
        ['Odometer', unit(v.km) + ' km'],
        ['Last update', v.at],
      ])
      const tr = roads[v.path],
        [x, y] = tr.at(v.t)
      const zone =
        '<ellipse cx="' +
        x +
        '" cy="' +
        y +
        '" rx="80" ry="64" stroke="#ec3d86" fill="#fc579c2b" stroke-width="1.5"/>'
      const buttons = join(vehicles, (a, i) =>
        pin(roads[a.path], a.t, 'vehicle', i, 'Vehicle ' + a.id, i + 1, vehicle === i),
      )
      api.layer(
        zone + stroke(tr, colors[1], 7, 0.05, v.t),
        buttons,
        keys([
          ['Vehicle route', colors[1]],
          ['Selected area', colors[0]],
        ]),
        '<b>Vehicle ' + v.id + '</b><span>' + v.location + '</span><span>' + v.status + '</span>',
      )
      aside.innerHTML =
        heading('Operating checks', 'DIESEL · BS VI') +
        '<div class="m-record"><span class="m-label">Fleet record · ' +
        v.id +
        '</span><h4>' +
        v.location +
        '</h4></div>' +
        '<div class="m-list m-checks">' +
        join(
          labels,
          (s, i) =>
            '<button class="m-row" data-check="' +
            i +
            '" ' +
            pressed(i === check) +
            '><span>' +
            s +
            '</span><span class="m-status ' +
            (i === v.issue ? 'm-issue' : '') +
            '">' +
            (i === v.issue ? 'Review' : 'In range') +
            '</span></button>',
        ) +
        '</div>' +
        '<div class="m-note" aria-live="polite"><b>' +
        labels[check] +
        '</b><p>' +
        v.notes[check] +
        '</p></div>'
    }
    function choose(i) {
      vehicle = i
      check = Math.max(0, vehicles[i].issue)
      draw()
    }
    return {
      steps: ['Operating hours', 'Safety alert', 'Emissions'],
      select: choose,
      action(k, i) {
        if (k === 'vehicle') choose(i)
        else {
          check = i
          draw()
        }
        return vehicle
      },
    }
  }

  window.RavityWalkthroughs.register('maps', (surface, key, { dashboard, interact }) => {
    const isFleet = ['fleet-overview', 'real-time-compliance', 'self-managed-fleet'].includes(key)
    const [section, title, make] = {
      'road-condition': ['Engineering acceleration', 'Road condition', roadScene],
      'road-analysis': ['Vehicle engineering', 'Road condition', roadScene],
      'self-managed-fleet': ['Fleet management', 'Self-managed fleet', routingScene],
      'real-time-compliance': ['Compliance & sustainability', 'Real-time compliance', complianceScene],
      'fleet-overview': ['Fleet optimization', 'Fleet overview', fleetScene],
      'traffic-patterns': ['Data monetization', 'Traffic patterns', trafficScene],
      emissions: ['Compliance & sustainability', 'Emission analytics', emissionScene],
    }[key]
    const { body, controls, resize, destroy, root } = dashboard({ section, title, css })
    body.style.gridTemplateColumns = '596px 304px'
    body.style.gridTemplateRows = isFleet ? '82px 412px' : '322px 172px'
    body.innerHTML =
      (isFleet ? '<div class="metrics" style="grid-column:1/-1"></div>' : '') +
      '<div class="m-geo" role="group" aria-label="Interactive route map"><div class="m-world"><canvas aria-hidden="true"></canvas><svg aria-hidden="true" class="m-road" viewBox="0 0 930 516" preserveAspectRatio="none" fill="none" stroke-linecap="round" stroke-linejoin="round"></svg><div class="m-pins"></div></div><div class="m-keys"></div><div class="m-flag" aria-live="polite"></div><div class="m-zooms"><button type="button" data-zoom="1" aria-label="Zoom in">+</button><button type="button" data-zoom="-1" aria-label="Zoom out">−</button></div></div><div class="panel m-aside"></div>' +
      (isFleet ? '' : '<div class="panel m-chart"></div>')
    const get = (s) => body.querySelector(s)
    const world = get('.m-world'),
      canvas = get('canvas'),
      pins = get('.m-pins'),
      geo = get('.m-geo')
    let currentMap = -1,
      tracks,
      zoom = 1,
      center = [0.5, 0.5],
      drag = null
    function transform() {
      const limit = 0.5 / zoom
      center = center.map((v) => clamp(v, limit, 1 - limit))
      const x = clamp(0.5 - center[0] * zoom, 1 - zoom, 0),
        y = clamp(0.5 - center[1] * zoom, 1 - zoom, 0)
      world.style.transform = 'translate(' + x * 100 + '%,' + y * 100 + '%) scale(' + zoom + ')'
      world.style.setProperty('--inverse', 1 / zoom)
      world.style.touchAction = zoom === 1 ? 'auto' : 'none'
      world.style.cursor = zoom === 1 ? 'auto' : 'grab'
      get('[data-zoom="1"]').disabled = zoom >= 2.5
      get('[data-zoom="-1"]').disabled = zoom <= 1
    }
    function recenter() {
      const selected = pins.querySelector('[aria-pressed=true]')
      center = selected
        ? [parseFloat(selected.style.left) / 100, parseFloat(selected.style.top) / 100]
        : [0.5, 0.5]
      transform()
    }
    const api = {
      controls,
      aside: get('.m-aside'),
      chart: get('.m-chart'),
      summary: get('.metrics'),
      map(variant) {
        if (variant !== currentMap) {
          tracks = paintCity(canvas, variant)
          currentMap = variant
          zoom = 1
        }
        return tracks
      },
      layer(paths, buttons, legend, flag) {
        get('.m-road').innerHTML = paths + '<g class="m-dot"></g>'
        pins.innerHTML = buttons
        get('.m-keys').innerHTML = legend
        get('.m-flag').innerHTML = flag
        recenter()
      },
      locate(track, t, col = '#3d6277') {
        const [x, y, angle] = track.at(t)
        get('.m-dot').innerHTML =
          '<g transform="translate(' +
          x +
          ' ' +
          y +
          ')"><circle fill="' +
          col +
          '" stroke="white" stroke-width="3" r="13"/><path d="M7 0L-6 -6L-3 0L-6 6Z" transform="rotate(' +
          (angle * 180) / pi +
          ')" fill="white"/></g>'
      },
    }
    const view = make(api, key)
    const events = new AbortController()
    const on = (el, name, fn) => el.addEventListener(name, fn, { signal: events.signal })
    function change(field, value) {
      const button = root.activeElement
      const focused = button?.getAttribute('data-' + field)
      const inside = button?.closest('.m-pins,.m-aside,.m-chart') || controls
      const step = view.action(field, value)
      if (step == null) interact()
      else interact(step)
      if (focused != null && !button.isConnected)
        (
          inside.querySelector('[data-' + field + '="' + focused + '"]') ||
          inside.querySelector('[data-' + field + ']')
        )?.focus({ preventScroll: true })
    }
    function action(e) {
      const el = e.target.closest('button,[data-route]')
      if (!el) return
      const [field, value] = Object.entries(el.dataset)[0] || []
      if (field === 'zoom') {
        interact()
        zoom = clamp(zoom + Number(value) * 0.5, 1, 2.5)
        recenter()
        return
      }
      if (field) change(field, Number(value))
    }
    on(body, 'click', action)
    on(controls, 'click', action)
    on(controls, 'change', (e) => {
      if (e.target.matches('select')) change('filter', Number(e.target.value))
    })
    on(body, 'input', (e) => {
      if (e.target.matches('input[type=range]')) {
        interact()
        view.scrub(Number(e.target.value) / 1000)
      }
    })
    on(world, 'pointerdown', (e) => {
      if (zoom === 1 || e.target.closest('button,[data-route]')) return
      interact()
      drag = [e.clientX, e.clientY, ...center]
      world.setPointerCapture(e.pointerId)
      world.style.transition = 'none'
    })
    on(world, 'pointermove', (e) => {
      if (!drag) return
      const box = geo.getBoundingClientRect(),
        limit = 0.5 / zoom
      center = [
        clamp(drag[2] - (e.clientX - drag[0]) / box.width / zoom, limit, 1 - limit),
        clamp(drag[3] - (e.clientY - drag[1]) / box.height / zoom, limit, 1 - limit),
      ]
      transform()
    })
    on(world, 'lostpointercapture', () => {
      drag = null
      world.style.transition = ''
    })
    on(pins, 'focusin', (e) => {
      if (zoom > 1 && e.target.matches(':focus-visible')) {
        center = [parseFloat(e.target.style.left) / 100, parseFloat(e.target.style.top) / 100]
        transform()
      }
    })
    return {
      steps: view.steps,
      select(i) {
        view.select(i)
      },
      resize,
      destroy() {
        events.abort()
        canvas.width = canvas.height = 0
        destroy()
      },
    }
  })
})()
