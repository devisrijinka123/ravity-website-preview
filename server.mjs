import { requestDemo } from './src/request.mjs'
import { createServer as httpServer } from 'node:http'
import { createReadStream, realpathSync } from 'node:fs'
import { realpath, stat } from 'node:fs/promises'
import { extname, join, sep } from 'node:path'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const site = fileURLToPath(new URL('./site/', import.meta.url))
const types = {
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  json: 'application/json',
  xml: 'application/xml',
  txt: 'text/plain; charset=utf-8',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  avif: 'image/avif',
  webp: 'image/webp',
  gif: 'image/gif',
  ico: 'image/x-icon',
  woff2: 'font/woff2',
  woff: 'font/woff',
  mp4: 'video/mp4',
  webm: 'video/webm',
  pdf: 'application/pdf',
  vtt: 'text/vtt',
  glb: 'model/gltf-binary',
  wasm: 'application/wasm',
  webmanifest: 'application/manifest+json',
}

function reply(res, status, body, headers = {}) {
  const json = typeof body === 'object'
  res.writeHead(status, {
    'Content-Type': json ? 'application/json' : 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers,
  })
  res.end(json ? JSON.stringify(body) : body)
}

function byteRange(header, size) {
  if (!header || !/^bytes=/i.test(header)) return null
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header)
  if (!match || !(match[1] || match[2]) || !size) return false
  const start = match[1] ? Number(match[1]) : Math.max(size - Number(match[2]), 0)
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  return start > end ? false : { start, end }
}

async function serve(req, res, root, url) {
  let pathname
  try {
    pathname = decodeURIComponent(url.pathname)
  } catch {
    return reply(res, 400, 'Invalid path')
  }
  if (
    pathname.startsWith('//') ||
    /[\\\x00-\x1f]/.test(pathname) ||
    pathname.split('/').some((part) => part.startsWith('.'))
  ) {
    return reply(res, 404, 'Page not found')
  }
  let file = join(root, pathname)
  const directory = (await stat(file)).isDirectory()
  if (directory) file = join(file, 'index.html')
  file = await realpath(file)
  if (!file.startsWith(root + sep)) return reply(res, 404, 'Page not found')
  const info = await stat(file)
  if (!info.isFile()) return reply(res, 404, 'Page not found')
  if (directory && !url.pathname.endsWith('/')) {
    return reply(res, 308, '', { Location: url.pathname + '/' + url.search })
  }

  const range = byteRange(req.headers.range, info.size)
  const headers = {
    'Content-Type': types[extname(file).slice(1).toLowerCase()] || 'application/octet-stream',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-cache',
    'Last-Modified': info.mtime.toUTCString(),
    ETag: '"' + info.size + '-' + info.mtimeMs + '"',
  }
  if (req.headers['if-none-match'] === headers.ETag) {
    res.writeHead(304, headers)
    return res.end()
  }
  if (range === false) return reply(res, 416, '', { 'Content-Range': 'bytes */' + info.size })
  if (range) headers['Content-Range'] = 'bytes ' + range.start + '-' + range.end + '/' + info.size
  headers['Content-Length'] = range ? range.end - range.start + 1 : info.size
  res.writeHead(range ? 206 : 200, headers)
  if (req.method === 'HEAD') return res.end()
  await pipeline(createReadStream(file, range || {}), res)
}

export function createServer({ root = site, env = process.env, send = globalThis.fetch } = {}) {
  const directory = realpathSync(root)
  return httpServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
    try {
      if (!req.url.startsWith('/') || /^\/[\\/]/.test(req.url)) return reply(res, 400, 'Invalid path')
      const url = new URL(req.url, 'http://localhost')
      if (url.pathname === '/api/request' || url.pathname === '/api/request/') {
        const request = new Request(url, {
          method: req.method,
          headers: req.headers,
          ...(req.method === 'POST' ? { body: req, duplex: 'half' } : {}),
        })
        const response = await requestDemo(request, env, send)
        res.writeHead(response.status, Object.fromEntries(response.headers))
        return res.end(await response.text())
      }
      if (!['GET', 'HEAD'].includes(req.method)) return reply(res, 405, '', { Allow: 'GET, HEAD' })
      await serve(req, res, directory, url)
    } catch (error) {
      if (res.headersSent || res.destroyed) return res.destroy()
      if (['ENOENT', 'ENOTDIR', 'EISDIR', 'EACCES', 'ENAMETOOLONG'].includes(error.code))
        return reply(res, 404, 'Page not found')
      reply(res, 500, 'Server error')
    }
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const host = process.env.HOST || '127.0.0.1'
  const server = createServer()
  server.listen(Number(process.env.PORT || 4173), host, () => {
    const address = host.includes(':') ? '[' + host + ']' : host
    console.log('Ravity is available at http://' + address + ':' + server.address().port + '/')
  })
}
