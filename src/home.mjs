import { platform, solutions } from './sections.mjs'
import {
  list,
  icon,
  link,
  demo,
  img,
  quotes,
  stats,
  slide,
  controls,
  awards,
  cta,
  label,
} from './common.mjs'
const stories = [
  [
    'gallery',
    'Intelligence for<br>connected mobility.',
    'Ravity’s AI helps automakers and fleet operators spot faults early, accelerate development and keep vehicles on the road.',
    'Explore the platform',
    '#platform',
  ],
  [
    'coast',
    'An AI workforce<br>for mobility.',
    'Agents of Mobility monitor vehicles, investigate quality issues and help your teams plan maintenance around the clock.',
    'Meet the agents',
    '/platform/agents-of-mobility',
  ],
  [
    'night',
    'Answers from<br>vehicle data.',
    'With Sage AI, engineering and operations teams can investigate faults and compare fleet performance in plain language.',
    'Explore Sage AI',
    '/platform/sage-ai',
  ],
]
// At 2.6 times the hero height the renderer widens the set. The panoramic
// source uses that same threshold and crops horizontally around its centre.
function hero() {
  return `<section class="hero invert" aria-label="Ravity overview" aria-roledescription="carousel" data-carousel data-hero>
 <div class="views" aria-hidden="true">${list(
   stories,
   ([art], i) => `<picture class="scene scene-${art}" ${i ? 'hidden' : ''}>
   <source media="(max-width: 740px)" srcset="/assets/drive/${art}-phone.webp">
   <source media="(max-width: 1023px)" srcset="/assets/drive/${art}-medium.webp">
   <source media="(min-width: clamp(1690px, 260svh - 343.2px, 2860px))" srcset="/assets/drive/${art}-pan.webp">
   <img src="/assets/drive/${art}-wide.webp" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
 </picture>`,
 )}<canvas class="drive"></canvas></div>
 <div class="wrap hero-inner">
 <div class="copy" aria-live="polite">${list(stories, ([art, title, body, cta, to], i) =>
   slide(
     `<${i ? 'h2' : 'h1'} class="hero-title">${title}</${i ? 'h2' : 'h1'}><p>${body}</p>
 <div class="hero-actions">${demo()}${link(to, cta, 'ghost', i ? 'right' : 'down')}</div>`,
     i,
   ),
 )}</div>
 <div class="hero-bottom">
 ${controls('slide', 3)}</div></div>
 </section>`
}
const outcomes = [
  [
    'drive-at-dusk',
    'Improve the ownership experience',
    'Use driving patterns and vehicle health to anticipate service needs and personalize support.',
    'customer-experience',
  ],
  [
    'junction',
    'Open new revenue streams',
    'Offer connected services that drivers can purchase throughout the life of their vehicle.',
    'customer-experience',
  ],
  [
    'assembly',
    'Accelerate development',
    'Show engineers how components perform on the road so they can refine the next design.',
    'engineering-acceleration',
  ],
]
function impact() {
  return `<section class="wrap impact spaced" id="impact" aria-labelledby="outcomes-heading">
  <div class="impact-top">${label('Business impact')}<h2 id="outcomes-heading">Vehicle data in practice.</h2></div>
  <div class="impact-links">${list(
    outcomes,
    ([, title, copy, slug]) => `<a class="outcome" href="/product/${slug}">
    <div><h3>${title}</h3><p>${copy}</p></div>${icon('ne', 22)}
  </a>`,
  )}</div>
  <div class="impact-stills" aria-hidden="true">${list(outcomes, ([art], i) => img(art, '', i === 0 ? 'current' : ''))}</div>
  </section>`
}
const clientQuotes = [
  {
    quote:
      'We selected Ravity because of their existing knowledge and capability around using Telematics data to understand road condition and other use cases.',
    author: 'Quality Head',
  },
  {
    quote:
      'Ravity Platform can help us with after sales and data monetization, as we enter the connected economy.',
    author: 'Deputy MD',
  },
  {
    quote:
      'Their Platform capability to ingest data at scale and provide industry focused insight is amazing.',
    author: 'Head of Quality, Global OEM',
  },
  {
    quote:
      'Using Ravity Platform we could significantly fast track the integration of accessories into Renault SDV vehicles at an appropriate price ( 4 times lower than mobilize cost)',
    author: 'Head of Engineering',
  },
]
export function home() {
  return (
    hero() +
    awards() +
    impact() +
    platform() +
    solutions() +
    `<section class="wrap home-numbers">${stats([
      { value: '1 Million+', label: 'Predictions daily' },
      { value: '10 Million+', label: 'Trips analyzed daily' },
    ])}</section>` +
    quotes(clientQuotes, 'Customer stories') +
    cta()
  )
}
