// Runs after `vite build` and the server build of src/entry-server.jsx. Writes
// one HTML file per route into dist/ with that route's own title, description,
// canonical and share tags, and with the page's content already in it. Crawlers
// and link previews that do not run JavaScript see the right page, and visitors
// can read it before the script arrives. Vercel serves a real file before the SPA
// rewrite, so /projects/ignis gets dist/projects/ignis/index.html. React then
// attaches to that markup (src/main.jsx) and RouteMeta keeps the head correct.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { ROUTES, SITE_URL } from '../src/seo/routes.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const en = JSON.parse(readFileSync(join(root, 'src/i18n/en.json'), 'utf-8'))
const template = readFileSync(join(dist, 'index.html'), 'utf-8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Each rule replaces exactly one tag of the template; a missing tag fails the build
const rules = (title, description, url, image) => [
  [/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`],
  [/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`],
  [/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`],
  [/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`],
  [/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`],
  [/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(description)}" />`],
  [/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${image}" />`],
  [/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${esc(title)}" />`],
  [/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${image}" />`],
  [/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`],
  [/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(description)}" />`],
]

process.env.NODE_ENV = 'production'
const { renderPage } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)

const shellPattern = /<div id="root">([\s\S]*)<\/div>(?=\s*<\/body>)/
const shellMatch = template.match(shellPattern)
if (!shellMatch) throw new Error('Template tag not found: <div id="root">')
if (!template.includes('</head>')) throw new Error('Template tag not found: </head>')
// The shell's own script translates its labels; scripts in a <template> do not run
const shellScript = shellMatch[1].match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? ''
const shell = shellMatch[1].replace(/<script>[\s\S]*?<\/script>/, '')

// The page's own script and what only that page needs, so the browser fetches
// them with the main script instead of after it
const assets = readdirSync(join(dist, 'assets'))
function preloads(key) {
  const page = assets.find((f) => f.toLowerCase().startsWith(`${key}-`) && f.endsWith('.js'))
  if (!page) throw new Error(`No built file found for page "${key}"`)
  const code = readFileSync(join(dist, 'assets', page), 'utf-8')
  const imports = [...code.matchAll(/from\s*["'`]\.\/([^"'`]+\.js)["'`]/g)].map((m) => m[1])
  return [page, ...new Set(imports)]
    .filter((f) => !template.includes(f))
    .map((f) => `<link rel="modulepreload" crossorigin href="/assets/${f}">`)
    .join('\n    ')
}

// The language is stored in the browser, so each file holds both versions and a
// small script picks one before anything is painted. dist/index.html also answers
// every unknown address, and there it goes back to the loading shell.
function page(html, path, key, content) {
  const isHome = path === '/'
  const early = `${isHome ? '' : preloads(key)}
    <script>
      (function () {
        var page = document.documentElement
        try { if (localStorage.getItem('lang') === 'es') page.classList.add('swap') } catch (e) { /* storage blocked */ }
        ${isHome ? "if (location.pathname !== '/') page.classList.add('swap')" : ''}
        ${key === 'ignis' ? "try { if (sessionStorage.getItem('booted')) page.classList.add('skip-boot') } catch (e) { /* storage blocked */ }" : ''}
      })()
    </script>
    <style>.swap #root { display: none; }</style>
  </head>`
  const body = `<div id="root" data-prerendered="en">${content.en}</div>
    <template id="page-es">${content.es}</template>
    ${isHome ? `<template id="boot-shell">${shell}</template>` : ''}
    <script>
      (function () {
        var page = document.documentElement
        if (!page.classList.contains('swap')) return
        var root = document.getElementById('root')
        ${isHome ? `if (location.pathname !== '/') {
          root.removeAttribute('data-prerendered')
          root.innerHTML = document.getElementById('boot-shell').innerHTML
          ${shellScript.trim()}
          page.classList.remove('swap')
          return
        }` : ''}
        page.lang = 'es'
        root.dataset.prerendered = 'es'
        root.innerHTML = document.getElementById('page-es').innerHTML
        page.classList.remove('swap')
      })()
    </script>`
  return html.replace('</head>', () => early).replace(shellPattern, () => body)
}

for (const { path, key, image } of ROUTES) {
  const title = en.titles[key]
  const description = en.seo[key]
  if (!title || !description) throw new Error(`Missing titles.${key} or seo.${key} in en.json`)

  let html = template
  if (path !== '/') { // the template's own tags are the home page's
    for (const [pattern, replacement] of rules(title, description, SITE_URL + path, SITE_URL + image)) {
      if (!pattern.test(html)) throw new Error(`Template tag not found for ${path}: ${pattern}`)
      html = html.replace(pattern, () => replacement)
    }
  }
  const content = { en: await renderPage(path, 'en'), es: await renderPage(path, 'es') }
  for (const lang in content) {
    if (!content[lang].includes('<h1')) throw new Error(`${path} (${lang}) was rendered without its content`)
  }
  const dir = join(dist, path)
  mkdirSync(dir, { recursive: true })
  html = page(html, path, key, content)
  writeFileSync(join(dir, 'index.html'), html)
  console.log(`prerendered ${path} (${Math.round(html.length / 1024)} KB)`)
}
