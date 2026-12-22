import fs from 'node:fs'
export const read = (name) =>
  JSON.parse(fs.readFileSync(new URL('./content/' + name + '.json', import.meta.url)))
export const num = (n) => String(n).padStart(2, '0')
export const esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const list = (arr, fn) => arr.map(fn).join('')
export const nav = [
  [
    'Products',
    'product',
    [
      ['Quality Intelligence', 'quality-intelligence', 'nightfall'],
      ['Engineering Acceleration', 'engineering-acceleration', 'testing'],
      ['EV Intelligence', 'ev-intelligence', 'dawn'],
      ['Fleet Optimization', 'fleet-optimization', 'fleet', 'rfleet.ai'],
      ['Customer Experience', 'customer-experience', 'horizon'],
      ['Compliance & Sustainability', 'compliance-and-sustainability', 'canyon'],
    ],
  ],
  [
    'Solutions',
    'solution',
    [
      ['Vehicle Engineering', 'vehicle-engineering', 'performance'],
      ['Sales & Marketing', 'sales-and-marketing', 'traffic'],
      ['After Sales & Customer Service', 'after-sales-and-customer-service', 'underpass'],
      ['Fleet Management', 'fleet-management', 'highway'],
      ['Quality', 'quality', 'winter'],
      ['Regulatory & Sustainability', 'regulatory-and-sustainability', 'forest'],
    ],
  ],
  [
    'Platforms',
    'platform',
    [
      ['Connected Mobility', 'connected-mobility', 'pacific'],
      ['Sage AI', 'sage-ai', 'basalt'],
      ['Agents of Mobility', 'agents-of-mobility', 'motion'],
    ],
  ],
  ['Customers', 'customers', [['Case studies', '', 'expanse']]],
  [
    'Company',
    'company',
    [
      ['About us', 'about-us', 'glacier'],
      ['Join our team', 'join-Our-team', 'journey'],
    ],
  ],
]
const paths = {
  right: 'M3 12h17M13 5l7 7-7 7',
  left: 'M21 12H4m7-7-7 7 7 7',
  up: 'M12 21V3M5 10l7-7 7 7',
  down: 'M12 3v18m-7-7 7 7 7-7',
  ne: 'M5 19 19 5M6 5h13v13',
  chev: 'm5 9 7 7 7-7',
  plus: 'M4 12h16 M12 4v16',
  close: 'M5 5l14 14M5 19 19 5',
  menu: 'M2 8h20M2 16h20',
  check: 'M3 12l6 6L21 6',
  expand: 'M4 10V4h6M4 14v6h6m4 0h6v-6M14 4h6v6',
  play: 'M7 4.8v14.4L19 12Z',
  pause: 'M7 4h3v16H7zm7 0h3v16h-3z',
  pin: 'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0zm-4 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
}
export const icon = (name = 'right', size = 19) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="icon ic-${name}" fill="${['play', 'pause'].includes(name) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${name === 'pause' ? 0 : 1.6}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${name === 'plus' ? '<path d="M4 12h16"/><path class="vertical" d="M12 4v16"/>' : '<path d="' + paths[name] + '"/>'}</svg>`
export const mark = '<img class="symbol" src="/assets/RavityLogo.png" alt="" width="30" height="28">'
export const brand = `<a class="brand" href="/" aria-label="Ravity home">${mark}<span>Ravity</span></a>`
export const link = (url, label, kind = 'btn', arrow = 'ne') =>
  `<a href="${url}" class="${kind}">${label}${icon(arrow)}</a>`
export const demo = (kind = 'btn') => link('/request-demo', 'Request a demo', kind)
export const img = (src, alt = '', cl = '', eager = false) =>
  `<img ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" class="${cl}" src="/assets/img/${src}.webp" alt="${esc(alt)}">`
export const label = (text) => `<div class="kicker">${text}</div>`
export const signIn = link('https://platform.ravity.io', 'Sign in', 'sign-in')
export const controls = (context, amount) =>
  `<div class="controls"><span class="meter" aria-hidden="true"><span data-count>01</span><i style="--count:${amount}"></i>${num(amount)}</span>${context === 'slide' ? `<button class="round" data-motion aria-label="Play animation" hidden>${icon('play', 16)}${icon('pause', 16)}</button>` : ''}<button class="round" data-prev aria-label="Previous ${context}">${icon('left')}</button><button class="round" data-next aria-label="Next ${context}">${icon('right')}</button></div>`
export const slide = (html, i) => `<div data-slide ${i ? 'hidden' : ''}>${html}</div>`
const awardMark = ([name, id]) => `<img class="mark-${id}" src="/assets/marks/${id}.png" alt="${name}">`
const awardMarkCopy = ([, id]) => `<img class="mark-${id}" src="/assets/marks/${id}.png" alt="">`
// Customers and partners are shown as "Trusted by". Only real awards and recognition are
// listed under "Awards & recognition", which scrolls sideways.
const trustedBy = [
  ['Maruti Suzuki', 3],
  ['Morris Garages', 4],
  ['Porsche Carrera Cup', 5],
]
const recognition = [
  ['NVIDIA', 6],
  ['Microsoft', 7],
  ['Innovate UK', 2],
  ['NASSCOM AI', 1],
]
export const awards = () =>
  `<section class="awards trusted" aria-label="Trusted by"><div class="wrap"><h2>Trusted by</h2><div class="marks">${list(trustedBy, awardMark)}</div></div></section>
<section class="awards awards-scroll" aria-label="Awards and recognition"><div class="wrap"><h2>Awards &amp;<br> recognition</h2><div class="marks-scroll" tabindex="0" role="group" aria-label="Awards and recognition, scrolls sideways"><div class="marks-track"><div class="marks-set">${list(recognition, awardMark)}</div><div class="marks-set" aria-hidden="true">${list(recognition, awardMarkCopy)}</div></div></div></div></section>`
export function groupLinks(path, items, arrow = false) {
  return list(
    items,
    ([name, slug, , note]) =>
      `<a href="/${path}${slug ? '/' + slug : ''}">${name}${note ? `<small class="menu-note">${note}</small>` : ''}${arrow ? icon('right', 17) : ''}</a>`,
  )
}
export function header(route) {
  return `<a href="#main" class="skip">Skip to content</a>
 <header class="mast"><div class="wrap mast-inner">${brand}
 <nav id="mainnav" aria-label="Main">
 ${list(nav, ([name, path, items]) =>
   path == 'customers'
     ? `<a class="nav-item" href="/customers">Customers</a>`
     : `<div class="nav-group"><button class="nav-item" aria-expanded="false" aria-controls="nav-${path}">${name}${icon('chev', 13)}</button>
 <div hidden class="submenu" id="nav-${path}"><div class="wrap">
 <div class="menu-lead">${label(name)}<p>${{ product: 'Put vehicle data to work.', solution: 'Built for your team.', company: 'Meet Ravity.', platform: 'From signals to decisions.' }[path]}</p></div>
 <div class="menu-links">${groupLinks(path, items, true)}</div>
 <a class="menu-thumbnail" href="${path == 'company' ? '/company/join-Our-team' : '/customers'}">${img({ product: 'traffic', solution: 'basalt', company: 'journey', platform: 'junction' }[path])}<span>${path == 'company' ? 'Careers' : 'Customer stories'} ${icon('ne', 16)}</span></a>
 </div></div></div>`,
 )}
 <div class="nav-mobile">${signIn}${demo('btn dark-btn')}</div>
 </nav>
 <div class="actions">${signIn}${demo('btn small')}<button id="hamburger" aria-controls="mainnav" aria-expanded="false" aria-label="Open menu">${icon('menu', 24)}${icon('close', 24)}</button></div></div></header><div class="shade" hidden></div>`
}
export { cta, footer } from './closing.mjs'
export const textLink = (href, name = 'Learn more') => link(href, name, 'text-link', 'right')
export function intro(k, title, copy = '') {
  return `<div class="intro">${label(k)}<div><h2>${esc(title)}</h2>${copy ? `<p class="lede">${esc(copy)}</p>` : ''}</div></div>`
}
export const imageButton = (title, asset, content, cl = 'screen') =>
  `<button data-view="/assets/${asset}" data-title="${esc(title)}" class="${cl}">${content}</button>`
export { quotes } from './stories.mjs'
export function stats(items) {
  return `<div class="stats" style="--n:${items.length}">${list(
    items,
    ({ value, label }) =>
      `<div><b>${esc(value)
        .replace(/\sMillion/g, 'M')
        .replace(/\sBillion/g, 'B')
        .replace(/\sThousand/g, 'K')}</b><span>${esc(label)}</span></div>`,
  )}</div>`
}
