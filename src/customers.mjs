import { read, esc, list, num, cta, img, label, icon, link, textLink } from './common.mjs'

const images = [
  'testing',
  'traffic',
  'underpass',
  'junction',
  'basalt',
  'performance',
  'fleet',
  'winter',
]

const related = [
  ['/platform/agents-of-mobility', 'Explore Agents of Mobility'],
  ['/product/quality-intelligence', 'Explore Quality Intelligence'],
  ['/solution/quality', 'Explore quality management'],
  ['/product/engineering-acceleration', 'Explore Engineering Acceleration'],
  ['/solution/fleet-management', 'Explore Fleet Management'],
  ['/product/customer-experience', 'Explore Customer Experience'],
  ['/solution/vehicle-engineering', 'Explore Vehicle Engineering'],
  ['/product/compliance-and-sustainability', 'Explore Compliance &amp; Sustainability'],
]

function column(title, points) {
  return `<div><h4>${title}</h4><ul>${list(points, (text) => `<li>${esc(text)}</li>`)}</ul></div>`
}

function study(item, i) {
  return `<details class="cs-study" id="case-${item.number}">
    <summary><h3>
      <span class="cs-no mono" aria-hidden="true">${item.number}</span>
      <span class="cs-thumb">${img(images[i])}</span>
      <span class="cs-heading"><span class="cs-topic mono">${esc(item.title)}</span>${esc(item.headline)}</span>
      <span class="cs-toggle">${icon('plus', 27)}</span>
    </h3></summary>
    <div class="cs-body">
      <div class="cs-context">
        <div><h4>Customer</h4><p>${esc(item.client)}</p></div>
        <div><h4>Challenge</h4><p>${esc(item.problem)}</p></div>
      </div>
      <div class="cs-columns">
        ${column('Solution', item.solution)}
        ${column('Scope', item.scope)}
        ${column('Benefits', item.benefits)}
      </div>
      ${textLink(...related[i])}
    </div>
  </details>`
}

export function customers() {
  const studies = read('cases')
  return `<section class="wrap cs-mast">
    <div class="cs-lead">
      <div>${label('Customers')}<h1>How teams use<br>vehicle data.</h1></div>
      <div class="cs-intro">
        <p class="lede">From India and Africa to the UK and continental Europe, Ravity customers predict failures, keep fleets moving and measure emissions.</p>
        ${link('#case-studies', 'Explore case studies', 'text-link', 'down')}
      </div>
    </div>
    ${img('crossing', 'An aerial view of vehicles crossing a long bridge over open water', 'cs-photo', true)}
  </section>
  <section id="case-studies" class="wrap spaced cs-list" aria-labelledby="cs-title">
    <h2 id="cs-title">Case studies <span class="mono">(${num(studies.length)})</span></h2>
    ${list(studies, study)}
  </section>${cta()}`
}
