import fs from 'node:fs'
import { label, nav, read, esc, list } from './common.mjs'
import { company } from './company.mjs'
import { customers } from './customers.mjs'
import { requestDemo } from './demo.mjs'
import { detail } from './detail.mjs'
function privacy() {
  const body = fs.readFileSync(new URL('./content/privacy.html', import.meta.url), 'utf8')
  return `<div class="wrap legal spaced"><div>${label('Legal')}<h1>Privacy Policy</h1><p>Ravity Software Solutions Private Limited</p><p>Effective Date: February 10, 2022</p></div><div class="law">
 <aside><details open><summary>Contents</summary>${list(Array.from(body.matchAll(/<h2 id="(.*?)">(.*?)<\/h2>/g)), (m) => `<a href="#${m[1]}">${m[2]}</a>`)}</details></aside>
 <article>${body}</article></div></div>`
}
export function routes(page) {
  page(
    '/customers',
    'Customer case studies',
    'Explore eight applications of Ravity across quality, engineering, fleet operations and vehicle compliance.',
    customers(),
  )
  for (const [slug, d] of Object.entries(read('company')))
    page('/company/' + slug, d.name, d.hero.description, company(slug), 'overlay')
  page(
    '/privacy-policy',
    'Privacy Policy',
    'Ravity Software Solutions Private Limited privacy policy, effective February 10, 2022.',
    privacy(),
  )
  page(
    '/request-demo',
    'Request a demo',
    'Request a personal demo or access to the Ravity platform.',
    requestDemo(),
  )
  for (const [category, base, items] of nav.slice(0, 3)) {
    const collection = read(base + 's')
    for (const [name, slug, art] of items) {
      const data = collection[slug]
      page(
        '/' + base + '/' + slug,
        name,
        data.hero.description,
        detail(data, art, category, slug),
        'overlay',
      )
    }
  }
}
