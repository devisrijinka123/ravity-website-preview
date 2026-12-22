'use strict'
// A real application window. Its views share typography, navigation and control behavior.
window.RavityDashboard = function (surface, logo, { section, title, family, key, css = '' }) {
  const root = surface.shadowRoot || surface.attachShadow({ mode: 'open' })
  root.innerHTML = `<style>
   :host{display:block;isolation:isolate;text-align:left;color-scheme:light;letter-spacing:normal;text-transform:none}
   *,:before,:after{box-sizing:border-box}
   [hidden]{display:none!important}
   .rd-app {
    --ink:#171e22;--muted:#4f637c;--accent:#ed3b85;--line:#e1e7ee;
    width:960px;height:640px;position:absolute;top:0;left:0;overflow:hidden;
    font:430 14px/1.35 Inter,Arial,sans-serif;font-feature-settings:"cv11" 1,"tnum" 1;
    color:#171e22;background:#f3f5f8;letter-spacing:-.018em;
    transform-origin:0 0;-webkit-font-smoothing:antialiased
   }
   button,input,select,textarea{font:inherit;color:inherit;letter-spacing:inherit}
   button{padding:0;cursor:pointer;appearance:none;background:none;border:0;text-align:inherit;-webkit-tap-highlight-color:transparent}
   button,select,a{touch-action:manipulation}
   button:focus-visible,select:focus-visible,input:focus-visible,a:focus-visible,[tabindex]:focus-visible{outline:3px solid #d91b6a;outline-offset:-3px;border-radius:6px}
   .rd-head,.rd-toolbar,.rd-controls,.rd-section,.rd-meta,.rd-brand{display:flex;align-items:center}
   .rd-head{height:52px;background:white;padding:0 24px;justify-content:space-between;border-bottom:1px solid #e1e7ee}
   .rd-brand{gap:6px;font:700 22px/1 Urbanist,Inter,sans-serif;letter-spacing:-.045em;color:#161b20}
   .rd-brand img{width:24px;height:24px;object-fit:contain}
   .rd-section{font-size:14px;font-weight:510;gap:17px}
   .rd-path{height:17px;width:1px;background:#cdd3db;transform:rotate(18deg)}
   .rd-meta{gap:8px;font-size:13px;color:#4e6179}
   .rd-meta:before{content:'';width:6px;height:6px;background:#5b728f;border-radius:50%}
   .rd-toolbar{justify-content:space-between;margin:0 24px;height:62px;gap:10px}
   .rd-title{font-size:25px;letter-spacing:-.043em;font-weight:560;line-height:1.15;margin:0}
   .rd-controls{gap:8px;flex-shrink:0}
   .rd-body{margin:0 24px;width:912px;height:506px;display:grid;gap:12px}
   h3,p,h4,dl,dd{margin:0}
   h3{font-size:16px;font-weight:590;letter-spacing:-.025em;line-height:1.3}
   strong{font-weight:580}
   .muted{color:#4f637c}
   .panel,.metrics{background:#ffffff;border-radius:9px;border:1px solid #e1e7ee;min-width:0;min-height:0}
   .panel{padding:16px}
   .metrics{display:flex;padding:12px 16px;align-items:center}
   .metrics>div{flex:1;min-width:0;padding:0 16px;border-left:1px solid #e1e7ee}
   .metrics>div:first-child{border-left:0;padding-left:0}
   .metrics>div:last-child{padding-right:0}
   .metrics>div>span{display:block;color:#4f637c;line-height:1.3;font-size:13px}
   .metrics>div>strong{display:block;font-size:24px;letter-spacing:-.04em;font-weight:540;margin-top:5px;line-height:1.1}
   .segments{display:inline-flex;align-items:center;padding:3px;border-radius:8px;background:#e3e9f0;gap:2px}
   .segments button,.control{display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;padding:7px 13px;line-height:1.35;font-size:14px;font-weight:510;transition:background-color .2s,color .2s,box-shadow .2s;cursor:pointer;border-radius:6px}
   .segments button{color:#4b5e75}
   .segments button:hover{background:#ffffff85;color:#141b1e}
   .segments button[aria-pressed=true]{background:#ffffff;color:#11181b;box-shadow:0 1px 3px #152d3517,0 0 0 1px #152d3508}
   .control{border:1px solid #dadee4;background:white;min-height:36px}
   .control:hover{border-color:#9fabba;background:#f7f9fb}
   .rd-body :where(button,select,input):disabled{cursor:default}
   ${css}
/* On narrow portrait displays the same controls reflow into a single reading column. */
.rd-app.portrait{width:500px;height:auto;min-height:100%;position:relative;padding-bottom:16px;transform:none;overflow:visible}
.portrait .rd-head{height:52px;padding:0 16px}
.portrait .rd-section{gap:12px}
.portrait .rd-toolbar{margin:0 16px;align-items:flex-start;flex-direction:column;height:auto;gap:11px;padding:14px 0}
.portrait .rd-title{font-size:24px}
.portrait .rd-controls{min-height:38px;max-width:468px;justify-content:flex-start}
.portrait .rd-body{display:flex;margin:0 16px;width:468px;height:auto;flex-direction:column;gap:12px}
.portrait .rd-body>*{width:100%;flex-shrink:0}
.portrait .rd-body .metrics{height:auto!important;display:grid;grid-template-columns:repeat(2,1fr);gap:15px 0}
.portrait .metrics>div:nth-child(odd){border:none;padding-left:0}
.portrait .metrics>div>span{font-size:14px}
.portrait .metrics>div>strong{font-size:23px}
.portrait .eng-visual{height:268px}
.portrait .eng-visual + .eng-card{height:auto;gap:9px}
.portrait .eng-visual + .eng-card .eng-line{height:36px}
.portrait .eng-visual ~ .eng-card:last-child{height:169px}
.portrait .eng-visual ~ .eng-card:last-child .eng-plot{width:100%}
.portrait .eng{display:flex;flex-direction:column;height:auto}
.portrait .eng-card:has(.eng-bars){height:370px}
.portrait .eng-card:has(.eng-graph){height:439px}
.portrait .eng-node{width:29.7%;padding:8px}
.portrait .eng-node strong{font-size:13px}
.portrait[data-key=homologation] .rd-body>.panel{display:grid;grid-template-columns:1fr 1fr;gap:2px 10px;padding-top:12px}
.portrait[data-key=homologation] .eng-group{margin:0;padding:6px 0;border-top:0}
.portrait[data-key=homologation] .eng-field{height:34px}
.portrait[data-key=homologation] .eng-summary{grid-column:1/-1;margin:4px 0 0!important;padding:10px;display:flex;align-items:center;justify-content:space-between}
.portrait[data-key=homologation] .eng-summary p{margin:0}
.portrait[data-key=homologation] .rd-body>.panel h3{grid-column:1/-1;margin-bottom:5px}
.portrait[data-key=homologation] .eng-group:nth-child(4){grid-column:2;grid-row:2}
.portrait[data-key=homologation] .eng-card{height:220px}
.portrait[data-key=homologation] .eng-head{flex-wrap:wrap}
.portrait[data-key=homologation] .eng-table{font-size:13px}
.portrait[data-key=homologation] .eng-table :is(td,th){padding:0 4px}
.portrait .pack{height:316px}
.portrait .reading{height:351px}
.portrait .wide{height:155px}
.portrait .wide:has(.carbon-row){height:auto;padding-bottom:17px}
.portrait .carbon-row{gap:5px;display:grid;grid-template-columns:1fr 1fr}
.portrait .wide .timeline span,.portrait .wide .timeline b{font-size:12px;letter-spacing:-.04em}
.portrait .a-list{height:auto;max-height:330px;overflow-y:auto}
.portrait .a-list>*{flex-shrink:0}
.portrait .a-graph{height:296px}
.portrait .a-graph:has(.a-radar){height:510px}
.portrait .a-graph.a-full{height:200px}
.portrait .a-smallcard{padding:14px 9px}
.portrait .a-smallcard span{font-size:12px}
.portrait .a-cards{gap:7px;order:-1}
.portrait .a-totals{display:grid;grid-template-columns:1fr 1fr}
.portrait .a-count{width:auto;height:74px}
.portrait .a-count:nth-child(odd){border-left:none}
.portrait .a-count:nth-child(n+3){border-top:1px solid var(--line)}
.portrait .m-geo{height:320px}
.portrait .m-aside{height:322px}
.portrait .m-aside.m-fleet{height:410px}
.portrait .m-chart{height:189px}
.portrait .m-chart .m-bars{gap:3px}
.portrait .photo{height:382px}
.portrait[data-family=inspection] .rd-body>.panel{height:506px}
.portrait :is(.dual,.ix-body,.ix-fuel-grid,.ix-insure-top){display:flex;flex-direction:column;gap:12px;height:auto}
.portrait .dual>*{flex-shrink:0;height:416px}
.portrait .dual .atlas,.portrait .dual .incidents{height:314px}
.portrait .dual #side{height:416px}
.portrait .panel.timeline{height:195px}
.portrait .ix-history > *,.portrait .ix-fleet > *{height:506px}
.portrait .ix-fleet > .panel{order:-1}
.portrait .ix-fuel-grid > *{height:414px}
.portrait .ix-insure-top > *{height:284px}
.portrait .ix-insure > .ix-panel{height:218px}
.portrait .ix-history > .ix-panel:last-child{height:auto;min-height:548px}
.portrait[data-key=self-managed-fleet] .m-aside{height:376px}
.portrait[data-key=alerts] .dual .reveal{height:462px}
.portrait[data-key=maintenance] .dual .panel:not(.atlas){height:auto;min-height:275px}
.portrait .a-list:has(.a-metric){min-height:299px}
.portrait .ix-history .ix-metric{gap:10px}
.portrait .rd-body .eng-summary{overflow-wrap:anywhere}
.portrait .rd-head {gap:12px}
.portrait .rd-meta{white-space:nowrap}
.portrait .rd-section{line-height:1.12}
.portrait .segments button{min-height:38px}
.portrait .rd-body{padding-bottom:6px}
.portrait .eng-callout{bottom:12px}
.portrait .eng-visual .eng-pin{height:52px;width:52px}
.portrait .a-list:has(.a-vehicle) {max-height:305px}
.portrait .a-list:has(.a-driver){max-height:270px}

   @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
  </style>
  <div class="rd-app">
   <div class="rd-head">
    <div class="rd-section"><div class="rd-brand"><img alt="">Ravity</div><i class="rd-path"></i><span></span></div>
    <span class="rd-meta">Sample data</span>
   </div>
   <div class="rd-toolbar"><div class="rd-title"></div><div class="rd-controls"></div></div>
   <div class="rd-body"></div>
  </div>`
  root.querySelector('.rd-brand img').src = logo.src
  root.querySelector('.rd-section span').textContent = section
  root.querySelector('.rd-title').textContent = title
  const app = root.querySelector('.rd-app')
  app.dataset.family = family || ''
  app.dataset.key = key || ''
  const resize = () => {
    const narrow = surface.hasAttribute('data-portrait')
    const width = surface.clientWidth
    app.classList.toggle('portrait', narrow)
    app.style.zoom = narrow ? String(width / 500) : ''
    app.style.transform = narrow ? '' : 'scale(' + width / 960 + ')'
    if (!narrow) surface.scrollTop = 0
  }
  resize()
  return {
    root,
    body: root.querySelector('.rd-body'),
    controls: root.querySelector('.rd-controls'),
    resize,
    destroy: () => root.replaceChildren(),
  }
}
