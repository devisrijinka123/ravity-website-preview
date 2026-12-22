import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const site = fileURLToPath(new URL('../site/', import.meta.url))
// Resolve references with the exact deployed case, even on a case-insensitive Mac.
const entries = readdirSync(site, { recursive: true })
const paths = new Set(entries.map((entry) => resolve(site, entry)))
const html = entries.filter((f) => f.endsWith('.html'))
const pages = html.map((f) => [f, readFileSync(join(site, f), 'utf8')])

test('Every page has a distinct title, one H1 and no missing values', () => {
  // 21 pages, the 404 page and the redirect page for the retired Data Monetization address.
  assert.equal(pages.length, 23)
  const titles = new Set()
  for (const [file, markup] of pages) {
    const title = markup.match(/<title>(.*?)<\/title>/)?.[1]
    assert.ok(title, file)
    titles.add(title)
    assert.equal((markup.match(/<h1[ >]/g) || []).length, 1, file)
    assert.doesNotMatch(markup, /\bundefined\b|\[object Object\]/, file)
    const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
    assert.equal(new Set(ids).size, ids.length, file)
    for (const [, id] of markup.matchAll(/aria-(?:labelledby|controls|describedby)="([^"]+)"/g))
      assert.ok(ids.includes(id), file + ' #' + id)
  }
  assert.equal(titles.size, pages.length)
})

test('Page links, local files, media, and anchors resolve within the export', () => {
  for (const [file, markup] of pages) {
    for (const [, target] of markup.matchAll(/(?:href|src|srcset|data-view)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|tel:)/.test(target)) continue
      const [asset, fragment] = target.split('#')
      // The 404 page links from the site root. Every other page uses relative links.
      const rooted = asset.startsWith('/') && file === '404.html'
      const dest = rooted
        ? resolve(site, '.' + asset, asset.endsWith('/') ? 'index.html' : '')
        : asset
          ? resolve(site, dirname(file), asset)
          : resolve(site, file)
      assert.ok(paths.has(dest), file + ' -> ' + target)
      if (fragment)
        assert.ok(readFileSync(dest, 'utf8').includes('id="' + fragment + '"'), file + ' -> ' + target)
    }
  }
})
test('All eight customer cases and the full privacy policy are available', () => {
  const find = (name) => pages.find(([f]) => f === name + '/index.html')[1]
  assert.equal(find('customers').match(/class="cs-study"/g).length, 8)
  assert.equal(find('privacy-policy').match(/id="section-\d+"/g).length, 21)
})
