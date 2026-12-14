// Runs after `vite build` and the server build of src/entry-server.jsx. Writes
// one HTML file per route into dist/ with that route's own title, description,
// canonical and share tags in the initial markup, so crawlers and link previews
// that do not run JavaScript see the
// right page. Vercel serves a real file before the SPA rewrite, so
// /projects/ignis gets dist/projects/ignis/index.html. The app still mounts
// normally and RouteMeta keeps the head correct afterwards.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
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

for (const { path, key, image } of ROUTES) {
  if (path === '/') continue // dist/index.html already is the home page
  const title = en.titles[key]
  const description = en.seo[key]
  if (!title || !description) throw new Error(`Missing titles.${key} or seo.${key} in en.json`)

  let html = template
  for (const [pattern, replacement] of rules(title, description, SITE_URL + path, SITE_URL + image)) {
    if (!pattern.test(html)) throw new Error(`Template tag not found for ${path}: ${pattern}`)
    html = html.replace(pattern, () => replacement)
  }
  const dir = join(dist, path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
  console.log(`prerendered ${path}`)
}

/* ── Home ─────────────────────────────────────────────────────────────
   Also gets its content in the HTML, so it can be read before the script
   arrives. Written after the loop: the other routes and unknown addresses
   keep the loading shell. The language is stored in the browser, so both
   are included and a small script picks before anything is painted. */
process.env.NODE_ENV = 'production'
const { renderHome } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)

const shellPattern = /<div id="root">([\s\S]*)<\/div>(?=\s*<\/body>)/
const shellMatch = template.match(shellPattern)
if (!shellMatch) throw new Error('Template tag not found: <div id="root">')
// The shell's own script translates its labels; scripts in a <template> do not run
const shellScript = shellMatch[1].match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? ''
const shell = shellMatch[1].replace(/<script>[\s\S]*?<\/script>/, '')

// Hide the English home until the script below has swapped it, if it must
const early = `<script>
      try { var es = localStorage.getItem('lang') === 'es' } catch (e) { /* storage blocked */ }
      if (es || location.pathname !== '/') document.documentElement.classList.add('swap')
    </script>
    <style>.swap #root { display: none; }</style>
  </head>`

const body = `<div id="root" data-prerendered="en">${renderHome('en')}</div>
    <template id="home-es">${renderHome('es')}</template>
    <template id="boot-shell">${shell}</template>
    <script>
      (function () {
        var page = document.documentElement
        if (!page.classList.contains('swap')) return
        var root = document.getElementById('root')
        if (location.pathname !== '/') {
          root.removeAttribute('data-prerendered')
          root.innerHTML = document.getElementById('boot-shell').innerHTML
          ${shellScript.trim()}
        } else {
          page.lang = 'es'
          root.dataset.prerendered = 'es'
          root.innerHTML = document.getElementById('home-es').innerHTML
        }
        page.classList.remove('swap')
      })()
    </script>`

if (!template.includes('</head>')) throw new Error('Template tag not found: </head>')
writeFileSync(join(dist, 'index.html'), template.replace('</head>', () => early).replace(shellPattern, () => body))
console.log('prerendered /')
