import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createServer } from '../server.mjs'

const request = {
  type: 'demo',
  fullName: 'Sample User',
  email: 'sample@example.com',
  company: 'Example',
  jobTitle: 'Engineer',
  additionalInfo: 'Vehicle quality',
}
const env = { RAVITY_INGESTION_ID: 'test-id', RAVITY_INGESTION_SECRET: 'test-secret' }
const post = (data = request) => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=UTF-8' },
  body: JSON.stringify(data),
})

// Every test injects a transport. No test can send a form to the production API.
async function start(t, options = {}) {
  const server = createServer({ env: {}, send: () => assert.fail('Unexpected submission'), ...options })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(
    () =>
      new Promise((resolve) => {
        server.close(resolve)
        server.closeAllConnections()
      }),
  )
  const origin = 'http://127.0.0.1:' + server.address().port
  return (path, init) => fetch(origin + path, init)
}

test('serves the homepage, static files and conditional requests within the site directory', async (t) => {
  const get = await start(t)
  const home = await get('/')
  assert.equal(home.status, 200)
  assert.match(home.headers.get('content-type'), /text\/html/)
  assert.match(await home.text(), /Ravity/)
  const hit = await get('/index.html', { headers: { 'If-None-Match': home.headers.get('etag') } })
  assert.equal(hit.status, 304)
  assert.match((await get('/assets/style.css')).headers.get('content-type'), /text\/css/)
  for (const path of ['/server.mjs', '/assets/', '/..%2Fpackage.json', '/missing-file']) {
    assert.equal((await get(path)).status, 404)
  }
  assert.equal((await get('/%zz')).status, 400)
  assert.equal((await get('/', { method: 'PUT' })).status, 405)
})

test('directory URLs preserve their query and resolve relative assets after a redirect', async (t) => {
  const get = await start(t, { root: fileURLToPath(new URL('../', import.meta.url)) })
  const redirect = await get('/site?ref=example', { redirect: 'manual' })
  assert.equal(redirect.status, 308)
  assert.equal(redirect.headers.get('location'), '/site/?ref=example')
  assert.equal((await get('/site/')).status, 200)
})

test('supports HEAD, bounded, open-ended, suffix and invalid file ranges', async (t) => {
  const get = await start(t)
  const path = '/assets/maruti-suzuki-investment.pdf'
  const file = await readFile(new URL('../site' + path, import.meta.url))
  const head = await get(path, { method: 'HEAD' })
  assert.equal(head.status, 200)
  assert.equal(head.headers.get('content-type'), 'application/pdf')
  assert.equal(head.headers.get('accept-ranges'), 'bytes')
  assert.equal(Number(head.headers.get('content-length')), file.length)
  assert.equal((await head.arrayBuffer()).byteLength, 0)
  const n = file.length
  for (const [value, start, end] of [
    ['5-12', 5, 12],
    ['-8', n - 8, n - 1],
    [n - 2 + '-', n - 2, n - 1],
    [n - 2 + '-' + n, n - 2, n - 1],
  ]) {
    const r = await get(path, { headers: { Range: 'bytes=' + value } })
    assert.equal(r.status, 206)
    assert.equal(r.headers.get('content-range'), 'bytes ' + start + '-' + end + '/' + n)
    assert.deepEqual(Buffer.from(await r.arrayBuffer()), file.subarray(start, end + 1))
  }
  for (const value of ['-0', '5-1', n + '-']) {
    const r = await get(path, { headers: { Range: 'bytes=' + value } })
    assert.equal(r.status, 416)
    assert.equal(r.headers.get('content-range'), 'bytes */' + n)
  }
})

test('invalid input or missing configuration never reaches ingestion', async (t) => {
  let calls = 0
  const get = await start(t, {
    send: () => {
      calls++
    },
  })
  const path = '/api/request'
  assert.equal((await get(path)).status, 405)
  assert.equal((await get(path, { method: 'POST', body: 'x' })).status, 415)
  assert.equal((await get(path, { ...post(), body: '{' })).status, 400)
  for (const bad of [
    { type: 'other' },
    { email: 'example.org' },
    { fullName: ' ' },
    { company: [] },
    { additionalInfo: {} },
    { jobTitle: null },
  ]) {
    assert.equal((await get(path, post({ ...request, ...bad }))).status, 422)
  }
  assert.equal((await get(path, post({ ...request, additionalInfo: 'x'.repeat(40000) }))).status, 413)
  const response = await get(path, post())
  assert.equal(response.status, 503)
  assert.deepEqual(await response.json(), { ok: false, unconfigured: true })
  assert.equal(calls, 0)
})

test('demo and access use the correct private request format and return no upstream data', async (t) => {
  const calls = []
  const get = await start(t, {
    env,
    send: async (url, options) => {
      calls.push({ url, ...options })
      return Response.json({ success: true, data: 'private' })
    },
  })
  for (const type of ['access', 'demo']) {
    const additionalInfo = type === 'access' ? undefined : request.additionalInfo
    const response = await get(
      '/api/request',
      post({ ...request, type, additionalInfo, unknown: 'omit me' }),
    )
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { ok: true })
    const call = calls.at(-1)
    assert.equal(call.url, 'https://platform.ravity.io/ingestion/dataIngestion')
    assert.equal(call.method, 'POST')
    assert.equal(call.redirect, 'error')
    assert.equal(call.headers.IngestionId, env.RAVITY_INGESTION_ID)
    assert.equal(call.headers.IngestionSecret, env.RAVITY_INGESTION_SECRET)
    assert.deepEqual(JSON.parse(call.body), [
      {
        action: 'add user',
        requesttype: type === 'demo' ? 'Request Demo' : 'Request Access',
        fullname: request.fullName,
        bussiness_email: request.email,
        company: request.company,
        login_email: request.email,
        jobtitle: request.jobTitle,
        additionalinfo: additionalInfo || '',
      },
    ])
  }
  assert.equal(calls.length, 2)
})

test('failed and inconclusive upstream responses do not look like submissions', async (t) => {
  const responses = [
    Response.json({ success: false }),
    Response.json({ error: 'private' }),
    Response.json({ status: 'failed' }),
    new Response('Invalid response'),
    Response.json({}),
    Response.json([]),
    Response.json([{ statusCode: 422 }]),
    Response.json({ detail: 'private' }, { status: 500 }),
  ]
  const get = await start(t, { env, send: async () => responses.shift() })
  while (responses.length) {
    const r = await get('/api/request', post())
    assert.equal(r.status, 502)
    assert.deepEqual(await r.json(), { ok: false })
  }
})

test('transport failures and timeouts are reported without exposing details', async (t) => {
  let failure = new Error('Internal diagnostic')
  const get = await start(t, {
    env,
    send: async () => {
      throw failure
    },
  })
  const error = await get('/api/request', post())
  assert.equal(error.status, 502)
  assert.deepEqual(await error.json(), { ok: false })
  failure = new DOMException('Timed out', 'TimeoutError')
  const timeout = await get('/api/request', post())
  assert.equal(timeout.status, 504)
  assert.deepEqual(await timeout.json(), { ok: false })
})
