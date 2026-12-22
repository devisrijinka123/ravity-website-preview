import { brand, groupLinks, nav, icon, label, list, img, esc, demo, signIn } from './common.mjs'

const offices = [
  {
    country: 'India',
    address: [
      '4th floor, SV Arcade Building, 1321, 27th Main Rd,',
      'near Coal Spark, PWD Quarters, Sector 2, HSR Layout,',
      'Bengaluru, Karnataka 560102',
    ],
    query: 'Ravity+Software+Solutions+Private+Limited+HSR+Layout+Bengaluru',
    phone: '+91 72679 13923',
  },
  {
    country: 'United Kingdom',
    address: ['15 Beechcroft Gardens,', 'Wembley, UK HA9\u00A08ER'],
    query: '15+Beechcroft+Gardens+Wembley+HA9+8ER',
    phone: '+44 7776 244931',
  },
]

function office({ country, address, query, phone }) {
  return `<div class="end-office">
    <h3><a href="https://www.google.com/maps/search/?api=1&amp;query=${query}" target="_blank" rel="noopener" aria-label="${country} office on Google Maps">${country} ${icon('ne', 15)}</a></h3>
    <address>${list(address, (line) => `<span>${esc(line)}</span> `)}
    <a href="tel:${phone.replaceAll(' ', '')}">${phone}</a></address>
  </div>`
}

export const footer = () => `<footer class="site-end"><div class="wrap">
  <nav class="end-links" aria-label="Footer">
    ${brand}
    ${list(nav.slice(0, 3), ([name, path, items]) => `<div><h3>${name}</h3>${groupLinks(path, items)}</div>`)}
    <div>
      <h3>Company</h3>${groupLinks('company', nav[4][2])}
      <a href="/customers">Customers</a>
      <a href="/request-demo">Request a demo</a>
      ${signIn}
    </div>
  </nav>
  <div class="end-contact">
    <div class="end-email"><h3>Contact</h3><a href="mailto:sales@ravity.io">sales@ravity.io</a><a href="https://www.linkedin.com/company/89677852/" target="_blank" rel="noopener" aria-label="Ravity on LinkedIn">LinkedIn ${icon('ne', 15)}</a></div>
    ${list(offices, office)}
    <a class="round" href="#top" aria-label="Back to top">${icon('up')}</a>
  </div>
  <div class="end-legal"><span>© 2026 Ravity Software Solutions Private Limited</span><a href="/privacy-policy">Privacy Policy</a></div>
</div></footer>
<dialog id="viewer" aria-labelledby="viewtitle">
  <div class="modalbar">
    <div class="viewer-heading"><span id="viewtitle"></span><small data-concept hidden>Illustrative preview</small></div>
    <div class="viewer-controls">
      <button type="button" class="round" data-zoom aria-label="Zoom in" hidden>${icon('plus', 18)}</button>
      <button class="round" data-close aria-label="Close viewer">${icon('close')}</button>
    </div>
  </div>
  <div data-stage></div>
</dialog>`

export function cta(data = {}, art = 'expanse') {
  return `<section class="cta invert">
    ${img(art)}
    <div class="wrap">${label('Get in touch')}
      <h2>${esc(data.title || 'See Ravity in action')}</h2>
      <p>${esc(data.description || 'Explore what Ravity’s AI agents can do with your vehicle data.')}</p>
      ${demo()}
    </div>
  </section>`
}

const headlines = [
  {
    title: 'Maruti Suzuki invests nearly ₹2\u00A0crore in Ravity',
    source: 'Press release (PDF)',
    href: '/assets/maruti-suzuki-investment.pdf',
  },
  {
    title: 'Dr. Tapan Sahoo of Maruti Suzuki India joins Ravity’s board',
    source: 'LinkedIn',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7437392860947206145/',
  },
]
export function news() {
  return `<section class="wrap news" aria-label="Latest news">
    ${label('News')}
    <div>${list(
      headlines,
      ({ title, source, href }) => `<a href="${href}" target="_blank" rel="noopener">
        <span>${esc(title)}</span>
        <small>${esc(source)}</small>
        ${icon('ne', 22)}
      </a>`,
    )}</div>
  </section>`
}
