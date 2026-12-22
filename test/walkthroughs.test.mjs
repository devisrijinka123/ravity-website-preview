import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import api from '../api/request.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const site = join(root, 'site')
const files = readdirSync(site, { recursive: true })

test('Every product demo includes working app controls and a separate full-screen action', () => {
  const scenes = new Set()
  const families = new Set()
  let placements = 0
  assert.ok(!files.some((f) => /\.(mp4|webm|mov)$/i.test(f)))
  for (const f of files.filter((f) => f.endsWith('.html'))) {
    const page = readFileSync(join(site, f), 'utf8')
    assert.doesNotMatch(
      page,
      /<video\b|\.mp4|walk-transport|walk-time|data-duration|data-tour-play/i,
      f,
    )
    assert.doesNotMatch(page, /walk-auto|Automatic demo|>Auto<\/button>/i, f)
    const instances = [...page.matchAll(/data-walkthrough="([^"]+)" data-scene="([^"]+)"/g)]
    if (f === 'index.html') assert.equal(instances.length, 9)
    if (!instances.length) continue
    assert.equal((page.match(/id="walk-viewer"/g) || []).length, 1, f)
    assert.equal((page.match(/class="walk-open"/g) || []).length, instances.length, f)
    assert.equal((page.match(/class="walk-preview"/g) || []).length, instances.length, f)
    assert.equal((page.match(/class="walk-reset"/g) || []).length, instances.length + 1, f)
    assert.match(page, /class="walk-steps"/, f)
    assert.match(page, /assets\/walkthroughs\/dashboard\.js/, f)
    assert.match(page, /assets\/walkthroughs\.js/, f)
    assert.doesNotMatch(page, /<button[^>]*class="walk-open"[^>]*>\s*<[^>]+class="walk-frame"/, f)
    for (const [, family, key] of instances) {
      const script = join(site, 'assets', 'walkthroughs', family + '.js')
      assert.ok(existsSync(script), family)
      if (!families.has(family)) {
        const source = readFileSync(script, 'utf8')
        assert.match(source, /RavityWalkthroughs\.register\(/, family)
        assert.match(source, /\binteract\b/, family)
        assert.doesNotMatch(source, /createElement\(['"]video['"]\)/, family)
        if (family === 'assembly') {
          assert.match(source, /webgl2/)
          assert.match(source, /Part separation/)
          assert.match(source, /requestAnimationFrame/)
          assert.match(source, /cancelAnimationFrame/)
          assert.match(source, /setPointerCapture/)
        } else assert.doesNotMatch(source, /\brequestAnimationFrame\b/, family)
        families.add(family)
      }
      scenes.add(key)
      placements++
    }
  }
  assert.equal(families.size, 10)
  assert.equal(scenes.size, 40)
  assert.equal(placements, 59)
})

test('Every interactive interface asset maps to an app, including the shared solution previews', async () => {
  const { walkthrough } = await import('../src/walkthroughs.mjs')
  const screens = files.filter((file) =>
    /assets\/interfaces\/(products|solutions|sage)\/[^/]+\.webp$/.test(file),
  )
  assert.equal(screens.length, 41)
  for (const asset of [
    ...screens,
    'assets/walkthrough.webp',
    'assets/interfaces/concepts/component-performance.webp',
  ]) {
    const html = walkthrough('Demo', asset.slice('assets/'.length), 'Sample')
    assert.match(html, /data-walkthrough=/, asset)
  }
})

test('Vercel publishes the generated site and runs the form handler independently', async () => {
  const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
  assert.equal(config.outputDirectory, 'site')
  assert.equal(config.buildCommand, 'npm run build')
  assert.equal(config.trailingSlash, true)
  const url = 'https://example.invalid/api/request/'
  const get = await api.fetch(new Request(url))
  assert.equal(get.status, 405)
  assert.equal(get.headers.get('allow'), 'POST')
  const badPost = await api.fetch(
    new Request(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{',
    }),
  )
  assert.equal(badPost.status, 400)
  assert.equal(badPost.headers.get('cache-control'), 'no-store')
  assert.deepEqual(await badPost.json(), { ok: false })
})
