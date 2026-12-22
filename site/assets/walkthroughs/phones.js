;(() => {
  const icons = {
    plus: 'M4 12h16M12 4v16',
    minus: 'M4 12h16',
    back: 'M20 12H4m7-7-7 7 7 7',
    ok: 'M4 12l5 5 11-11',
    settings:
      'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0m8 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',

    bell: 'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3ZM9.5 20Q12 23 14.5 20',
    car: 'M3 10l2.4-5q.4-.9 1.4-.9h10.4q1 0 1.4.9l2.4 5m-19 0h20v8H2zM3 18v2h3v-2m12 0v2h3v-2M5 14h2m10 0h2M1 8h2m18 0h2',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-7 16-7 16 0',
    chart: 'M4 20V9m5 11V4m6 16V13m5 7V8',
    arrow: 'M4 12h16m-7-7 7 7-7 7',
    next: 'm9 6 6 6-6 6',
    down: 'm6 9 6 6 6-6',
    filter:
      'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0m8 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
    lock: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
    unlock: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0m-4 8v2',
    light: 'M15 5q8 0 8 7t-8 7H11V5ZM2 7h5M1 12h6M2 17h5',
    fan: 'M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM10 10C5 1 17 0 16 5l-2 5m0 0c9-5 10 7 5 6l-5-2m0 0c5 9-7 10-6 5l2-5m0 0C1 19 0 7 5 8l5 2',
    locate:
      'M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM12 2v3M2 12h3M12 19v3M19 12h3',
    map: 'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15',
    gauge: 'M3.5 17a9 9 0 1 1 17 0ZM12 14l5-6M6 12h1m5-5v1m5 4h1',
    close: 'M5 5l14 14M5 19 19 5',
    plane: 'M3 10l18-7-7 18-3-8z',
    layers: 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
    gas: 'M3 21h13M5 20V3h10v17M5 11h10m0 2h2q2 0 2 2v2q0 3 3 1V8l-3-4M21 9h-2V6',
    wrench: 'M14 4a5 5 0 0 0-1 6L3 19l2 2 10-9a5 5 0 0 0 6-6l-4 3-3-3 3-4a5 5 0 0 0-3 2Z',
  }
  const i = (name, size = 22, w = 1.65) =>
    `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`
  const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const each = (arr, fn) => arr.map(fn).join('')
  function status() {
    return `<div class="status"><span>9:41</span><div class="island"></div><svg viewBox="0 0 82 18" fill="currentColor">
${rep(4, (n) => `<rect x="${n * 5}" y="${12 - n * 3.5}" width="3.7" height="${4 + n * 3.5}" rx="1.2"/>`)}
<path d="M26 6q10-10 20 0l-2.8 2.8q-7.2-7.2-14.4 0Zm4 4q6-6 12 0l-2.6 2.6q-3.4-3.4-6.8 0Zm3.8 4q2.2-2.2 4.4 0L36 16.4Z"/>
<rect x="52" y="2" width="25" height="14" rx="4" fill="none" stroke="currentColor" opacity=".6"/><rect x="54" y="4" width="21" height="10" rx="2.4"/><path d="M79 6q4 3 0 6Z" opacity=".75"/></svg></div>`
  }
  function device(content, theme, params) {
    const [x, y, scale, z, yaw, pitch = 5] = params
    return `<div class="phone" style="--x:${x};--y:${y};--z:${z}deg;--sx:${Math.cos((yaw * Math.PI) / 180)};--shear:${Math.sin((yaw * Math.PI) / 180) * Math.sin((pitch * Math.PI) / 180)};--offset:${-Math.sin((yaw * Math.PI) / 180) * 28}px;--s:${scale}">
 <div class="device">
 <div class="rim depth"></div>
 ${each(
   [
     ['left', 163, 39],
     ['left', 238, 67],
     ['left', 322, 67],
     ['right', 272, 106],
   ],
   ([side, y, h]) => `<div class="side ${side}" style="top:${y}px;height:${h}px"></div>`,
 )}
 <div class="rim iron"></div><div class="glass"></div><div class="display ${theme}">${status()}${content}<div class="handle"></div></div>
 <div class="reflection"></div><div class="speaker"></div></div></div>`
  }

  const routeMini = `<svg viewBox="0 0 57 51"><path d="M0 0H57V51H0Z" fill="#152a43"/><g fill="none" stroke="#384658" stroke-width="2.5"><path d="M6-3 29 57m0-60 8 23 23-5M-4 24 59 1M-2 10 32-3M-3 39 19 30 57 26M5 57 21 44 60 39M39 17 48 55"/></g><path d="M-1-2Q45 30 38 59" stroke="#5c7390" stroke-width="3" fill="none"/><circle cx="29" cy="25" r="14" fill="#ff3d8e44" stroke="#ff3d8e" stroke-dasharray="3 2"/><circle cx="29" cy="25" r="4.5" stroke="white" stroke-width="1.7" fill="#ff3d8e"/></svg>`
  function dial(data, id) {
    const center = [157, 147]
    const polar = (r, p) => {
      let a = ((145 + p * 250) * Math.PI) / 180
      return [center[0] + Math.cos(a) * r, center[1] + Math.sin(a) * r]
    }
    const arc = (r, p) =>
      'M' +
      polar(r, 0).join(' ') +
      ' A' +
      r +
      ' ' +
      r +
      ' 0 ' +
      (p > 0.72 ? 1 : 0) +
      ' 1 ' +
      polar(r, p).join(' ')
    return `<div class="dial"><svg class="face" width="314" height="240" viewBox="0 0 314 240" fill="none">
 <defs><linearGradient id="hot-${id}"><stop stop-color="#ff80b5"/><stop offset=".54" stop-color="#ff529a"/><stop offset="1" stop-color="#f02077"/></linearGradient></defs>
 <path d="${arc(121, 1)}" stroke="#dbe0e5" stroke-width="8"/>
 <path style="stroke-dashoffset:${100 - data.score}" class="dial-fill" pathLength="100" stroke-dasharray="100" d="${arc(121, 1)}" stroke="url(#hot-${id})" stroke-width="8"/>
 ${rep(101, (n) => `<path d="M${polar(130, n / 100).join(' ')}L${polar(n % 10 ? 134 : 139, n / 100).join(' ')}" stroke="${n % 10 ? '#8594a7' : '#101f32'}" stroke-width="${n % 10 ? 0.85 : 1.3}"/>`)}
 <circle style="transform:rotate(${data.score * 2.5}deg)" class="needle" cx="${polar(121, 0)[0]}" cy="${polar(121, 0)[1]}" r="7" stroke="#ffffff" stroke-width="2.5" fill="#ff3d8e"/>
 <text x="47" y="239" font-size="11" fill="#617997">0</text><text x="249" y="239" font-size="11" fill="#617997">100</text></svg>
 <div class="dial-label"><strong>${data.score}</strong><span class="caption">Driving score</span><i>${i('arrow', 16)} <span>${data.delta}</span></i></div></div>`
  }
  const river = 'M-40 448C50 401 31 373 132 335S186 275 235 253C289 229 345 276 440 159'
  const route =
    'M70 323 130 303Q145 298 146 292L164 230Q166 222 175 220L227 207Q236 205 239 194L253 155 284 162'
  const backbone = [
    'M-20 208 34 183Q46 178 57 182L165 217Q170 219 186 212L229 200Q239 198 243 207L268 273Q274 289 290 293L430 333',
    'M117 10 108 111Q106 137 136 169L159 194Q171 207 165 228L141 310Q137 324 142 345L202 491',
    'M-6 342 130 297Q142 293 169 302L230 325Q247 331 259 320L277 302Q293 283 321 276L428 253',
    'M298 22 255 153 239 195Q235 205 245 225L273 290 265 340Q262 366 281 393L334 480',
    'M-5 134 62 140Q78 142 87 133L98 121Q106 111 124 112L177 120Q213 124 250 147L266 156 312 170Q345 180 407 149',
    'M53 105 112 116 178 128Q212 137 253 155L320 173',
    'M324 72 322 183Q324 204 312 225L280 278Q265 299 264 312L261 357 237 451',
    'M394 112 357 131Q345 139 346 162L347 224 330 271Q318 308 344 337L378 379 417 383',
    'M7 21 106 63 214 99Q231 104 255 117L376 124 412 118',
  ]
  const minor = [
    'M61 47 41 145 53 181 70 247 98 316',
    'M222 34 215 104 192 154 173 225 160 265 145 298',
    'M133 112 119 151 97 212 63 232 68 290 70 324',
    'M54 184 28 252 32 301 39 337 63 384 92 452',
    'M138 88 134 116 151 171 170 187 193 193 223 182 231 149',
    'M205 141 218 175 212 209 233 254 249 302 236 326 216 366 225 415',
    'M-14 277 41 256 78 251 153 272 209 291 268 279',
    'M-18 383 59 355 137 337 206 360 261 365 322 400 402 433',
    'M3 81 115 97 197 114 249 111 315 71 372 52',
    'M106 212 165 227 238 207 292 207 343 189 431 204',
    'M86 284 153 262 205 269 256 260 313 225 379 217 399 185',
    'M200 443 264 403 309 366 348 326 402 284',
    'M242 203 286 210 303 226 326 272 333 304 345 357 371 397',
    'M161 89 177 75 196 132 193 160 247 174 320 200 385 149',
  ]
  const blocks = [
    [-40, -20, 177, 174, 8],
    [125, -20, 187, 143, 17],
    [255, -25, 220, 193, 8],
    [-32, 140, 105, 208, -19],
    [76, 125, 119, 194, 18],
    [177, 119, 84, 164, -16],
    [250, 151, 168, 104, 13],
    [-11, 341, 184, 175, 17],
    [167, 302, 128, 172, -25],
    [290, 275, 171, 227, 8],
  ]
  const parks = [
    'M10 80 52 87 49 129 12 125Z',
    'M136 115 194 128 182 164 156 161 142 142Z',
    'M36 257 71 245 85 285 50 299Z',
    'M293 106 322 108 319 152 279 141Z',
    'M278 369 299 347 334 366 333 391 295 390Z',
    'M378 273 398 268 413 314 361 301Z',
    'M171 306 192 269 217 275 220 311 201 316Z',
  ]
  function cartography(state) {
    const c = {
      paper: '#e2e8ef',
      building: '#dadfe5',
      minor: '#f9fafc',
      major: '#ffffff',
      avenue: '#fcfcfd',
      casing: '#cad1d9',
      water: '#b7ced7',
      bank: '#abc1c9',
      park: '#cedacb',
      tree: '#a9e9e5',
      type: '#607997',
    }
    let seed = 175
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const layers = each(blocks, ([x, y, w, h, a], id) => {
      let draw = ''
      for (let j = 0; j < h; j += 23)
        for (let k = 0; k < w; k += 31) {
          if (rand() < 0.08) continue
          let split = Math.round(5 + rand() * 13)
          draw +=
            '<rect x="' +
            k +
            '" y="' +
            j +
            '" width="' +
            split +
            '" height="17" rx="1"/><rect x="' +
            (k + split + 2) +
            '" y="' +
            (j + 1) +
            '" width="' +
            (26 - split) +
            '" height="' +
            Math.round(8 + rand() * 8) +
            '" rx=".9"/>'
        }
      return `<g transform="translate(${x},${y}) rotate(${a},${w / 2},${h / 2})"><rect x="-2" y="-2" width="${w + 10}" height="${h + 4}" fill="${c.minor}"/><g fill="${c.paper}"><rect x="0" y="0" width="${w}" height="${h}"/></g><g fill="${c.building}">${draw}</g><path stroke="${c.minor}" stroke-width="1.5" d="${rep(Math.ceil(h / 23), (n) => 'M0 ' + (n * 23 - 2) + 'h' + w)}${rep(Math.ceil(w / 31), (n) => 'M' + (n * 31 - 2) + ' 0v' + h)}"/></g>`
    })
    const path = (d, s, width, opts = '') =>
      `<path fill="none" stroke="${s}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${opts}/>`
    const labels = [
      ['GREEN', 164, 163],
      ['PARK', 164, 176],
      ['RIVERSIDE', 312, 333],
      ['BRIDGE RD', 54, 272, -18],
      ['EAST BANK', 340, 119],
    ]
    const pins = locationPins(state)
    return `<div class="city ${state.zoom ? 'zoomed' : ''} ${state.layer ? 'night' : ''}"><svg class="streets" data-fixed aria-hidden="true" viewBox="0 0 392 435" width="392" height="435">
 <rect width="392" height="435" fill="${c.paper}"/>${layers}
 ${each(parks, (d) => '<path fill="' + c.park + '" d="' + d + '"/>')}
 ${each(minor, (d) => path(d, c.minor, 2.8))}
 ${path(river, c.bank, 21)}${path(river, c.water, 17)}
 ${each(backbone, (d) => path(d, c.casing, 6))}
 ${each(backbone, (d) => path(d, c.avenue, 4.4))}
 ${path(route, c.casing, 6)}${path(route, c.avenue, 4.2)}
 ${each(labels, ([word, x, y, a = 0]) => `<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" fill="${c.type}" stroke="${c.paper}" stroke-width="2" paint-order="stroke" font-family="Inter" letter-spacing="1" font-weight="540" font-size="10" text-anchor="middle">${word}</text>`)}
 </svg><svg class="tracking" viewBox="0 0 392 435" width="392" height="435">${pins}</svg></div>`
  }
  // The light contours are traced in the Swift artwork's local coordinates.
  const lightPaths =
    'M561 313 Q584 321 621 313 L627 334 Q610 342 576 341 M718 251 Q721 261 717 279 M617 193 L627 189'
  const lamps = `<svg viewBox="0 0 786 560" class="lamps" fill="none" stroke="#ff1476" stroke-linecap="round">
 <path class="cast" d="${lightPaths}" stroke-width="28"/>
 <path class="hot" d="${lightPaths}" stroke-width="13"/>
 <path d="${lightPaths}" stroke="#ffd1af" stroke-width="5"/>
 </svg>`

  const css = `*{box-sizing:border-box}
.viewport{margin:0;background:#cdd3db;color:#0d1a29;font:400 16px/1.35 Inter,sans-serif;letter-spacing:-.022em}
h1,h2,h3,h4,p,figure,ul{margin:0}
svg,img{display:block}
.viewport{position:relative;width:100%;height:100%;overflow:hidden;pointer-events:auto;user-select:none}.stage{position:absolute!important;left:0;top:0;transform-origin:0 0;height:1024px;width:1536px;overflow:hidden}
.city,.stage,.device,.display{position:relative}
.stage{isolation:isolate;--accent:#ff3d8e;background:radial-gradient(ellipse 66% 66% at 30% 7%,#fcfcfd7a,transparent),linear-gradient(129deg,#edf1f5 0%,#e1e5e9 35%,#cad1d9 66%,#e7ebf1 97%)}
.stage:before,.stage:after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none}
.stage:before{background:linear-gradient(132deg,transparent 0 24%,#ffffff44 33%,transparent 43% 62%,#54698318 78%,transparent 90%)}
.stage:after{background:linear-gradient(15deg,#ffffff44,transparent 35%)}
.phone{position:absolute;width:420px;height:872px;left:calc(var(--x) * 1px - 210px);top:calc(var(--y) * 1px - 436px)}
.device{width:100%;height:100%;transform:rotate(var(--z)) scale(var(--s)) matrix(var(--sx),var(--shear),0,.998,0,0);border-radius:69px}
.rim,.glass,.display,.reflection,.side,.island,.speaker{position:absolute}
.rim{inset:0;border-radius:69px;background:linear-gradient(178deg,#2e3a49,#e1e5ea 1%,#51657e 2%,#bac3cd 4%,#d6dbe1 6%,#4c6078 8%,#abb6c3 10%,#dbe0e5 40%,#9aa6b6 72%,#c8cfd8 89%,#68819f 92%,#d9dde3 94%,#5c7491 96%,#122338 98%,#b9c2cc 99%,#576d88)}
.rim:before{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(transparent 9%,#00000066 9% 9.4%,transparent 9.4% 90.5%,#00000066 90.5% 90.9%,transparent 90.9%)}
.rim.iron{background:linear-gradient(125deg,#7d8da1 1%,#3f4f63 4%,#f9fafc 8%,#7087a4 12%,#ced4db 31%,#52667f 55%,#d3d8df 68%,#5e7693 92%,#d5dae1 96%,#627b99 98%,#172e4a 99%);border:1px solid #00000066;box-shadow:inset 0 0 0 1px #ffffff8a,0 0 0 1px #4f637c}
.glass{inset:4px;border-radius:65px;background:linear-gradient(158deg,#3f4f62 0%,#09131e 4%,#08101a 19%,#08101a 88%,#0c1725 99%);box-shadow:0 0 0 .9px #0b1521, inset 0 0 0 .8px #ffffff24;isolation:isolate}
.display{inset:14px;border-radius:55px;overflow:hidden;isolation:isolate;background:var(--paper);color:var(--ink);--paper:#f7f9fb;--ink:#0c1827;--muted:#556a84;--stroke:#d8dde3;--tint:#e9edf2;--detail:#d21a67}
.display.dark{--paper:#0b1724;--ink:#f4f6f9;--muted:#9aa6b6;--stroke:#ffffff21;--tint:#13263d;--detail:#ff529a}
.reflection{inset:4px;border-radius:65px;pointer-events:none;isolation:isolate;background:linear-gradient(121deg,#ffffff17 0%,#ffffff07 19%,#ffffff00 29%,transparent 70%,#ffffff06 97%)}
.side{width:5.4px;background:linear-gradient(90deg,#8695a8,#e8ecf2 26%,#6e86a3 90%);border:.85px solid #2c38468a;border-radius:4px;box-shadow:1px 0 1px #00000055;isolation:isolate}
.left{left:-3px}.right{right:-3px}
.speaker{top:5px;left:179px;width:63px;height:3.5px;border-radius:4px;background:#08101a;box-shadow:0 .5px 1px #ffffff25;isolation:isolate}
.island{top:9px;left:50%;transform:translateX(-50%);width:111px;height:31px;border-radius:22px;background:#08101a;z-index:5}
.island:after{content:'';position:absolute;right:9px;top:8px;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 45% 46%,#233868 0%,#131b34 21%,#080b16 49%,#0d1a2a 62%,#08101a 72%)}
.phone:before,.phone:after{content:'';position:absolute;inset:0;z-index:-1;background:#0b1521;border-radius:70px;transform:translate(29px,46px) rotate(var(--z)) scale(var(--s));filter:blur(34px);opacity:.29}
.phone:after{transform:translate(8px,18px) rotate(var(--z)) scale(var(--s));filter:blur(12px);opacity:.31}
.status{height:50px;display:flex;align-items:center;justify-content:space-between;padding:0 32px 0 44px;font-size:16px;letter-spacing:-.035em;font-weight:630;position:relative;z-index:4}
.status svg{width:76px;height:18px}
.handle{position:absolute;bottom:8px;left:50%;width:126px;height:4.5px;transform:translateX(-50%);border-radius:3px;background:var(--ink);z-index:4}
.top{display:flex;align-items:center;height:59px;padding:0 23px;justify-content:space-between;position:relative;z-index:3}
.brand{display:flex;gap:7px;align-items:center;font-size:24px;line-height:1;font-weight:590;letter-spacing:-.055em}
.brand img{width:25px;height:24px;object-fit:contain}
.dark .brand img{filter:brightness(0) invert(1)}
.round{height:38px;width:38px;border-radius:50%;display:grid;place-items:center;background:var(--tint);position:relative}
.round.notice:after{content:'';position:absolute;width:7px;height:7px;right:7px;top:7px;background:var(--accent);border:2px solid var(--tint);border-radius:50%}
.top-aux{display:flex;gap:10px;align-items:center}
.mono{font:400 11.5px/1.1 Plex,monospace;text-transform:uppercase;letter-spacing:.07em}
h1{font-size:34px;line-height:1.08;letter-spacing:-.055em;font-weight:480}
h2{font-size:22px;line-height:1.18;letter-spacing:-.04em;font-weight:530}
h3{font-size:17px;line-height:1.2;letter-spacing:-.025em;font-weight:550}
h4{font-size:14px;font-weight:550;line-height:1.15;letter-spacing:-.015em}
.muted{color:var(--muted)}
.row{display:flex;align-items:center;justify-content:space-between}
.pad{padding-inline:24px}
.grid{display:grid;grid-template-columns:repeat(var(--n),1fr)}
.accent{color:var(--detail)}
.caption{font-size:13px;line-height:1.35;color:var(--muted);font-weight:440;letter-spacing:-.01em}
.nav{position:absolute;bottom:0;left:0;right:0;background:var(--paper);height:85px;border-top:1px solid var(--stroke);padding:12px 9px 20px;display:grid;grid-template-columns:repeat(4,1fr);z-index:2}
.nav button{display:flex;align-items:center;flex-direction:column;gap:5px;color:var(--muted);font-weight:480;font-size:11px;letter-spacing:-.015em}
.nav .current{color:var(--detail);font-weight:600}
.nav svg{height:24px}
.nav .current svg{stroke-width:1.95}

.head{margin:17px 24px 0}
.head p{margin-top:9px;display:flex;align-items:center;gap:7px;font-size:14px}
.head p:before,.status-dot{content:'';display:inline-block;border-radius:100%;width:7px;height:7px;background:var(--accent);flex:none}
.head p.good:before{background:#6ddbd3}
.controls-bg{position:absolute;inset:0;background:radial-gradient(ellipse 85% 34% at 62% 31%,#485a71,#152942 60%,#0b1724 99%);z-index:-1}
.vehicle{height:215px;display:grid;place-items:center;position:relative;margin-top:11px}
.vehicle img{width:392px;position:absolute;top:-16px;}
.vehicle:before{content:'';position:absolute;left:45px;top:123px;width:306px;height:71px;border-radius:60%;background:#000000bb;filter:blur(13px);transform:rotate(9deg)}
.vitals{margin:0 24px 19px}
.vitals b{font-weight:480;font-size:30px;letter-spacing:-.035em}
.vitals b small{font-size:18px;font-weight:430}
.vitals .caption{margin-top:1px}
.vitals > div{border-left:1px solid var(--stroke);padding-left:18px}
.vitals > div:first-child{border:none;padding:0}
.quick{margin:23px 8px 22px;display:grid;grid-template-columns:repeat(4,1fr)}
.quick>button{display:grid;justify-items:center;font-size:12px;font-weight:480;letter-spacing:0;gap:9px}
.quick .round{width:55px;height:55px;border:1px solid #ffffff19;background:linear-gradient(160deg,#1a3352,#102034)}
.quick .round.on {color:#0c1827;background:#f4f6f9}
.listline{border-top:1px solid var(--stroke);padding:15px 0;display:flex;align-items:center;gap:13px}
.listline h4{font-size:16px;font-weight:500;letter-spacing:-.024em}
.listline .caption{margin-top:5px}
.listline>svg:last-child{margin-left:auto;color:var(--muted)}
.listline small{margin-left:auto;display:flex;align-items:center;gap:5px}
.mini-geo{width:57px;height:51px;border-radius:9px;background:linear-gradient(128deg,#2e3947,#13263c);overflow:hidden}
.mini-geo svg{height:100%;width:100%}
.rail{width:24px;display:grid;justify-items:center}
.period{display:grid;grid-template-columns:repeat(3,1fr);background:var(--tint);box-shadow:inset 0 1px 1px #00000004;border-radius:11px;margin:20px 24px 0;height:39px;align-items:center;padding:3px}
.period button{display:grid;place-items:center;height:100%;font-size:13px;letter-spacing:-.016em;font-weight:500;color:var(--muted)}
.period .sel{color:var(--ink);background:#ffffff;box-shadow:0 1px 3px #00000011,0 0 0 1px #00000007;border-radius:8px}
.dial{height:268px;position:relative;display:grid;justify-items:center}
.dial .face{position:absolute;top:11px}
.dial .dial-label{position:absolute;top:91px;text-align:center}
.dial strong{font-size:76px;letter-spacing:-.07em;line-height:1.02;font-weight:410;display:block;margin-left:-3px}
.dial .dial-label .caption{display:block;margin:5px 0 14px;font-size:14px}
.dial .dial-label i{font-size:13px;font-style:normal;color:var(--detail);display:inline-flex;align-items:center;gap:5px}
.dial .dial-label i svg{transform:rotate(-45deg)}
.score-range{margin:0 24px;border-bottom:1px solid var(--stroke);padding:5px 4px 21px;text-align:center}
.score-range b{display:block;font-size:22px;letter-spacing:-.038em;font-weight:500;margin-bottom:3px}
.score-range > div{border-left:1px solid var(--stroke)}
.score-range > div:first-child{border:none}
.behavior{margin-top:23px}
.behavior .row{margin-bottom:15px}
.behavior .stat{display:grid;grid-template-columns:105px 1fr 28px;align-items:center;gap:12px;font-size:14px;margin-top:17px}
.behavior .stat>div{height:6px;border-radius:2px;background:var(--tint)}
.behavior .stat i{display:block;height:100%;border-radius:2px;background:var(--ink)}
.behavior .stat b{font-weight:570;text-align:right;font-variant-numeric:tabular-nums}
.city{position:absolute;inset:0 0 auto;overflow:hidden;z-index:0}
.map-fade{position:absolute;inset:0 0 auto;height:175px;background:linear-gradient(var(--paper),transparent);z-index:1}
.map-btn{background:var(--paper);box-shadow:0 2px 12px #00000011}
.sheet{position:absolute;top:393px;left:0;right:0;background:var(--paper);border-radius:27px 27px 0 0;box-shadow:0 -3px 23px #00000014;padding:13px 24px 0;z-index:2}
.grab{height:4px;width:37px;background:var(--muted);opacity:.38;border-radius:4px;margin:0 auto 21px}
.sheet h2{font-size:28px;font-weight:480;letter-spacing:-.048em}
.sheet h3{font-size:16px}
.sheet .caption{margin-top:4px}
.home-place{display:flex;align-items:center;border-top:1px solid var(--stroke);gap:12px;padding:20px 0}
.home-place>svg{color:var(--muted)}
.mini-car{height:48px;width:58px;display:grid;place-items:center}
.mini-car img{width:57px;filter:drop-shadow(-2px 4px 3px #00000022);transform:rotate(-19deg)}
.home-place{border:0;padding-block:25px}
.home-place>svg{margin-left:auto}
.limits{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--stroke);padding:22px 0}
.limits>div:first-child{display:flex;align-items:center;gap:15px}
.switch{display:flex;width:46px;height:26px;align-items:center;justify-content:flex-end;border-radius:24px;background:var(--accent);padding:3px}
.switch:after{content:'';height:20px;width:20px;border-radius:20px;background:#ffffff}
.map-quick{display:flex;gap:12px;margin:6px 0 21px}
.map-quick>button{height:51px;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:510;gap:10px;background:var(--tint);border-radius:14px;flex:1}
.map-quick>button:last-child{background:var(--ink);color:var(--paper)}
.sheet{bottom:84px}
.trend>.row>span:first-child{font-weight:500;font-size:16px}
.period-date{display:inline-flex;align-items:center;gap:6px;font-size:13px;border-radius:7px;padding:8px 10px 8px 12px;background:var(--tint)}
.score-line{display:flex;align-items:baseline;gap:8px;margin:10px 0 14px}
.score-line strong{font-size:68px;letter-spacing:-.068em;line-height:1.05;font-weight:440}
.score-line span{font-size:21px;color:var(--muted);letter-spacing:-.035em}
.score-line em{display:flex;align-items:center;gap:3px;color:var(--detail);font-size:16px;font-style:normal;font-weight:500;margin-left:8px}
.score-line em svg{transform:rotate(-45deg)}
.week-stats{margin:21px 24px 0;padding:18px 0;border-block:1px solid var(--stroke)}
.week-stats b{font-weight:480;font-size:24px;letter-spacing:-.034em}
.week-stats>div:not(:first-child){padding-left:8px}
.week-stats .caption{margin-top:3px}
.coach{display:flex;gap:16px;margin-top:19px}
.coach-symbol{display:grid;place-items:center;width:45px;height:45px;flex:none;border-radius:12px;background:#ff3d8e1e;color:#ff529a}
.coach h4{font-size:16px;font-weight:510}
.coach p{font-size:14px;color:#b9c2cd;margin-top:6px;line-height:1.5}
.insight{margin-top:19px}
.trend{margin-top:23px}
.vehicle{margin-top:5px}

.depth{transform:translate(var(--offset),2px)}
.viewport{text-align:left;white-space:normal;text-transform:none;text-indent:0;font-family:Inter,Arial,sans-serif;font-variant-numeric:tabular-nums}
.brand,.status,.head,.nav,.sheet h2,.sheet h3{font-variant-numeric:normal}
.brand{font-family:Urbanist,Inter,sans-serif;font-weight:700;letter-spacing:-.02em}
.period{position:relative;isolation:isolate}
.period i{position:absolute;z-index:-1;inset:3px auto 3px 3px;width:calc((100% - 6px)/3);box-shadow:0 1px 3px #00000011,0 0 0 1px #00000007;border-radius:8px;background:#ffffff}
.period .sel{box-shadow:none;background:none}
.dial .face{overflow:visible}
.dial-label{white-space:nowrap}
.dial strong,.score-line strong{font-variant-numeric:normal}
.dial .needle{transform-origin:157px 147px}
.behavior .stat i{transform-origin:left}
.vehicle .lamps{width:392px;position:absolute;top:-16px;overflow:visible}
.lamps .cast{filter:blur(10px)}
.lamps .hot{filter:blur(3px)}
.quick .round.active{background:#fe4a95;color:#0d1928}
.score-line em span{font:inherit;color:inherit;letter-spacing:inherit}
.trend .period-date b{font-weight:500}
.trend svg{overflow:visible}
.sheet .limits{padding:21px 0}

.display{overflow:clip}.score-range b{font-variant-numeric:normal}.dial strong{letter-spacing:-.05em}


:host{display:block;width:100%;height:100%;pointer-events:auto}
.viewport{font-variant-numeric:normal}
.content,.pane{position:absolute;inset:0}
.content{padding-top:50px;isolation:isolate}
.status,.handle,.map-fade,.speaker,.glass,.rim,.reflection,.controls-bg{pointer-events:none}
.top button{width:45px;height:45px}
button{border:0;background:none;padding:0;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button svg{flex:none}
button:focus-visible{outline:4px solid #ff73ad;outline-offset:2px;border-radius:8px}
button:active{opacity:.72}
button.round:hover,.quick button:hover .round{box-shadow:inset 0 0 0 2px var(--accent)}
button:where(.listline,.limits,.home-place,.insight,.nav button):hover{color:var(--detail)}
button.round[aria-pressed="true"]{background:var(--ink);color:var(--paper)}
button b{display:block;font-weight:535}
button .caption{display:block}
.controls-bg{background:radial-gradient(ellipse 95% 33% at 58% 31%,#cbd1d9,#e7ecf2 63%,var(--paper) 99%)}
.dark .controls-bg{background:radial-gradient(ellipse 85% 34% at 62% 31%,#485a71,#152942 60%,#0b1724 99%)}
.vehicle .lights{position:absolute;inset:0}
.vehicle .lamps,.vehicle img{left:0}
.vehicle img{pointer-events:none}
.quick{margin:14px 8px 12px}
.quick>button{padding-block:8px;font-size:13px;gap:7px}
.quick .round{color:white}
.quick .round.active{color:white;background:var(--detail)}
.quick .round.on{background:var(--ink);color:var(--paper)}
.quick button:hover .round{transform:translateY(-3px)}
.listline{width:100%;font-weight:520}
.listline .rail:has(.mini-geo){width:57px}
.listline .rail .mini-geo{display:grid;place-items:center}
.listline svg:last-child{width:auto}
.listline .mini-geo svg{width:57px}
.nav button{font-size:12px;padding:9px 0 13px;justify-content:center}
.nav{padding:0 6px 9px}
.nav button:hover{color:var(--detail)}
.dial strong{font-size:73px}
.period{height:50px;grid-template-columns:repeat(var(--choices),1fr);margin-top:14px}
.period i{width:calc((100% - 6px)/var(--choices));background:var(--paper)}
.period button{font-size:15px;text-align:center}
.period button:hover{color:var(--detail)}
.period .sel{font-weight:570}
.head.row h1{font-size:32px}
.behavior{margin-top:19px}
.behavior .stat{margin-top:15px}
.thermostat{height:82px;border-top:1px solid var(--stroke);font-size:14px}
.thermostat b{font-weight:490}
.thermostat strong{font-size:18px;font-weight:510;min-width:44px;text-align:center}
.thermostat .round{width:50px;height:50px}
.tracking{position:absolute;inset:0}
.city{transform-origin:200px 237px;pointer-events:none}
.city.zoomed{transform:scale(1.6)}
.city.night .streets{filter:invert(.91) hue-rotate(175deg)}
.light .brand img{filter:none}
.dark .brand img{filter:brightness(0) invert(1)}
.dark .location-page .map-fade{background:linear-gradient(#0c1826 8%,#0c1826bf 47%,transparent)}
.map-crop{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.map-fade{background:linear-gradient(#f7f9fb 8%,#f7f9fbc7 47%,transparent)}
.map-hit{position:absolute;top:113px;height:278px;left:0;right:0;cursor:zoom-in}
.map-hit[aria-pressed="true"]{cursor:zoom-out}
.location-page .top-aux .round{box-shadow:0 2px 8px #00000022}
.sheet{top:389px;padding:22px 24px 0}
.sheet h2{font-size:25px}
.home-place{width:100%;padding-block:16px}
.limits,.sheet .limits{width:100%;padding-block:15px}
.limits>span:first-child{display:flex;align-items:center;gap:14px}
.limits .caption{margin-top:4px}
.switch{justify-content:flex-start;background:#6c84a1;flex:none}
.limits[aria-pressed=true] .switch{background:var(--accent)}
.limits[aria-pressed=true] .switch:after{transform:translateX(20px)}
.sheet .period{margin:0;height:48px}
.map-quick{margin:15px 0 0}
.map-quick>button{height:53px}
.map-quick button:hover{box-shadow:0 0 0 2px var(--accent)}
.insight{width:100%;font-size:17px}
.coach b{font-size:16px}
.coach .advice{color:var(--muted);margin-top:7px;display:block;font-size:14px}
.coach-symbol{color:var(--detail)}
.trend{margin-top:19px}
.period-date{font-size:14px;min-height:42px}
.period-date:hover{color:var(--detail)}
.score-line{margin:6px 0 9px}
.score-line strong{font-size:64px}
.plot{position:relative}
.point-buttons{position:absolute;inset:0 11px 0 -8px;display:grid;grid-template-columns:repeat(7,1fr)}
.point{border-radius:6px}
.point:hover{background:#fb569b18}
.point[aria-pressed=true]{background:#ff3d8e17;box-shadow:inset 0 -2px 0 var(--detail)}
.week-stats{margin-top:13px}
.light .trend svg text{fill:#44566b}
.light .trend svg path[stroke-dasharray]{stroke:#0a131f2b}
.secondary{margin-top:36px}
.secondary .limits{min-height:98px}
.secondary .listline{min-height:86px}
.service-card{padding:24px;background:var(--tint);border-radius:20px;margin-bottom:26px}
.service-card>svg{color:var(--detail)}
.service-card strong{display:block;font-size:47px;font-weight:445;letter-spacing:-.06em;line-height:1.08;margin:22px 0 8px}
.service-card p{color:var(--muted)}
.service-card .meter{background:var(--stroke);border-radius:9px;height:8px;margin:29px 0 14px}
.service-card .meter:before{content:"";display:block;background:var(--accent);width:87.6%;height:100%;border-radius:inherit}
.service-card .row{font-size:14px;color:var(--muted)}
.service-card .row div:last-child{text-align:right}
.service-card b{display:block;color:var(--ink);font-size:17px;font-weight:520;margin-top:5px}
.coach-note{font-size:16px;line-height:1.5;margin-top:20px}
.compact .phone{--s:1.085!important;--z:0deg!important;--shear:0!important;--sx:1!important;--y:512!important}
.compact .quick button{font-size:14px}
.compact .nav button{font-size:13px}
@media (prefers-reduced-motion:no-preference){
 .quick .round,.switch,.switch:after,.lights,.period i,.city,.streets,.zone,.point,.route,.behavior .stat i,.dial-fill,.needle{transition:transform .28s ease,opacity .25s ease,background-color .2s ease,stroke-dashoffset .42s ease,width .28s ease,r .32s ease,filter .26s ease}
}

.compact .quick{margin:6px 4px 4px}
.compact .quick>button{padding-block:13px}
.compact .period button,.compact .period-date,.compact .top button,.compact .head button,.compact .map-quick button{position:relative}
.compact .period-date:after,.compact .top button:after,.compact .head button:after{content:'';position:absolute;inset:-7px 0}
.compact .top button,.compact .head button{width:50px;height:50px}
.compact .period{height:62px}
.compact .sheet .period{height:60px}
.compact .map-quick>button{height:62px}
.phone-picker{display:none}
.portrait .phone-picker{
 position:absolute;z-index:2;top:var(--picker-edge);left:50%;transform:translateX(-50%);
 display:flex;align-items:center;gap:3px;padding:3px;border-radius:24px;background:#0c172513;
 box-shadow:inset 0 0 0 1px #0a142007
}
.phone-picker button{
 display:flex;align-items:center;justify-content:center;gap:7px;min-width:102px;
 padding-inline:14px;height:34px;border-radius:20px;font-size:13px;white-space:nowrap;
 font-weight:490;letter-spacing:-.015em;color:#364455
}
.phone-picker button:before{content:'';width:8px;height:8px;border-radius:50%;background:#13253b;box-shadow:0 0 0 1px #00000022}
.phone-picker button:last-child:before{background:#f8f9fb;box-shadow:0 0 0 1px #8796a8}
.phone-picker button[aria-pressed=true]{background:white;color:#0a131f;box-shadow:0 1px 4px #00000022}
.phone-picker button:focus-visible{outline-width:2px;border-radius:20px}
.portrait .stage{width:100%;height:100%;transform:none!important}
.portrait .phone{left:50%;top:calc((100% + var(--picker-space))/2);transform:translate(-50%,-50%) scale(var(--fit))}
.portrait .device{transform:none;isolation:isolate}
.portrait .depth{transform:translateY(2px)}
.portrait .phone:before{transform:translate(1px,13px);filter:blur(26px);opacity:.19}
.portrait .phone:after{transform:translate(0,5px);filter:blur(8px);opacity:.22}
.portrait .phone[hidden]{display:none}
`
  const summary = [
    { score: 81, trips: 2, km: 27, time: '39m', habits: [92, 70, 81], delta: '+2 today' },
    { score: 92, trips: 18, km: 264, time: '6h 15m', habits: [96, 87, 93], delta: '+4 this week' },
    { score: 87, trips: 72, km: 1012, time: '24h 50m', habits: [93, 82, 86], delta: '+3 this month' },
  ]
  const weeks = [
    {
      ...summary[1],
      points: [84, 86, 88, 85, 90, 89, 92],
      counts: [2, 2, 3, 2, 4, 2, 3],
      distances: [29, 31, 40, 24, 62, 34, 44],
      minutes: [44, 46, 54, 34, 88, 45, 64],
      stops: 3,
    },
    {
      score: 88,
      trips: 14,
      km: 196,
      time: '4h 43m',
      points: [79, 86, 83, 90, 86, 81, 88],
      counts: [2, 2, 2, 3, 1, 2, 2],
      distances: [31, 25, 35, 44, 12, 25, 24],
      minutes: [40, 43, 46, 60, 18, 37, 39],
      stops: 4,
    },
  ]
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const btn = (action, label, content, cl = '', pressed) =>
    `<button type="button" data-action="${action}" class="${cl}" aria-label="${label}"${pressed == null ? '' : ' aria-pressed="' + pressed + '"'}>${content}</button>`
  const circle = (action, label, icon, pressed) => btn(action, label, i(icon, 22), 'round', pressed)
  const top = (tools = circle('alerts', 'Open notifications', 'bell')) =>
    `<div class="top"><div class="brand"><img data-art="logo" alt="">Ravity</div><div class="top-aux">${tools}</div></div>`
  const nav = (view, main) =>
    `<div class="nav">${each(
      [
        ['car', 'Vehicle', 'vehicle'],
        ['map', 'Location', 'location'],
        ['chart', 'Driving', main],
        ['settings', 'Settings', 'settings'],
      ],
      ([icon, name, dest]) => {
        const active =
          dest === view || (name === 'Driving' && ['report', 'insights', 'coach'].includes(view))
        return btn('go:' + dest, name, i(icon, 24) + name, active ? 'current' : '', active)
      },
    )}</div>`
  const distance = (km, s) =>
    Math.round(km * (s.miles ? 0.621371 : 1)).toLocaleString('en-US') + (s.miles ? ' mi' : ' km')
  const temp = (n, s) => (s.fahrenheit ? Math.round(n * 1.8 + 32) + '°F' : n + '°C')
  const radius = (s) => (s.miles ? Math.round(s.radius * 3.28084) + ' ft' : s.radius + ' m')
  const line = (action, label, detail, icon) =>
    btn(
      action,
      label,
      `<span class="rail">${icon}</span><span><b>${label}</b><span class="caption">${detail}</span></span>${i('next', 18)}`,
      'listline',
    )
  const toggle = (action, label, info, on, sym) =>
    btn(
      action,
      label,
      `<span>${i(sym, 22)}<span><b>${label}</b><span class="caption">${info}</span></span></span><span class="switch"></span>`,
      'limits',
      on,
    )
  const segments = (choices, active, mode) =>
    `<div class="period" style="--choices:${choices.length}"><i style="transform:translateX(${100 * active}%)"></i>${each(choices, (name, j) => btn(mode + ':' + j, name, name, j === active ? 'sel' : '', j === active))}</div>`
  function vehicle(s) {
    const status = [
      s.locked ? 'Parked at home' : 'Doors unlocked',
      s.lights ? 'Lights on' : '',
      s.climate ? 'Climate on' : '',
    ]
      .filter(Boolean)
      .join(' · ')
    const quick = [
      ['lock', s.locked ? 'lock' : 'unlock', s.locked ? 'Locked' : 'Unlocked', s.locked],
      ['climate', 'fan', 'Climate', s.climate],
      ['lights', 'light', 'Lights', s.lights],
      ['go:location', 'locate', 'Locate'],
    ]
    const values = [
      ['68', '%', 'Fuel'],
      [
        ...distance(286, s)
          .split(' ')
          .map((v, n) => (n ? ' ' + v : v)),
        'Range',
      ],
      [
        parseInt(temp(s.climate ? s.temp : 21, s)),
        s.fahrenheit ? '°F' : '°C',
        s.climate ? 'Set to' : 'Cabin',
      ],
    ]
    return `<div class="controls-bg"></div>${top()}
 <div class="head"><h1>My vehicle</h1><p class="muted ${s.locked ? 'good' : ''}" aria-live="polite">${status}</p></div>
 <div class="vehicle"><img data-art="vehicle.webp" alt="Swift"><div class="lights" style="opacity:${Number(s.lights)}">${lamps}</div></div>
 <div class="vitals row">${each(values, ([n, u, name]) => `<div><b>${n}<small>${u}</small></b><div class="caption">${name}</div></div>`)}</div>
 <div class="quick">${each(quick, ([act, icon, name, on]) => btn(act, act === 'lock' ? 'Vehicle locked' : name, `<span class="round ${on ? (act === 'lock' ? 'on' : 'active') : ''}">${i(icon, 24)}</span>${name}`, '', on))}</div>
 <div class="pad">${s.climate ? `<div class="thermostat row"><b>Cabin temperature</b>${s.temp === 16 ? circle('reset-temp', 'Reset temperature', 'back') : circle('cooler', 'Decrease temperature', 'minus')}<strong aria-live="polite">${temp(s.temp, s)}</strong>${s.temp === 26 ? circle('reset-temp', 'Reset temperature', 'back') : circle('warmer', 'Increase temperature', 'plus')}</div>` : line('fence', 'Home geofence', (s.fence ? 'Active · ' : 'Off · ') + radius(s) + ' radius', '<span class="mini-geo">' + routeMini + '</span>')}
 ${line('go:service', 'Next service', 'Due in ' + distance(1240, s), i('wrench'))}</div>`
  }
  function stats(s, data, cl) {
    return `<div class="grid ${cl}" style="--n:3">${each(
      [
        [data.trips, 'Trips'],
        [distance(data.km, s), 'Distance'],
        [data.time, 'Drive time'],
      ],
      ([v, label]) => `<div><b>${v}</b><div class="caption">${label}</div></div>`,
    )}</div>`
  }
  function report(s, id) {
    const data = summary[s.period]
    return (
      top() +
      `<div class="head row"><h1>Driving report</h1>${circle('go:insights', 'Show driving insights', 'chart')}</div>
 ${segments(['Day', 'Week', 'Month'], s.period, 'period')}
 ${dial(data, id)}
 ${stats(s, data, 'score-range')}
 <div class="pad behavior"><div class="row"><h3>Driving habits</h3><span class="caption">Out of 100</span></div>
 ${each(['Acceleration', 'Braking', 'Cornering'], (k, j) => `<div class="stat"><span>${k}</span><div><i style="width:${data.habits[j]}%"></i></div><b>${data.habits[j]}</b></div>`)}</div>`
    )
  }
  function insights(s, id) {
    const data = weeks[s.week],
      day = s.day
    const pts = data.points.map((n, j) => [15 + 49 * j, 140 - (n - 75) * 5])
    let curve = 'M' + pts[0].join(' ')
    for (let j = 1; j < pts.length; j++) {
      const [x, y] = pts[j],
        [u, v] = pts[j - 1]
      curve += ' C' + [u + 23, v, x - 23, y, x, y].join(' ')
    }
    return (
      top() +
      `<div class="head row"><h1>Driving insights</h1>${circle('go:report', 'Show driving report', 'gauge')}</div>
 <div class="trend pad">
 <div class="row"><span>${day < 0 ? 'Weekly score' : days[day] + ' score'}</span>${btn('week', s.week ? 'Last week, switch to this week' : 'This week, switch to last week', `<b>${s.week ? 'Last week' : 'This week'}</b>${i('down', 15)}`, 'period-date')}</div>
 <div class="score-line"><strong aria-live="polite">${day < 0 ? data.score : data.points[day]}</strong><span> / 100</span><em>${day < 0 ? i('arrow', 16) + (s.week ? '+2' : '+4') : data.counts[day] + ' trip' + (data.counts[day] === 1 ? '' : 's')}</em></div>
 <div class="plot"><svg aria-hidden="true" viewBox="0 0 344 177" width="344" height="177">
 <defs><linearGradient id="shade${id}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ff3d8e" stop-opacity=".42"/><stop offset="1" stop-color="#ff3d8e" stop-opacity="0"/></linearGradient></defs>
 ${rep(3, (j) => `<path d="M15 ${15 + j * 50}h294" stroke="#ffffff29" stroke-dasharray="3 4"/><text x="342" y="${19 + j * 50}" fill="#a0acba" font-size="11.5" text-anchor="end">${100 - j * 10}</text>`)}
 <path d="${curve}L309 148H15Z" fill="url(#shade${id})"/><path d="${curve}" fill="none" stroke="#ff559c" stroke-width="3.6" stroke-linecap="round"/>
 ${each(pts, ([x, y], j) => `<circle cx="${x}" cy="${y}" r="${j === day ? 7 : 4}" fill="#ff559c" stroke="${j === day ? '#ffffff' : '#ff559c'}" stroke-width="2"/><text x="${x}" y="168" font-size="13" font-weight="520" text-anchor="middle" fill="${j === day ? '#ffffff' : '#abb5c2'}">${days[j]}</text>`)}
 </svg><div class="point-buttons">${each(days, (name, j) => btn('day:' + j, name + ' score ' + data.points[j], '', 'point', j === day))}</div></div></div>
 ${stats(s, day < 0 ? data : { trips: data.counts[day], km: data.distances[day], time: data.minutes[day] + 'm' }, 'week-stats')}
 ${btn('go:coach', 'Review driving coach', `<span class="row"><b>Driving coach</b>${i('next', 18)}</span><span class="coach"><span class="coach-symbol">${i('gauge', 24)}</span><span><b>Smoother braking</b><span class="advice">You braked sharply on ${data.stops} trips. Review the stops on your route.</span></span></span>`, 'insight pad')}`
    )
  }
  function locationPins(s) {
    const length = s.radius * 0.41
    return `<circle class="zone" cx="200" cy="237" r="${length}" opacity="${s.fence ? 1 : 0}" fill="#ff3d8e24" stroke="#f33886" stroke-width="1.8" stroke-dasharray="5 4"/>
 <g opacity="${s.route ? 1 : 0}"><path class="route" d="M70 323 130 303Q145 298 146 292L164 230Q166 222 175 220L213 210L200 237" fill="none" stroke="#f33886" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${s.route ? 0 : 1}"/>
 <circle cx="70" cy="323" r="9" fill="#112236" stroke="white" stroke-width="3"/></g>
 <rect x="166" y="268" width="68" height="25" rx="6" fill="#ffffff"/>
 <text x="200" y="285" font-size="13" fill="#112135" font-weight="580" text-anchor="middle">Home</text>
 <g transform="translate(200,237)"><circle r="30" fill="#ff3d8e" opacity=".18"/><circle r="20" fill="#ff3d8e" stroke="#ffffff" stroke-width="2"/><g color="#ffffff" transform="translate(-12,-12)">${i('car', 24)}</g></g>`
  }
  function locationView(s) {
    const tools =
      circle('layer', 'Switch map style', 'layers', s.layer) +
      circle('zoom', 'Zoom to vehicle', 'locate', s.zoom)
    const title = s.route ? 'Walking directions' : 'Vehicle location'
    const info = s.route
      ? (s.miles ? '0.3 mi' : '450 m') + ' · 6 min walk'
      : 'Doors ' + (s.locked ? 'locked' : 'unlocked') + ' · 68% fuel'
    const selected = [150, 250, 350].indexOf(s.radius)
    return (
      top(tools) +
      '<div class="map-crop">' +
      cartography(s) +
      '</div>' +
      `<div class="map-fade"></div>
 ${btn('zoom', 'Inspect vehicle pin', '', 'map-hit', s.zoom)}
 <div class="sheet"><div class="row"><h2>${title}</h2><span class="caption">${s.route ? 'To home' : 'Just now'}</span></div>
 ${btn('go:vehicle', 'View my vehicle', `<span class="mini-car"><img data-art="img/car.webp" alt=""></span><span><b>Parked at home</b><span class="caption">${info}</span></span>${i('next', 18)}`, 'home-place')}
 ${toggle('toggle-fence', 'Geofence alerts', radius(s) + ' radius', s.fence, 'locate')}
 ${segments(
   [150, 250, 350].map((r) => radius({ ...s, radius: r })),
   selected,
   'radius',
 )}
 <div class="map-quick">${btn('lock', s.locked ? 'Unlock vehicle' : 'Lock vehicle', i(s.locked ? 'unlock' : 'lock', 21) + (s.locked ? ' Unlock' : ' Lock'))}${btn('directions', s.route ? 'End route' : 'Directions', i(s.route ? 'close' : 'plane', 21) + (s.route ? ' End route' : ' Directions'), '', s.route)}</div>
 </div>`
    )
  }
  function secondary(view, s, side) {
    const back = circle('back', 'Go back', 'back')
    const title = {
      service: 'Next service',
      alerts: 'Notifications',
      settings: 'App settings',
      coach: 'Driving coach',
    }[view]
    let details = ''
    if (view === 'settings') {
      details =
        toggle(
          'units',
          'Miles',
          s.miles ? 'Distances in miles' : 'Distances in kilometers',
          s.miles,
          'map',
        ) +
        toggle(
          'degrees',
          'Fahrenheit',
          s.fahrenheit ? 'Temperatures in °F' : 'Temperatures in °C',
          s.fahrenheit,
          'fan',
        ) +
        toggle('reminders', 'Service reminders', s.remind ? 'On' : 'Off', s.remind, 'wrench') +
        toggle(
          'toggle-fence',
          'Geofence alerts',
          s.fence ? radius(s) + ' radius' : 'Off',
          s.fence,
          'locate',
        )
    } else if (view === 'alerts') {
      details =
        line('go:service', 'Next service', 'Due in ' + distance(1240, s), i('wrench')) +
        line(
          'fence',
          'Home geofence',
          s.fence ? 'Active · ' + radius(s) + ' radius' : 'Alerts off',
          i('locate'),
        ) +
        line('go:coach', 'Driving coach', 'Smoother braking', i('gauge'))
    } else if (view === 'service') {
      details =
        `<div class="service-card">${i('wrench', 38)}<strong>${distance(1240, s)}</strong><p>Until your next service</p>
 <div class="meter"></div><div class="row"><div>Odometer<b>${distance(8760, s)}</b></div><div>Next service<b>${distance(10000, s)}</b></div></div></div>` +
        toggle('reminders', 'Service reminders', s.remind ? 'On' : 'Off', s.remind, 'bell') +
        line('go:vehicle', 'My vehicle', '68% fuel · ' + distance(286, s) + ' range', i('car'))
    } else {
      const count = weeks[s.week].stops
      details =
        `<div class="service-card">${i('gauge', 38)}<strong>${count} trips</strong><p>Sharp braking ${s.week ? 'last week' : 'this week'}</p><div class="coach-note">Leave more room for the car ahead and ease off the accelerator before you brake.</div></div>` +
        line('go:insights', 'Weekly insights', 'Review your daily scores', i('chart')) +
        line('go:report', 'Driving report', 'Braking, acceleration and cornering', i('gauge'))
    }
    return (
      top(back) + `<div class="head"><h1>${title}</h1></div><div class="pad secondary">${details}</div>`
    )
  }

  // Reuse matching elements so feedback, keyboard focus and CSS transitions survive a change.
  function update(oldNode, newNode) {
    if (!oldNode || oldNode.nodeName !== newNode.nodeName) {
      oldNode?.replaceWith(newNode)
      return
    }
    if (oldNode.nodeType === 3) {
      if (oldNode.data !== newNode.data) oldNode.data = newNode.data
      return
    }
    if (oldNode.hasAttribute('data-fixed')) return
    for (const attr of [...oldNode.attributes]) {
      if (!newNode.hasAttribute(attr.name)) oldNode.removeAttribute(attr.name)
    }
    for (const attr of newNode.attributes) {
      if (oldNode.getAttribute(attr.name) !== attr.value) oldNode.setAttribute(attr.name, attr.value)
    }
    const previous = [...oldNode.childNodes]
    const next = [...newNode.childNodes]
    for (let n = 0; n < Math.max(previous.length, next.length); n++) {
      if (!previous[n]) oldNode.appendChild(next[n])
      else if (!next[n]) previous[n].remove()
      else update(previous[n], next[n])
    }
  }

  window.RavityWalkthroughs.register('phones', (surface, key, { logo, base, interact }) => {
    const connected = /connected-app|b2c-connected-app/i.test(key)
    const main = connected ? 'report' : 'insights'
    const steps = connected
      ? ['My vehicle', 'Lights & climate', 'Driving report', 'Next service']
      : ['Driving insights', 'Compare weeks', 'Home geofence', 'Directions']
    const defaults = () => ({
      locked: true,
      lights: false,
      climate: false,
      temp: 19,
      period: 1,
      week: 0,
      day: -1,
      fence: true,
      radius: 250,
      route: false,
      zoom: false,
      layer: false,
      miles: false,
      fahrenheit: false,
      remind: true,
    })
    const initial = connected ? ['vehicle', 'report'] : ['insights', 'location']
    const state = defaults()
    const views = [...initial],
      history = [[], []]
    const doc = surface.ownerDocument
    const host = doc.createElement('div')
    host.style.cssText = 'display:block;width:100%;height:100%;pointer-events:auto'
    const root = host.attachShadow({ mode: 'open' })
    const paper = (id) =>
      device(
        `<div class="pane" data-phone="${id}" role="group" aria-label="${id ? 'Right' : 'Left'} phone"></div>`,
        id ? 'light' : 'dark',
        id ? [1037, 518, 1.035, 3.5, 10, 4] : [500, 506, 1.035, -3.5, -10, 4],
      )
    root.innerHTML =
      '<style>' +
      css +
      '</style><div class="viewport"><div class="phone-picker" role="group" aria-label="Choose a phone">' +
      '<button type="button" data-switch="0"></button><button type="button" data-switch="1"></button></div><div class="stage">' +
      paper(0) +
      paper(1) +
      '</div></div>'
    surface.appendChild(host)
    const stage = root.querySelector('.stage')
    const viewport = root.querySelector('.viewport')
    const phones = [...root.querySelectorAll('.phone')]
    const switchers = [...root.querySelectorAll('[data-switch]')]
    const panes = [...root.querySelectorAll('.pane')]
    const previous = ['', '']
    const titles = {
      vehicle: 'Vehicle',
      report: 'Report',
      location: 'Location',
      insights: 'Insights',
      settings: 'Settings',
      coach: 'Coach',
      service: 'Service',
      alerts: 'Alerts',
    }
    let portrait = false
    let activeSide = 0
    let disposed = false
    function showPhone() {
      phones.forEach((phone, id) => {
        phone.hidden = portrait && id !== activeSide
        const button = switchers[id]
        const name = titles[views[id]]
        if (button.textContent !== name) button.textContent = name
        button.setAttribute('aria-label', name + (id ? ', light phone' : ', dark phone'))
        button.setAttribute('aria-pressed', String(id === activeSide))
      })
    }
    function resize() {
      if (disposed) return
      const w = surface.clientWidth
      const h = surface.clientHeight || (w * 2) / 3
      portrait = surface.hasAttribute('data-portrait')
      viewport.classList.toggle('portrait', portrait)
      showPhone()
      if (portrait) {
        const edge = h < 560 ? 7 : 12
        const pickerSpace = 40 + edge
        const fit = Math.min((w - 24) / 426, (h - pickerSpace - 2 * edge) / 872)
        viewport.style.setProperty('--picker-edge', edge + 'px')
        viewport.style.setProperty('--picker-space', pickerSpace + 'px')
        stage.style.setProperty('--fit', String(Math.max(0, fit)))
        stage.classList.toggle('compact', fit < 0.88)
        return
      }
      const scale = Math.min(w / 1536, h / 1024)
      if (scale > 0)
        stage.style.transform =
          'translate(' +
          (w - 1536 * scale) / 2 +
          'px,' +
          (h - 1024 * scale) / 2 +
          'px) scale(' +
          scale +
          ')'
      stage.classList.toggle('compact', w < 540)
    }
    function render() {
      if (disposed) return
      showPhone()
      panes.forEach((pane, id) => {
        const page = views[id]
        const markup =
          (page === 'vehicle'
            ? vehicle(state)
            : page === 'location'
              ? locationView(state)
              : page === 'report'
                ? report(state, id)
                : page === 'insights'
                  ? insights(state, id)
                  : secondary(page, state, id)) + nav(page, main)
        if (previous[id] === markup) return
        previous[id] = markup
        const template = doc.createElement('template')
        template.innerHTML = '<div class="content ' + page + '-page">' + markup + '</div>'
        const next = template.content.firstElementChild
        for (const img of next.querySelectorAll('img[data-art]'))
          img.src = img.dataset.art === 'logo' ? logo.src : new URL(img.dataset.art, base).href
        if (pane.firstElementChild?.className === next.className) update(pane.firstElementChild, next)
        else pane.replaceChildren(next)
      })
    }
    function select(index) {
      if (disposed || !Number.isInteger(index) || !steps[index]) return
      activeSide = Number(connected ? index === 2 : index >= 2)
      Object.assign(state, {
        lights: false,
        climate: false,
        period: 1,
        week: 0,
        day: -1,
        zoom: false,
        route: false,
        layer: false,
      })
      views.splice(0, 2, ...initial)
      history.forEach((stack) => (stack.length = 0))
      if (connected) {
        if (index === 1) {
          state.lights = true
          state.climate = true
        }
        if (index === 2) {
          state.period = 0
        }
        if (index === 3) {
          views[0] = 'service'
        }
      } else {
        if (index === 1) {
          state.week = 1
        }
        if (index === 2) {
          state.radius = 350
          state.fence = true
          state.layer = true
        }
        if (index === 0) {
          state.radius = 250
          state.fence = true
        }
        if (index === 3) {
          state.route = true
        }
      }
      render()
    }
    function click(event) {
      const switcher = event.target.closest('[data-switch]')
      if (switcher && !disposed) {
        event.stopPropagation()
        activeSide = Number(switcher.dataset.switch)
        showPhone()
        syncStep(activeSide)
        return
      }
      const target = event.target.closest('button[data-action]')
      if (!target || disposed) return
      event.stopPropagation()
      const side = Number(target.closest('.pane').dataset.phone)
      activeSide = side
      const [action, arg] = target.dataset.action.split(':')
      const was = views[side]
      const go = (page) => {
        if (page === views[side]) return
        history[side].push(views[side])
        views[side] = page
      }
      switch (action) {
        case 'go':
          go(arg)
          break
        case 'back':
          views[side] = history[side].pop() || (was === 'service' ? 'vehicle' : initial[side])
          break
        case 'alerts':
          go('alerts')
          break
        case 'lock':
          state.locked = !state.locked
          break
        case 'climate':
          state.climate = !state.climate
          break
        case 'lights':
          state.lights = !state.lights
          break
        case 'cooler':
          state.temp--
          break
        case 'warmer':
          state.temp++
          break
        case 'reset-temp':
          state.temp = 21
          break
        case 'fence':
          go('location')
          state.route = false
          break
        case 'toggle-fence':
          state.fence = !state.fence
          break
        case 'radius':
          state.radius = [150, 250, 350][Number(arg)]
          state.fence = true
          break
        case 'layer':
          state.layer = !state.layer
          break
        case 'zoom':
          state.zoom = !state.zoom
          break
        case 'directions':
          state.route = !state.route
          state.zoom = false
          break
        case 'period':
          state.period = Number(arg)
          break
        case 'week':
          state.week = 1 - state.week
          state.day = -1
          break
        case 'day':
          state.day = state.day === Number(arg) ? -1 : Number(arg)
          break
        case 'units':
          state.miles = !state.miles
          break
        case 'degrees':
          state.fahrenheit = !state.fahrenheit
          break
        case 'reminders':
          state.remind = !state.remind
          break
        default:
          return
      }
      syncStep(side)
      render()
      if (was !== views[side] && event.detail === 0) {
        const heading = panes[side].querySelector('h1,h2')
        if (heading) {
          heading.tabIndex = -1
          heading.focus({ preventScroll: true })
        }
      }
    }
    function syncStep(side) {
      const current = views[side]
      let step
      if (connected) {
        if (current === 'vehicle') step = state.lights || state.climate ? 1 : 0
        if (current === 'report') step = 2
        if (current === 'service') step = 3
      } else {
        if (current === 'insights') step = state.week ? 1 : 0
        if (current === 'location') step = state.route ? 3 : 2
      }
      if (step === undefined) interact()
      else interact(step)
    }
    root.addEventListener('click', click)
    root.addEventListener('focusin', (event) => {
      if (event.target.matches('button:focus-visible')) interact()
    })
    resize()
    render()
    return {
      steps,
      select,
      resize,
      destroy() {
        disposed = true
        root.removeEventListener('click', click)
        host.remove()
      },
    }
  })
})()
