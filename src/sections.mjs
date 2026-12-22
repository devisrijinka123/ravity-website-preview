import { walkthrough } from './walkthroughs.mjs'
import { esc, icon, intro, list, nav, num, textLink } from './common.mjs'
import fs from 'node:fs'

export function road() {
  const d = fs.readFileSync(new URL('./content/road.txt', import.meta.url), 'utf8')
  return `<div class="road-scene"><img src="/assets/img/switchback.webp" alt="A winding road through a forest" loading="lazy">
 <svg viewBox="0 0 1500 844" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
 <path d="${d}" class="route-line" fill="none" stroke="#ffffff" stroke-width="2" stroke-opacity=".6" stroke-dasharray="6 10"/>
 <path d="${d}" class="route-path" fill="none" stroke="#ff4190" stroke-width="4" pathLength="1" stroke-dasharray=".45 1"/>
 <g class="road-car" transform="translate(1084 378) rotate(166)"><circle r="53" fill="#ff409033" stroke="#ff5a9f" stroke-width="2"/><image href="/assets/img/car.webp" x="-26" y="-13" width="52" height="26"/></g></svg></div>`
}

const layers = [
  [
    'Connected Mobility',
    'Combine telemetry, component records and environmental data in a single model of each vehicle.',
    '/platform/connected-mobility',
  ],
  [
    'Sage AI',
    'Ask questions about vehicle performance, find patterns and trace faults back to their source.',
    '/platform/sage-ai',
  ],
  [
    'Agents of Mobility',
    'AI agents handle routine tasks for engineering, quality, sales and fleet teams around the clock.',
    '/platform/agents-of-mobility',
  ],
  [
    'Business Products',
    'Deliver connected services to drivers, improve vehicle quality and turn fleet data into revenue.',
    '/product/quality-intelligence',
  ],
]

function preview(title, asset, alt) {
  return `<div data-art hidden>${walkthrough(title, asset, alt, 'platform')}</div>`
}

export function platform() {
  return `<section id="platform" class="invert platform spaced"><div class="wrap">
  ${intro('Platform', 'From vehicle data to decisions.')}
  <div class="layer-layout">
    <div class="visuals">
      <div data-art class="vehicle-model">
        <canvas data-vehicle aria-label="A connected vehicle shown as a point cloud" role="img"></canvas>
        <div class="rotation-tip" hidden>
          <svg viewBox="0 0 24 16" width="22" height="16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 13c5-.4 8-2.4 8-5s-4-5-10-5S2 5 2 8c0 2.2 3 4.4 8 5m-2-3 2 3-3 2"/></svg>
          <span>Drag to rotate</span><span>Use arrow keys to rotate</span>
        </div>
      </div>
      ${preview('Quality Sage', 'interfaces/sage/quality-sage.webp', 'Quality Sage compares the most frequent diagnostic trouble codes.')}
      ${preview('Road condition analysis', 'interfaces/solutions/road-condition.webp', 'A trip map and road surface data recorded by the vehicle.')}
      ${preview('Connected app', 'interfaces/products/b2c-connected-app.webp', 'The Ravity app shows a vehicle, remote controls and a weekly driving report.')}
    </div>
    <div class="layer-controls">${list(
      layers,
      ([title, description, url], i) =>
        `<div class="layer">
        <h3><button class="layer-button" aria-expanded="${!i}" aria-controls="layer-${i}"><span class="mono" aria-hidden="true">${num(i + 1)}</span>${title}${icon('plus', 21)}</button></h3>
        <div class="layer-copy" id="layer-${i}" ${i ? 'hidden' : ''}><div><p>${description}</p>${textLink(url, 'Explore ' + title)}</div></div>
      </div>`,
    )}</div>
  </div></div></section>`
}

const examples = {
  'vehicle-engineering': [
    'Battery and charging analytics',
    'walkthrough.webp',
    'Ravity’s electric vehicle dashboard with a digital twin and charging history.',
  ],
  'sales-and-marketing': [
    'Connected app for drivers',
    'interfaces/products/customer-mobile-app.webp',
    'The connected app shows a personal driving score and the vehicle’s location.',
  ],
  'after-sales-and-customer-service': [
    'Driver coaching',
    'interfaces/solutions/driver-coaching.webp',
    'Driving scores and coaching priorities for a selected driver.',
  ],
  'fleet-management': [
    'Fleet overview',
    'interfaces/products/fleet-platform.webp',
    'A fleet map with vehicle locations and availability.',
  ],
  quality: [
    'Defect correlation',
    'interfaces/solutions/defect-correlation.webp',
    'A comparison of performance metrics for vehicles with and without defects.',
  ],
  'regulatory-and-sustainability': [
    'Battery passport',
    'interfaces/solutions/battery-passport.webp',
    'A battery’s specifications and lifecycle history.',
  ],
}

function solutionPreview([, slug], index) {
  const [title, asset, alt] = examples[slug]
  return `<div class="team-example" ${index ? 'hidden' : ''}>${walkthrough(title, asset, alt, 'solution')}</div>`
}

export function solutions() {
  const teams = nav[1][2]
  return `<section id="solutions" class="solutions wrap spaced">${intro('Solutions', 'One platform for every team.')}
  <div class="solutions-show">
    <div class="solutions-list">${list(
      teams,
      ([name, slug], i) =>
        `<a class="row-link" href="/solution/${slug}" ${i ? '' : 'data-active'}>${esc(name)}${icon('ne', 22)}</a>`,
    )}</div>
    <div class="demo-preview" role="group" aria-label="Solution previews">
      <div>${list(teams, solutionPreview)}</div>
      <div class="preview-controls">
        <button class="round" aria-label="Previous solution preview">${icon('left')}</button>
        <button class="round" aria-label="Next solution preview">${icon('right')}</button>
      </div>
    </div>
  </div></section>`
}
