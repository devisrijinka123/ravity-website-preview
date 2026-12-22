import { theatre } from './walkthroughs.mjs'
import { routes } from './routes.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { header, footer, esc, label, link } from './common.mjs'
import { home } from './home.mjs'
const base = fileURLToPath(new URL('../site/', import.meta.url))
const pages = []
function page(route, name, description, markup, style = '') {
  const tours = markup.includes('data-walkthrough=')
  const folder = path.join(base, route)
  fs.mkdirSync(folder, { recursive: true })
  const prefix = route === '/' ? './' : '../'.repeat(route.split('/').length - 1)
  const html = `<!DOCTYPE html>
<html lang="en" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)} · Ravity</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="https://ravity.io${route === '/' ? '/' : route + '/'}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(name)} · Ravity"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="https://ravity.io/assets/share.jpg">
<link rel="icon" href="/assets/RavityLogo.png">
<link rel="stylesheet" href="/assets/style.css">
${route.startsWith('/company/') ? '<link rel="stylesheet" href="/assets/company.css">' : route === '/customers' ? '<link rel="stylesheet" href="/assets/customers.css">' : route === '/request-demo' ? '<link rel="stylesheet" href="/assets/demo.css"><script src="/assets/demo.js" defer></script>' : ''}
<link rel="stylesheet" href="/assets/stories.css"><link rel="stylesheet" href="/assets/closing.css">
${route === '/' ? '<link rel="stylesheet" href="/assets/sections.css"><script src="/assets/sections.js" defer></script>' : /^\/(product|solution|platform)\//.test(route) ? '<link rel="stylesheet" href="/assets/detail.css">' : ''}
<script src="/assets/main.js" defer></script>${tours ? '<link rel="stylesheet" href="/assets/walkthroughs.css"><script src="/assets/walkthroughs/dashboard.js" defer></script><script src="/assets/walkthroughs.js" defer></script>' : ''}${markup.includes('signal-flow') ? '<script src="/assets/flow.js" defer></script>' : ''}
<link rel="stylesheet" href="/assets/ravity-theme.css">
</head><body class="${style}">${header(route)}
<main id="main">${markup}</main>${footer()}${tours ? theatre() : ''}
</body></html>`
  const result = html
    .replaceAll('href="' + route + '"', 'aria-current="page" href="' + route + '"')
    .replace(/(href|src|srcset|data-view)="\/([^"]*)"/g, (_, key, resource) => {
      if (resource.startsWith('assets/')) return key + '="' + prefix + resource + '"'
      const [file, hash] = resource.split('#')
      return (
        key + '="' + prefix + (file ? file + '/' : '') + 'index.html' + (hash ? '#' + hash : '') + '"'
      )
    })
  fs.writeFileSync(path.join(folder, 'index.html'), result.replace(/[ \t]+$/gm, '') + '\n')
  pages.push(route)
}
page(
  '/',
  'Intelligence for connected mobility',
  'Ravity helps automakers and fleet operators use connected vehicle data to detect faults early, accelerate engineering and improve fleet performance.',
  home(),
  'overlay home',
)
routes(page)
// Vercel serves this for any unknown address, so its links start from the site root.
fs.writeFileSync(
  base + '404.html',
  `<!DOCTYPE html>
<html lang="en" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found · Ravity</title><meta name="robots" content="noindex">
<link rel="icon" href="/assets/RavityLogo.png">
<link rel="stylesheet" href="/assets/style.css"><link rel="stylesheet" href="/assets/company.css"><link rel="stylesheet" href="/assets/closing.css">
<script src="/assets/main.js" defer></script>
<link rel="stylesheet" href="/assets/ravity-theme.css">
</head><body>${header('/404')}
<main id="main"><section class="wrap lost">${label('404')}<h1>Page not found</h1><p class="lede">This page may have moved or no longer exists.</p><p>${link('/', 'Go to the homepage')}</p></section></main>${footer()}
</body></html>
`.replace(/href="\/((?!assets\/)[^"#]+)"/g, 'href="/$1/"'),
)
// Data Monetization is now part of Customer Experience. Keep the old address working.
{
  const target = '/product/customer-experience/'
  const old = path.join(base, 'product/data-monetization')
  fs.mkdirSync(old, { recursive: true })
  fs.writeFileSync(
    path.join(old, 'index.html'),
    `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Data Monetization has moved · Ravity</title>
<meta name="robots" content="noindex"><link rel="canonical" href="https://ravity.io${target}">
<meta http-equiv="refresh" content="0; url=../customer-experience/"><script>location.replace('../customer-experience/')</script></head>
<body><h1>Data Monetization has moved</h1><p>It is now part of <a href="../customer-experience/index.html">Customer Experience</a>.</p></body></html>
`,
  )
}
fs.writeFileSync(
  base + 'sitemap.xml',
  '<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .map((p) => '<url><loc>https://ravity.io' + (p === '/' ? '/' : p + '/') + '</loc></url>')
      .join('\n') +
    '</urlset>',
)
fs.writeFileSync(
  base + 'robots.txt',
  'User-agent: *\nAllow: /\nSitemap: https://ravity.io/sitemap.xml\n',
)
console.log('Built ' + pages.length + ' pages.')
