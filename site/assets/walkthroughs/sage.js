'use strict'
;(() => {
  const css = `
:host {all:initial;display:block;width:100%;height:100%;position:relative;overflow:hidden;pointer-events:auto;contain:layout paint style;--ink:#171d20;--paper:#f3f6f9;--muted:#4a5d75;--rule:#d9dee4;--accent:#ff3d8e;--tint:#ffedf4}
*,*::before,*::after{box-sizing:border-box}
main {position:absolute;inset:0 auto auto 0;transform-origin:top left;width:1200px;height:800px;overflow:hidden;background:#ffffff;font:400 21px/1.4 Inter,Arial,sans-serif;letter-spacing:-.025em;color:var(--ink);text-align:left;font-synthesis:none;-webkit-font-smoothing:antialiased}
header,.brand,.brand span,.head-action,.button,.eyebrow,.question,.top,.controls,.row,.metric,.metric-bar,.small-answer,.selection,.entry,.caption,.spark,.search{display:flex;align-items:center}
header{height:76px;justify-content:space-between;padding:0 36px;gap:15px;border-bottom:1px solid var(--rule)}
.brand{font-weight:510;font-size:23px;letter-spacing:-.034em;gap:17px}
.brand span{font:700 28px/1.2 Urbanist,Inter,sans-serif;letter-spacing:0;gap:9px}
.brand img{width:30px;height:28px;object-fit:contain}
.brand i{width:1.5px;height:25px;transform:skewX(-18deg);background:#bfc7d1}
.head-action{gap:10px;color:var(--muted);font-size:18px}
button,select{border:0;border-radius:0;padding:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer;touch-action:manipulation;text-align:inherit;-webkit-tap-highlight-color:transparent}
button{transition:background .18s,color .18s}
button:focus-visible,select:focus-visible{outline:3px solid #e42575;outline-offset:-3px}
button:active{background:#e9edf2}
svg{display:block;flex:none}
h2,h3,p{margin:0}
h2,h3{font-weight:510;line-height:1.17;letter-spacing:-.041em;text-wrap:balance}
h2{font-size:31px}
h3{font-size:27px}
strong{font-weight:570;color:var(--ink)}
section{display:grid;grid-template-columns:411px 1fr;grid-template-rows:minmax(0,1fr);height:724px}
aside{display:flex;flex-direction:column;background:var(--paper);border-right:1px solid var(--rule);padding:41px 32px 25px}
.eyebrow,.caption,.rank{font:400 15px/1.3 Plex,monospace;color:#4f637b;text-transform:uppercase;letter-spacing:.045em}
.eyebrow{gap:10px}
.eyebrow svg{color:var(--accent)}
aside h3{margin:19px 0 24px;font-size:29px;line-height:1.24}
.answer{font-size:21.5px;color:#3b4a5d;line-height:1.48;letter-spacing:-.021em}
.answer p+p{margin-top:14px}
.question-set{margin-top:auto}
.question-set .eyebrow{padding-bottom:13px}
.question{width:100%;border-top:1px solid #d2d8df;padding:18px 2px;gap:14px;justify-content:space-between;font-size:20px;font-weight:465;line-height:1.34;color:#233239}
.question svg{transition:transform .22s;color:var(--muted)}
.question:is(:hover,:focus-visible) svg{color:#d81b6a;transform:translateX(3px)}
article{position:relative;min-width:0;padding:26px 36px 30px;display:flex;flex-direction:column}
.top,.row,.entry,.caption,.metric-bar{justify-content:space-between}
.top{height:66px;gap:12px}
.controls{gap:10px}
.button,select{display:flex;align-items:center;justify-content:center;height:47px;gap:9px;padding:0 15px;border:1.4px solid #c8cfd8;border-radius:8px;background:#ffffff;font-size:18px;font-weight:475;white-space:nowrap}
.button[aria-pressed=true]{background:var(--ink);color:white;border-color:var(--ink)}
.choice{position:relative}
.choice svg{position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none}
select{appearance:none;padding-right:41px}
select:hover,.button:hover{background:#ecf0f5}
.button[aria-pressed=true]:hover{background:#303c4a}
.metric-bar{border-bottom:1px solid var(--rule);padding:20px 0 26px;gap:24px;margin-bottom:20px}
.metric{width:50%;gap:17px;min-height:80px}
.metric+.metric{border-left:1px solid var(--rule);padding-left:33px}
.metric b{display:block;font-size:47px;line-height:1.15;font-weight:500;letter-spacing:-.05em;font-variant-numeric:tabular-nums}.sample .metric b{font-size:32px;white-space:nowrap}
.metric small{display:block;color:var(--muted);font-size:18px;line-height:1.3;margin-top:4px}
.ring{height:68px;width:68px;transform:rotate(-90deg)}
.ring circle:last-child{animation:draw .6s cubic-bezier(.2,.7,.25,1)}
.caption{margin-bottom:9px}
.rowset{display:grid;gap:2px;flex:1;grid-auto-rows:minmax(0,1fr);align-content:stretch}
.row{gap:15px;position:relative;text-align:left;padding:0 10px;border-radius:6px;font-size:21px;line-height:1.22;font-weight:465;font-variant-numeric:tabular-nums;min-width:0}
.rowset .row:hover{background:#eff2f6}
.rowset .row[aria-pressed=true],.rowset .row[aria-pressed=true]:hover{background:var(--tint)}
.row[aria-pressed=true]::before{position:absolute;left:0;top:10%;height:80%;width:3px;background:var(--accent);content:''}
.row .name{width:36%;min-width:0}
.rowset.codes .name{width:89px;font:400 20px/1.2 Plex,monospace}
.track{flex:1;min-width:0;position:relative;height:16px;overflow:hidden;border-radius:3px;background:#ecf0f4}
.fill{display:block;width:var(--n);height:100%;background:#919fb0;transform-origin:left;transition:background .25s;animation:grow .45s cubic-bezier(.21,.71,.2,1)}
.row[aria-pressed=true] .fill{background:var(--accent)}
.row .value{text-align:right;width:70px}
.row .sub{color:var(--muted);font-size:18px;line-height:1.3;margin-top:4px;display:block;font-weight:415}
.rowset:not(.codes) .row{border-top:1px solid var(--rule);border-radius:0}
.rowset:not(.codes) .row[aria-pressed=true]{border-color:transparent}
.rowset:not(.codes){max-height:400px}
.rowset.models .name{width:49%;font-size:20px}.rowset.models{max-height:377px}.sample .rowset.models{max-height:335px}
.rowset.directory .name{flex:1}
.entry{font-size:18px;color:#4e627b;gap:8px}
.row svg{color:var(--muted)}
.rowset.directory{max-height:315px}
.rowset.compare{max-height:268px}
.rowset.systems{max-height:265px}
.note{margin-top:auto;padding:18px 0 2px;font-size:18px;line-height:1.38;color:var(--muted)}
.note .button{display:inline-flex;margin-top:13px}
.codeblock{background:#202a31;color:white;padding:24px 26px;border-radius:10px}
.codeblock .caption{color:#ced4dc}
pre{color:#ffd8e8;font:400 20px/1.58 Plex,monospace;letter-spacing:-.025em;margin:22px 0 0;white-space:pre-wrap;overflow-wrap:anywhere}
.fuel{display:grid;grid-template-columns:80px 1fr 204px;align-items:center;margin-top:21px}
.fuel svg{width:100%;height:auto;overflow:visible}
.fuel b{font-weight:480;letter-spacing:-.04em;font-size:32px}
.fuel .row{display:block;width:100%;padding:16px;font-size:20px}
.fuel .row+.row{margin-top:52px}
.fuel .row[aria-pressed=true]{background:var(--tint)}
.fuel .row:hover{background:#f3f6f9}
.fuel path{transition:opacity .28s,fill .28s}
.small-answer,.compact-only{display:none}
.enter{animation:enter .3s cubic-bezier(.22,.68,.25,1)}
@keyframes enter{from{opacity:.3;transform:translateY(6px)}}
@keyframes grow{from{transform:scaleX(0)}}
@keyframes draw{from{stroke-dasharray:0 100}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
.compact{width:480px;height:320px;font-size:17px}
.compact header{height:50px;padding:0 15px}
.compact .brand{font-size:19px;gap:12px}
.compact .brand span{font-size:20px;gap:6px}
.compact .brand img{width:22px;height:21px}
.compact .brand i{height:21px}
.compact .compact-only{display:flex}
.compact :is(.desktop-only,.caption,.metric-bar,.note,aside){display:none}
.compact section{display:block;height:270px}
.compact article{padding:5px 14px 10px;height:100%}
.compact .top{height:49px;flex:none}
.compact h2{font-size:21px}
.compact .controls{gap:6px}
.compact .button,.compact select{height:37px;padding:0 10px;font-size:16px;gap:6px}
.compact select{padding-right:30px}
.compact .choice svg{right:6px}
.compact .small-answer{display:flex;flex:none;height:47px;color:#3b4a5d;font-size:16.5px;line-height:1.2;letter-spacing:-.018em}
.compact .rowset{gap:1px;max-height:none}
.compact .row{font-size:17px;gap:10px;padding:0 8px}
.compact .row .sub{display:none}
.compact .row .value{width:54px}
.compact .row .name{width:36%}
.compact .codes .name{width:70px;font-size:17px}
.compact .track{height:11px}.compact.sample .rowset .name{width:43%}
.compact .models .name{font-size:15.5px;width:61%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.compact .directory .name{width:auto}
.compact .entry{font-size:16px}
.compact .codeblock{padding:11px 16px}
.compact pre{font-size:15px;line-height:1.26;margin:0}
.compact .fuel{display:flex;justify-content:space-between;gap:12px;margin:0;height:148px}
.compact .fuel svg{width:203px}
.compact .fuel .row+.row{margin-top:10px}
.compact .fuel .row{padding:5px 12px;width:155px}
.compact .fuel b{font-size:21px}
.compact .fuel>div:first-child{font-size:15px}
.compact .choices{display:flex;padding:20px;height:100%;border:none}
.compact .choices h3{font-size:21px;margin:9px 0 12px}
.compact .choices .answer{font-size:17px;line-height:1.24}.compact .choices .answer p+p{display:none}.compact .choices h3{display:none}
.compact .choices .eyebrow{font-size:14px;padding-bottom:9px}
.compact .question{font-size:18px;padding:13px 0}
/* The full-height phone viewer is a native scrolling layout. Its controls use
   CSS pixels so a short portrait screen needs scrolling rather than scaling. */
:host([data-tall]){container:sage / size}
.portrait{
  --side:clamp(15px,4.8cqw,29px);
  --nav:clamp(56px,8cqh,68px);
  width:100%;height:100%;overflow-x:hidden;overflow-y:auto;
  overscroll-behavior-y:auto;scroll-padding-block:calc(var(--nav) + 8px) 15px;
  overflow-anchor:none;scrollbar-width:thin;
  font-size:clamp(15px,3.6cqw,18px);
  -webkit-text-size-adjust:100%;
}
.portrait header{
  position:sticky;top:0;z-index:2;background:#ffffff;
  height:var(--nav);gap:8px;padding-inline:var(--side);
}
.portrait .brand{font-size:clamp(16px,4.2cqw,21px);gap:11px;white-space:nowrap}
.portrait .brand span{gap:6px;font-size:clamp(19px,4.75cqw,23px)}
.portrait .brand img{width:22px;height:21px}
.portrait .brand i{height:18px}
.portrait .desktop-only{display:none}
.portrait .compact-only{display:flex}
.portrait .button,.portrait select{height:44px;padding-inline:11px;gap:6px;font-size:15px}
.portrait header .button{border:none;background:transparent;padding-inline:7px 1px}
.portrait header .button:hover{color:#455764}
.portrait select{padding-right:30px;font-size:16px}
.portrait .choice svg{right:7px}
.portrait section{display:block;height:auto}
.portrait aside{padding:clamp(16px,2.9cqh,26px) var(--side);border:0;border-bottom:1px solid var(--rule)}
.portrait .eyebrow,.portrait .caption{font-size:clamp(11px,2.9cqw,13px)}
.portrait .eyebrow{gap:7px}
.portrait .eyebrow svg{width:17px;height:17px}
.portrait aside h3{font-size:clamp(20px,5.5cqw,28px);margin:10px 0;line-height:1.19;letter-spacing:-.035em}
.portrait .answer{font-size:inherit;line-height:1.41}
.portrait .answer p+p{margin-top:7px}
.portrait .question-set{display:none;margin-top:20px}
.portrait .question-set .eyebrow{padding-bottom:10px}
.portrait .choices .question-set{display:block}
.portrait .question{font-size:inherit;min-height:48px;padding:13px 0}
.portrait article{padding:clamp(15px,2.5cqh,25px) var(--side) 26px;gap:0}
.portrait .top{gap:10px;height:auto;min-height:44px}
.portrait .top h2{font-size:clamp(18px,5cqw,24px);letter-spacing:-.03em}
.portrait .metric-bar{align-items:stretch;gap:0;padding:17px 0;margin-bottom:17px}
.portrait .metric{position:relative;min-width:0;min-height:0;align-items:start;padding-right:8px}
.portrait .metric+.metric{padding-left:4.2cqw;padding-right:0}
.portrait .metric b{font-size:clamp(27px,7.15cqw,37px);line-height:1.15}
.portrait.sample .metric b{font-size:clamp(23px,5.65cqw,30px);white-space:normal}
.portrait.sample .metric .unit{font-size:.65em;white-space:nowrap;letter-spacing:-.035em}
.portrait .metric small,.portrait .row .sub,.portrait .entry{font-size:clamp(13px,3.45cqw,16px);line-height:1.28}
.portrait .metric small{margin-top:6px;text-wrap:balance}
.portrait .metric .ring{position:absolute;top:0;right:0;width:clamp(31px,8.5cqw,42px);height:clamp(31px,8.5cqw,42px)}
.portrait .caption{gap:10px;margin-bottom:8px}
.portrait .caption span:last-child{text-align:right}
.portrait .rowset{flex:none;grid-auto-rows:auto;gap:1px;max-height:none!important}
.portrait .row{min-height:clamp(54px,8.55cqh,80px);font-size:clamp(15px,4cqw,19px);gap:10px;padding:9px 8px}
.portrait .codes .row{min-height:clamp(44px,6.2cqh,61px)}
.portrait .row .name{width:38%;overflow-wrap:anywhere}
.portrait .codes .name{width:3.75em;font-size:clamp(15px,3.9cqw,18px)}
.portrait .row .value{width:3em}
.portrait .row .track{height:12px}
.portrait .models .name{width:52%;font-size:inherit}
.portrait .models .row{min-height:clamp(65px,9.25cqh,90px)}
.portrait .row .sub{margin-top:3px}
.portrait .entry{font-weight:425}
.portrait .note{padding-top:18px;font-size:clamp(14px,3.6cqw,17px)}
.portrait .codeblock{padding:17px 15px}
.portrait pre{margin-top:14px;font-size:clamp(13px,3.7cqw,18px);line-height:1.56}
.portrait .fuel{margin-top:8px;grid-template-columns:auto minmax(0,1fr) auto;gap:8px}
.portrait .fuel svg{height:100%;width:100%;min-height:0}
.portrait .fuel b{font-size:clamp(20px,5cqw,26px)}
.portrait .fuel .row{padding:12px 9px;font-size:clamp(14px,3.7cqw,17px)}
.portrait .fuel .row+.row{margin-top:22px}
@container sage (max-width:378px){
  .portrait .brand span{font-size:0;gap:0}
  .portrait .top .button{font-size:14px}
  .portrait .top .button svg{width:17px;height:17px}
  .portrait .models .name{width:54%}
  .portrait.sample .metric .unit{display:block;margin-top:3px}
  .portrait .metric .ring{width:28px;height:28px}
}
@container sage (max-height:525px){
  .portrait aside{padding-block:14px}
  .portrait article{padding-top:11px}
  .portrait .metric-bar{padding-block:12px;margin-bottom:13px}
}
`
  // The comparisons use only the records in the corresponding public Sage examples.
  const codes = [
    ['U0100', 1017],
    ['U0151', 678],
    ['B1060', 603],
    ['U0401', 522],
    ['B150A', 506],
    ['C1175', 458],
    ['U0121', 424],
    ['U0140', 409],
    ['C1161', 377],
    ['U0155', 318],
  ]
  const models = [
    ['Brezza Smart Hybrid ZXI+', 52, 53.2],
    ['Grand Vitara IE Strong Hybrid Alpha', 62, 53],
    ['XL6 Smart Hybrid Alpha', 31, 52],
    ['XL6 Zeta', 14, 50],
    ['Grand Vitara Strong Hybrid Alpha', 85, 50],
  ]
  const fleets = ['VALCODE', 'Babel trans', 'STB BETON', 'Internal']
  const systems = { U: 'Network', B: 'Body', C: 'Chassis' }
  const metrics = [
    [
      'Crash events',
      'Crashes',
      [
        ['Fleet 2', 8],
        ['Fleet 29', 5],
      ],
      'events',
    ],
    [
      'Coolant temperature',
      'Coolant',
      [
        ['Fleet 29', 92],
        ['Fleet 2', 88],
        ['Fleet 1', 85],
      ],
      'average temperature',
    ],
    [
      'Speed by region',
      'Speed',
      [
        ['Unspecified', 55],
        ['Testing', 27],
      ],
      'average speed',
    ],
    [
      'Green driving score',
      'Driving',
      [
        ['Nagpur Fleet', 1],
        ['VALCODE', 2],
        ['Babel trans', 3],
      ],
      'rank',
    ],
  ]
  const prompts = {
    quality: [
      'Which diagnostic trouble codes occur most often?',
      'Which systems account for the most faults?',
      'How do fault rates vary by model?',
    ],
    fleet: [
      'How do the fleets compare?',
      'Which fleets include diesel vehicles?',
      'What do the fuel records tell us?',
    ],
  }
  const paths = {
    arrow: 'M4 12h16m-7-7 7 7-7 7',
    down: 'm5 9 7 7 7-7',
    code: 'm7 6-5 6 5 6M17 6l5 6-5 6M14 4l-4 16',
    truck:
      'M2 5h12v12H9m-4 0H2V5m12 4h4l4 4v4h-2m-4 0h-2M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0m11 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    records: 'M4 6v12a8 3.5 0 0 0 16 0V6M4 6a8 3.5 0 0 0 16 0 8 3.5 0 0 0-16 0m0 6a8 3.5 0 0 0 16 0',
    sparkle: 'M12 2v20M2 12h20M5 5l14 14M19 5 5 19',
    close: 'm5 5 14 14m0-14L5 19',
  }
  const icon = (id, size = 20) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`
  const fmt = (n) => n.toLocaleString('en-US')
  const sum = (items) => items.reduce((total, item) => total + item[1], 0)
  const percent = (a, b) => ((100 * a) / b).toFixed(1) + '%'
  const total = sum(codes)
  const bySystem = Object.keys(systems).map((id) => [id, sum(codes.filter(([code]) => code[0] === id))])
  const ring = (n) =>
    `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="41" fill="none" stroke-width="12" stroke="#dbe0e5"/><circle cx="50" cy="50" r="41" fill="none" stroke-width="12" stroke="var(--accent)" pathLength="100" stroke-dasharray="${100 * n} 100"/></svg>`
  const stat = (value, title, n) =>
    `<div class="metric">${n === undefined ? '' : ring(n)}<div><b>${value}</b><small>${title}</small></div></div>`
  const control = (id, content, extra = '') =>
    `<button type="button" data-id="${id}" class="button" ${extra}>${content}</button>`
  const filter = (label, options, active) =>
    `<label class="choice"><select aria-label="${label}" data-id="filter">${options.map((item, i) => `<option ${active === i ? 'selected' : ''} value="${i}">${item}</option>`).join('')}</select>${icon('down', 18)}</label>`
  const row = (i, active, name, value, n, extra = '') =>
    `<button type="button" class="row" aria-pressed="${i === active}" data-id="row-${i}"><span class="name">${name}${extra ? `<span class="sub">${extra}</span>` : ''}</span><span class="track"><span class="fill" style="--n:${100 * n}%"></span></span><span class="value">${value}</span></button>`

  // Proposed advisors use illustrative examples, separate from the two recorded datasets.
  const examples = {
    'engineering-sage': {
      title: 'Engineering Sage',
      source: 'Engineering samples',
      options: ['On road', 'Test track'],
      panels: [
        [
          'Energy use',
          'How does energy use vary by route?',
          'Energy by route',
          'kWh/100 km',
          'Route',
          [
            ['Urban streets', 15.6, 14.7],
            ['Highway', 19.2, 17.8],
            ['Rural roads', 16.7, 15.3],
            ['Mountain roads', 22.4, 20.2],
          ],
        ],
        [
          'Test results',
          'Where do test results differ from actual use?',
          'Range by model',
          'km',
          'Model',
          [
            ['Compact', 315, 338],
            ['Sedan', 420, 442],
            ['Crossover', 383, 414],
            ['Van', 278, 300],
          ],
        ],
        [
          'Components',
          'Which components should we review first?',
          'Review queue',
          'flags',
          'Component',
          [
            ['Charging port', 21, 12],
            ['Climate control', 17, 14],
            ['Door sensor', 13, 6],
            ['Seat controls', 7, 5],
          ],
        ],
      ],
    },
    'customer-sage': {
      title: 'Customer Sage',
      source: 'Customer samples',
      options: ['Owners', 'Prospects'],
      panels: [
        [
          'Preferences',
          'What do our customers value most?',
          'Top priorities',
          '%',
          'Feature',
          [
            ['Driving range', 38, 31],
            ['Comfort', 26, 32],
            ['Running costs', 22, 27],
            ['Connectivity', 14, 10],
          ],
        ],
        [
          'Offers',
          'Which drivers might respond to this offer?',
          'Offer responses',
          '%',
          'Driver group',
          [
            ['Commuters', 24, 17],
            ['Frequent travelers', 31, 26],
            ['City drivers', 22, 19],
            ['Weekend drivers', 16, 12],
          ],
        ],
        [
          'Channels',
          'How should we reach each audience?',
          'Preferred channels',
          '%',
          'Contact method',
          [
            ['Email', 36, 45],
            ['Mobile app', 31, 15],
            ['Text message', 22, 24],
            ['Phone call', 11, 16],
          ],
        ],
      ],
    },
    'compliance-sage': {
      title: 'Compliance Sage',
      source: 'Compliance samples',
      options: ['Fleet A', 'Fleet B'],
      panels: [
        [
          'Reporting',
          'Which reporting topics need a review?',
          'Open reviews',
          'reviews',
          'Topic',
          [
            ['Emissions', 12, 8],
            ['Battery lifecycle', 9, 15],
            ['Vehicle approvals', 6, 9],
            ['Materials', 4, 2],
          ],
        ],
        [
          'Records',
          'How complete are our supporting records?',
          'Record coverage',
          '%',
          'Records',
          [
            ['Battery identifiers', 97, 94],
            ['Production dates', 96, 99],
            ['Usage history', 88, 91],
            ['Service logs', 86, 89],
          ],
        ],
        [
          'Missing data',
          'Where do our records have gaps?',
          'Missing entries',
          'gaps',
          'Record type',
          [
            ['Service logs', 14, 11],
            ['Usage history', 12, 9],
            ['Production dates', 4, 1],
            ['Battery identifiers', 3, 6],
          ],
        ],
      ],
    },
  }

  window.RavityWalkthroughs.register('sage', (surface, key, { logo, base, interact }) => {
    const sample = examples[key]
    const quality = key === 'quality-sage'
    const title = sample ? sample.title : quality ? 'Quality Sage' : 'Fleet Sage'
    const questions = sample
      ? sample.panels.map((p) => p[1])
      : quality
        ? prompts.quality
        : prompts.fleet
    const steps = sample
      ? sample.panels.map((p) => p[0])
      : quality
        ? ['Fault codes', 'By system', 'By model']
        : ['Performance', 'Directory', 'Fuel data']
    const host = document.createElement('div')
    const shadow = host.attachShadow({ mode: 'open' })
    const style = document.createElement('style')
    style.textContent = css
    const stage = document.createElement('main')
    stage.setAttribute('aria-label', title)
    stage.classList.toggle('sample', !!sample)
    const source = logo?.currentSrc || logo?.src || new URL('RavityLogo.png', base).href
    shadow.append(style, stage)
    surface.append(host)
    let step = 0,
      index = 0,
      mode = 0,
      query = false,
      compact = false,
      portrait = false,
      menu = false

    function faults() {
      const prefix = Object.keys(systems)[mode - 1]
      const data = prefix ? codes.filter(([code]) => code[0] === prefix) : codes
      const [name, count] = data[index]
      const amount = sum(data),
        family = systems[name[0]]
      const pageSize = data.length > 5 ? Math.ceil(data.length / 2) : data.length
      const page = compact && index >= pageSize ? pageSize : 0
      const range = page ? '1–' + pageSize : pageSize + 1 + '–' + data.length
      const type = prefix ? systems[prefix].toLowerCase() + ' ' : ''
      return {
        title: 'Fault codes',
        tools:
          filter('Filter by system', ['All systems', ...Object.values(systems)], mode) +
          (compact && data.length > 5
            ? control(
                'page',
                'Show ' + range,
                'data-page="' + (page ? 0 : pageSize) + '" aria-label="Show codes ' + range + '"',
              )
            : ''),
        answer: `<p><strong>${name}</strong> ${index === 0 ? 'is the most frequent ' + type + 'code, with' : 'accounts for'} <strong>${fmt(count)}</strong> of the ${fmt(amount)} ${type}faults shown.</p><p>${prefix ? `${systems[prefix]} faults account for <strong>${percent(amount, total)}</strong> of the ${fmt(total)} faults across all systems.` : `The top five codes account for <strong>${percent(sum(codes.slice(0, 5)), total)}</strong> of all occurrences in this list.`}</p>`,
        metrics:
          stat(fmt(amount), 'Occurrences across ' + data.length + ' codes') +
          stat(percent(count, amount), name + ' share', count / amount),
        summary: `${name} · ${family} · ${fmt(count)} of ${fmt(amount)} faults (${percent(count, amount)})`,
        labels: ['Code', 'Occurrences'],
        content: `<div class="rowset codes" style="max-height:${compact ? 160 : data.length * 76}px">${data
          .slice(page, compact ? page + pageSize : data.length)
          .map(([code, v], i) => row(i + page, index, code, fmt(v), v / data[0][1]))
          .join('')}</div>`,
      }
    }
    function systemView() {
      const [id, amount] = bySystem[index]
      const members = codes.filter(([code]) => code[0] === id)
      const group = systems[id]
      return {
        title: 'Faults by system',
        tools: control('drill', 'View codes ' + icon('arrow')),
        answer: `<p><strong>${group} faults</strong> account for ${percent(amount, total)} of all occurrences across the ten codes.</p><p>${members[0][0]} is the most frequent code in this group, with <strong>${fmt(members[0][1])} occurrences</strong>.</p>`,
        metrics:
          stat(fmt(amount), group + ' faults') +
          stat(percent(amount, total), 'Share of all faults', amount / total),
        summary: `${group} · ${members.length} codes · ${percent(amount, total)} of ${fmt(total)} occurrences`,
        labels: ['System', 'Occurrences'],
        content: `<div class="rowset systems">${bySystem.map(([k, v], i) => row(i, index, systems[k], fmt(v), v / bySystem[0][1], k + ' codes')).join('')}</div><div class="note"><strong>${group} codes</strong><br>${members.map(([v]) => v).join(' · ')}</div>`,
      }
    }
    function modelView() {
      const col = mode ? 1 : 2
      const data = [...models].sort((a, b) => b[col] - a[col])
      const [model, vehicles, rate] = data[index]
      const count = sum(models)
      return {
        title: compact || portrait ? 'By model' : 'Model comparison',
        tools: filter('Compare model variants by', ['Codes per vehicle', 'Vehicle count'], mode),
        answer: `<p>The <strong>${model}</strong> averaged <strong>${rate} codes</strong> per vehicle across ${vehicles} vehicles.</p><p>The five variants shown range from 50 to 53.2 codes per vehicle.</p>`,
        metrics: stat(vehicles, 'Vehicles in this group') + stat(rate, 'Codes per vehicle'),
        summary: `${model} · ${vehicles} vehicles · ${rate} codes per vehicle`,
        labels: ['Model variant', mode ? 'Vehicles' : 'Codes per vehicle'],
        content: `<div class="rowset models">${data.map((m, i) => row(i, index, m[0], m[col], m[col] / data[0][col], mode ? m[2] + ' codes per vehicle' : m[1] + ' vehicles')).join('')}</div><div class="note">${count} vehicles across five model variants.</div>`,
      }
    }
    function directory() {
      const name = fleets[index]
      const queryText = `db.fleet_vehicles_agent.find(
  { fleet_name: "${name}",
    fuel_type: "Diesel" },
  { fleet_name: 1, _id: 0 }
)`
      return {
        title: 'Fleet directory',
        tools: control(
          'query',
          icon('code') + (query ? 'Show fleets' : 'View query'),
          'aria-pressed="' + query + '"',
        ),
        answer: `<p>The directory lists four fleets but no fuel types. It can’t confirm whether <strong>${name}</strong> has diesel vehicles.</p><p>Look up the fuel type for each vehicle in this fleet to check.</p>`,
        metrics: stat('4', 'Fleet names found') + stat('0', 'Fuel types recorded'),
        summary: query
          ? `Suggested query for ${name}`
          : `${name} · No fuel type recorded. Diesel use is unknown.`,
        labels: query ? null : ['Fleet name', 'Fuel type'],
        content: query
          ? `<div class="codeblock"><div class="caption">Suggested query</div><pre>${queryText}</pre></div><div class="note">The query is an example. No vehicle records have been retrieved.</div>`
          : `<div class="rowset directory">${fleets.map((fleet, i) => `<button type="button" class="row" data-id="row-${i}" aria-pressed="${index === i}">${icon('truck', 25)}<span class="name">${fleet}</span><span class="entry">Unavailable</span></button>`).join('')}</div><div class="note">Select a fleet to see how to check its fuel type.</div>`,
      }
    }
    function performanceView() {
      const [heading, , data, measure] = metrics[mode]
      const [name, value] = data[index]
      const ranking = mode === 3
      const caption =
        mode === 0
          ? 'Crash events'
          : ranking
            ? 'Rank'
            : mode === 1
              ? 'Average temperature'
              : 'Average speed'
      const units = mode === 1 || mode === 2 ? 'No units were recorded.' : ''
      const info = [
        `<strong>${name}</strong> recorded <strong>${value} of 13</strong> crash events in the two fleets shown.`,
        `The average coolant temperature for <strong>${name}</strong> was <strong>${value}</strong>. ${units}`,
        `Average speed for <strong>${name}</strong> was <strong>${value}</strong>. ${units}`,
        `<strong>${name}</strong> ranks <strong>${['first', 'second', 'third'][value - 1]}</strong> among the three fleets for green driving.`,
      ]
      return {
        title: heading,
        tools: filter(
          'Choose performance measure',
          metrics.map((m) => m[1]),
          mode,
        ),
        answer: `<p>${info[mode]}</p><p>The dashboard covers 45 vehicles. Use the menu to compare driving scores, crashes, coolant temperature or speed.</p>`,
        metrics:
          stat(45, 'Vehicles') +
          stat(ranking ? '#' + value : value, caption, mode === 0 ? value / 13 : undefined),
        summary: `${name} · ${caption} ${value}${units ? ' · Units not recorded' : ''}`,
        labels: [mode === 2 ? 'Region' : 'Fleet', measure],
        content: `<div class="rowset compare">${data.map(([group, val], i) => row(i, index, group, ranking ? '#' + val : val, ranking ? (4 - val) / 3 : val / data[0][1])).join('')}</div><div class="note">${units || (ranking ? 'The highest green driving score ranks first.' : '13 crash events across the two fleets shown.')}</div>`,
      }
    }
    function fuel() {
      const selected = index === 0
      const share = selected ? 81 : 19,
        value = selected ? '55K' : '13K'
      const name = selected ? 'Unspecified' : 'Fuel code 1'
      const pair = (i, label, reading) =>
        `<button type="button" class="row" data-id="row-${i}" aria-pressed="${index === i}">${label}<br><b>${reading}</b></button>`
      return {
        title: 'Fuel rail pressure',
        tools: filter('Display values as', ['Readings', 'Share'], mode),
        answer: `<p><strong>${name}</strong> accounts for <strong>${share}%</strong> of the reported pressure total.</p><p>No fleet names or pressure units are given. Fuel code 1 has no label, so it cannot confirm diesel use.</p>`,
        metrics: stat('68K', 'Pressure total') + stat(share + '%', name + ' share', share / 100),
        summary: `${name} · ${value} (${share}%) · Diesel use is unknown.`,
        labels: ['Pressure total', 'By fuel type'],
        content: `<div class="fuel"><div>Total<br><b>${mode ? '100%' : '68K'}</b></div>
          <svg viewBox="0 0 400 233" aria-hidden="true">
            <path fill="${selected ? '#ffa2c9' : '#d7e0e3'}" d="M10 49C180 49 220 7 390 7V108C220 108 180 150 10 150Z"/>
            <path fill="${selected ? '#d7e0e3' : '#ffa2c9'}" d="M10 150C180 150 220 182 390 182V206C220 206 180 174 10 174Z"/>
            <path fill="#67809e" d="M0 49h10v125H0z"/>
            <path fill="${selected ? '#ff3d8e' : '#8392a5'}" d="M390 7h10v101h-10z"/>
            <path fill="${selected ? '#8392a5' : '#ff3d8e'}" d="M390 182h10v24h-10z"/>
          </svg>
          <div>${pair(0, 'Unspecified', mode ? '81%' : '55K')}${pair(1, 'Fuel code 1', mode ? '19%' : '13K')}</div></div>
          <div class="note">The records include neither pressure units nor a label for fuel code 1.</div>`,
      }
    }

    function sampleView() {
      const [, , heading, unit, subject, data] = sample.panels[step]
      const active = mode + 1,
        other = mode ? 1 : 2
      const value = data[index][active]
      const secondary = data[index][other]
      const max = Math.max(...data.flatMap((item) => item.slice(1)))
      const label = (n) => (unit === '%' ? n + '%' : n + ' ' + unit)
      const metricLabel = (n) =>
        portrait && unit === 'kWh/100 km' ? n + ' <span class="unit">kWh/100 km</span>' : label(n)
      const name = data[index][0]
      const pair = sample.options
      const group = pair[mode],
        comparison = pair[1 - mode]
      const descriptions = {
        'engineering-sage': [
          `Energy use on ${name.toLowerCase()} averaged <strong>${label(value)}</strong> ${mode ? 'on the test track' : 'on the road'} and <strong>${label(secondary)}</strong> ${mode ? 'on the road' : 'on the test track'}.`,
          `The ${name.toLowerCase()} achieved <strong>${label(value)}</strong> ${mode ? 'on the test track' : 'on the road'} and <strong>${label(secondary)}</strong> ${mode ? 'on the road' : 'on the test track'}.`,
          `${group} tests flagged the ${name.toLowerCase()} <strong>${value} times</strong>. The other test group recorded <strong>${secondary} flags</strong>.`,
        ],
        'customer-sage': [
          `<strong>${label(value)}</strong> of ${group.toLowerCase()} and <strong>${label(secondary)}</strong> of ${comparison.toLowerCase()} chose ${name.toLowerCase()} as their top priority.`,
          `Among ${name.toLowerCase()}, <strong>${label(value)}</strong> of ${group.toLowerCase()} responded to the offer, compared with <strong>${label(secondary)}</strong> of ${comparison.toLowerCase()}.`,
          `<strong>${label(value)}</strong> of ${group.toLowerCase()} prefer ${name.toLowerCase()} contact, compared with <strong>${label(secondary)}</strong> of ${comparison.toLowerCase()}.`,
        ],
        'compliance-sage': [
          `${group} has <strong>${value} open reviews</strong> for ${name.toLowerCase()}. ${comparison} has <strong>${secondary}</strong>.`,
          `For ${name.toLowerCase()}, record coverage is <strong>${label(value)}</strong> in ${group} and <strong>${label(secondary)}</strong> in ${comparison}.`,
          `${group} has <strong>${value} missing entries</strong> in ${name.toLowerCase()}, compared with <strong>${secondary}</strong> in ${comparison}.`,
        ],
      }
      return {
        title: heading,
        tools: filter('Compare sample groups', pair, mode),
        answer: `<p>${descriptions[key][step]}</p><p>This preview uses illustrative data.</p>`,
        metrics: stat(metricLabel(value), pair[mode]) + stat(metricLabel(secondary), pair[1 - mode]),
        summary: `Sample · ${name} · ${unit === '%' ? label(value) : value} vs. ${label(secondary)}`,
        labels: [subject, unit === '%' ? 'Percentage' : unit],
        content: `<div class="rowset models">${data.map((record, i) => row(i, index, record[0], unit === '%' ? record[active] + '%' : record[active], record[active] / max, pair[1 - mode] + ': ' + label(record[other]))).join('')}</div>
         <div class="note">Select a row to compare the two groups.</div>`,
      }
    }

    const views = sample
      ? [sampleView, sampleView, sampleView]
      : quality
        ? [faults, systemView, modelView]
        : [performanceView, directory, fuel]
    function draw(focus = '', changed = true) {
      const view = views[step]()
      const active = shadow.activeElement
      const anchor = portrait && focus ? stage.querySelector('[data-id="' + focus + '"]') : null
      const previousTop = anchor?.getBoundingClientRect().top
      const eyebrow = portrait
        ? sample
          ? 'Coming soon · Sample data'
          : quality
            ? 'Vehicle diagnostics'
            : 'Fleet records'
        : sample
          ? sample.source
          : title
      const restore = active && active.matches(':focus-visible')
      const ask = `<aside class="${menu ? 'choices' : ''}"><div class="eyebrow">${icon('sparkle', 21)} ${eyebrow}</div>
          <h3>${questions[step]}</h3><div class="answer" aria-live="polite">${view.answer}</div>
          <div class="question-set"><div class="eyebrow">Ask another question</div>${questions.map((topic, i) => (i === step ? '' : `<button type="button" class="question" data-id="ask-${i}">${topic}${icon('arrow', 22)}</button>`)).join('')}</div></aside>`
      stage.innerHTML = `<header><div class="brand"><span><img alt="">Ravity</span><i></i>${title}</div>
        <div class="head-action desktop-only">${icon('records', 21)} ${sample ? 'Coming soon · Sample data' : quality ? 'Vehicle diagnostics' : 'Fleet records'}</div>
        <div class="compact-only">${control('menu', menu ? 'Back ' + icon('close', 17) : 'Questions ' + icon('down', 16), 'aria-expanded="' + menu + '"')}</div>
        </header>
        <section class="${changed ? 'enter' : ''}">
        ${ask}
        ${
          !compact || !menu
            ? `<article>
          <div class="top"><h2>${view.title}</h2><div class="controls">${view.tools}</div></div>
          <div class="metric-bar">${view.metrics}</div>
          <div class="small-answer" aria-live="polite">${view.summary}</div>
          ${view.labels ? `<div class="caption"><span>${view.labels[0]}</span><span>${view.labels[1]}</span></div>` : ''}
          ${view.content}
        </article>`
            : ''
        }
        </section>`
      stage.querySelector('.brand img').src = source
      if (portrait) {
        stage.querySelector('.fuel svg')?.setAttribute('preserveAspectRatio', 'none')
        // Keep the selected control under the finger if the explanation reflows.
        if (!focus || focus === 'menu' || (focus === 'filter' && !anchor)) stage.scrollTop = 0
        else if (anchor && stage.scrollTop > 0) {
          const next = stage.querySelector('[data-id="' + focus + '"]')
          if (next) stage.scrollTop += next.getBoundingClientRect().top - previousTop
        }
        if (query && focus === 'query') {
          const code = stage.querySelector('.codeblock')
          if (code)
            stage.scrollTop += Math.max(
              0,
              code.getBoundingClientRect().bottom - stage.getBoundingClientRect().bottom + 14,
            )
        }
      }
      if (!changed) {
        stage.querySelectorAll('.fill').forEach((el) => (el.style.animation = 'none'))
        stage.querySelectorAll('.answer,.small-answer').forEach((el) => el.classList.add('enter'))
      }
      if (restore) {
        const target =
          stage.querySelector('[data-id="' + focus + '"]') ||
          stage.querySelector('article [aria-pressed=true]') ||
          stage.querySelector('.question')
        target?.focus({ preventScroll: true })
      }
    }
    function select(next) {
      if (!Number.isInteger(next) || next < 0 || next >= steps.length) return
      step = next
      index = 0
      mode = views[step] === performanceView ? 3 : 0
      query = menu = false
      draw()
    }
    function click(event) {
      const button = event.target.closest('button')
      if (!button) return
      const id = button.dataset.id
      const [action, value] = id.split('-')
      if (action === 'ask') {
        select(Number(value))
        interact(step)
        return
      }
      if (action === 'drill') {
        step = 0
        mode = index + 1
        index = 0
        draw('filter')
        interact(step)
        return
      }
      if (action === 'row') index = Number(value)
      if (action === 'page') index = Number(button.dataset.page)
      if (action === 'query') query = !query
      if (action === 'menu') menu = !menu
      draw(id, action !== 'row')
      interact()
    }
    stage.addEventListener('click', click)
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('select')) interact()
    })
    stage.addEventListener('change', (event) => {
      if (!event.target.matches('select')) return
      mode = Number(event.target.value)
      index = 0
      draw('filter')
      interact()
    })
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu) {
        e.stopPropagation()
        menu = false
        draw('menu')
        interact()
      }
      if (e.key === 'Tab' || e.target.matches('select')) interact()
    })
    function resize() {
      const w = surface.clientWidth
      if (!w) return
      const tall = surface.hasAttribute('data-portrait')
      const small = !tall && w < 610
      stage.style.transform = tall ? 'none' : 'scale(' + w / (small ? 480 : 1200) + ')'
      if (small !== compact || tall !== portrait) {
        portrait = tall
        compact = small
        menu = false
        stage.scrollTop = 0
        host.toggleAttribute('data-tall', portrait)
        stage.classList.toggle('portrait', portrait)
        stage.classList.toggle('compact', compact)
        draw()
      }
    }
    resize()
    return {
      steps,
      select,
      resize,
      destroy() {
        host.remove()
      },
    }
  })
})()
