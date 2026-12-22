import { walkthrough } from './walkthroughs.mjs'
import {
  nav,
  read,
  list,
  img,
  esc,
  num,
  cta,
  intro,
  label,
  demo,
  icon,
  link,
  stats,
  quotes,
  imageButton,
  textLink,
} from './common.mjs'
import { road } from './sections.mjs'
const connected = read('platforms')['connected-mobility']
const bullets = (arr) => `<ul class="bullets">${list(arr, (s) => `<li>${esc(s)}</li>`)}</ul>`
function hero({ hero, name }, art, category, slug) {
  const backdrop =
    slug === 'connected-mobility'
      ? road().replace('loading="lazy"', 'fetchpriority="high"')
      : img(art, '', 'cover', true)
  return `<section class="interior invert art-${art}">${backdrop}<div class="wrap">
 <div class="crumb">${label(category)}<span>/</span>${esc(name)}</div>
 <h1>${esc(hero.title)}</h1><p class="lede">${esc(hero.description)}</p>${demo()}</div></section>`
}
// Keep short compounds and numeric ranges on the same line.
const terms = (text) => esc(text).replace(/\b\w+(?:[-–]\w+)+%?/g, '<span class="term">$&</span>')
const facts = (items) =>
  `<div class="articles">${list(items, (item, i) => `<article><span class="mono">${num(i + 1)} / ${num(items.length)}</span><h3>${terms(item.title)}</h3><p>${terms(item.description)}</p>${item.bullets ? bullets(item.bullets) : ''}</article>`)}</div>`
function overview(data) {
  const block = data.overview || data.challenges
  const heading = intro(data.overview ? 'Overview' : 'The challenge', block.title, block.description)
  return `<section class="wrap spaced overview">${heading.replace(esc(block.title), () => terms(block.title))}
 ${facts(block.items)}${block.items[0].graphic ? architecture(block.items) : ''}</section>`
}
function architecture(items) {
  return `<div class="arch">${list(items, (item) => {
    const g = item.graphic
    return `<details><summary>${esc(item.title)} ${icon('plus', 24)}</summary>${
      g.columns
        ? `<div class="arch-grid">${list(g.columns, (c) => `<div><h4>${esc(c.title)}</h4>${c.subtitle ? `<p>${esc(c.subtitle)}</p>` : ''}${c.hub ? `<b>${esc(c.hub)}</b>` : ''}${list(c.items, (t) => `<p><strong>${esc(t.title)}</strong>${t.description ? '<br>' + esc(t.description) : ''}</p>`)}</div>`)}</div>`
        : `<div class="arch-row">${bullets(g.inputs)}${icon('right')}<h4>${esc(g.title)}</h4>${icon('right')}<p>${esc(g.outputs.join(', '))}</p></div>`
    }</details>`
  })}</div>`
}
function tabs(id, titles, body, desc) {
  return `<div data-tabs class="${id}"><div class="tabbar" role="tablist" aria-label="${esc(desc)}" style="--tab-count:${titles.length}">
 ${list(
   titles,
   (
     name,
     i,
   ) => `<button type="button" id="${id}-tab-${i}" aria-selected="${!i}" role="tab" tabindex="${i ? -1 : 0}" aria-controls="${id}-panel-${i}">
 <span class="tab-index mono" aria-hidden="true">${num(i + 1)}</span>
 <span class="tab-label">${esc(name)}</span>${id === 'features' ? icon('down', 17) : ''}</button>`,
 )}</div>
 ${list(titles, (_, i) => `<div role="tabpanel" tabindex="0" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}" ${i ? 'hidden' : ''}>${body(i)}</div>`)}</div>`
}
function media(tab) {
  const tour = walkthrough(tab.title, tab.asset, tab.alt)
  if (tour) return tour
  const illustration = tab.asset.includes('/concepts/')
  const caption = illustration ? 'Illustration' : 'Illustrative preview'
  const preview = imageButton(
    tab.title,
    tab.asset,
    `<span class="panel-image"><img src="/assets/${tab.asset}" width="1440" height="960" loading="lazy" alt="${esc(tab.alt)}"></span>
     <span class="preview-caption"><span>${caption}</span><strong>${icon('expand', 17)}Enlarge</strong></span>`,
    illustration ? 'screen illustration' : 'screen',
  )
  return preview
}
function agents(t, i) {
  const plate = t.plate || ['quality', 'engineering', 'fleet', 'customer'][i]
  return `<div class="feature-split agent-feature"><div class="agent-intro">
 <img src="/assets/interfaces/${plate}.svg" alt="" loading="lazy" width="380" height="380">
 ${t.heading ? label(esc(t.heading)) : ''}<h3>${esc(t.title)}</h3>${t.description ? `<p>${esc(t.description)}</p>` : ''}${bullets(t.outcomes)}</div>
 <div class="agents">${list(t.agents, (a, j) => `<div><span class="mono">${num(j + 1)}</span><div><h4>${esc(a.title)}</h4><p>${esc(a.description)}</p></div></div>`)}</div></div>`
}
function suite(data) {
  const s = data.suite || data.platform
  if (!s) return ''
  return `<section id="capabilities" class="showcase spaced"><div class="wrap">${intro(s.subtitle ? 'Connected Mobility' : 'Capabilities', s.subtitle || s.title, s.description)}
 ${tabs(
   'features',
   s.tabs.map((t) => t.label || t.title),
   (i) => {
     const t = s.tabs[i]
     if (t.agents) return agents(t, i)
     return `<div class="feature-split"${t.anchor ? ` id="${esc(t.anchor)}"` : ''}><div class="feature-copy">${t.comingSoon ? label('Coming soon') : ''}<h3>${esc(t.title)}</h3><p>${esc(t.description)}</p>${t.link ? textLink(t.link.href, t.link.label) + ' ' : ''}${textLink('/request-demo', 'Request a demo')}</div>${media(t)}</div>${t.diagram ? architecture([connected.overview.items[1]]) : ''}`
   },
   'Capabilities',
 )}</div></section>`
}
function pipeline() {
  const d = connected.diagram
  return `<section class="pipeline invert spaced"><div class="wrap">${intro('Data platform', d.title)}
 <canvas class="signal-flow" aria-hidden="true"></canvas>
 ${tabs(
   'stages',
   d.steps.map((t) => t.title),
   (i) => {
     const st = d.steps[i]
     return `<div class="stage"><div><h3>${esc(st.subtitle)}</h3><p>${esc(st.description)}</p></div>${stats(st.stats)}</div>`
   },
   'Data processing stages',
 )}
 <details class="source-list"><summary>Data sources and delivery channels ${icon('plus')}</summary><div><div><h3>Data sources</h3>${bullets(d.inputs)}</div><div><h3>Delivery channels</h3>${bullets(d.outputs)}</div></div></details></div></section>`
}
function results(data) {
  const block = data.impact || data.outcomes
  const metric = block.stats || block.items.filter((i) => i.type === 'stats').flatMap((i) => i.stats)
  const references = block.quotes || block.items.filter((i) => i.type === 'quote')
  const stories = block.items?.filter((i) => i.type === 'story') || []
  return (
    `<section class="wrap results spaced">${intro(block.label || 'Results', block.title, block.description)}
 ${metric.length ? stats(metric) : ''}
 ${stories.length ? `<div class="stories">${list(stories, (t) => `<div>${t.title ? `<h3>${esc(t.title)}</h3>` : ''}<p>${esc(t.description)}</p></div>`)}</div>` : ''}
 ${!references.length ? textLink('/customers', 'Explore case studies') : ''}</section>` +
    (references.length ? quotes(references, 'Customer perspective') : '')
  )
}
export function detail(data, art, category, slug) {
  return (
    hero(data, art, category, slug) +
    overview(data) +
    suite(data) +
    (data.diagram || data.challenges ? pipeline() : '') +
    results(data) +
    cta(data.cta)
  )
}
