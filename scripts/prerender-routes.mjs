// Runs after `vite build` and the server build of src/entry-server.jsx. Writes
// one HTML file per route into dist/ with that route's own title, description,
// canonical and share tags, and with the page's content already in it. Crawlers
// and link previews that do not run JavaScript see the right page, and visitors
// can read it before the script arrives. Vercel serves real files, so
// /projects/ignis gets dist/projects/ignis/index.html. React then attaches to
// that markup (src/main.jsx) and RouteMeta keeps the head correct.
// Also writes dist/404.html, which Vercel sends with status 404 for any address
// that has no file.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { ROUTES, SITE_URL, DEFAULT_IMAGE } from '../src/seo/routes.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const en = JSON.parse(readFileSync(join(root, 'src/i18n/en.json'), 'utf-8'))
const template = readFileSync(join(dist, 'index.html'), 'utf-8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Only the home page is the profile page; the rest keep the site and person entries
const schemaPattern = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
const schema = JSON.parse(template.match(schemaPattern)?.[1] ?? 'null')
if (!schema) throw new Error('Template tag not found: application/ld+json')
schema['@graph'] = schema['@graph'].filter((entry) => entry['@type'] !== 'ProfilePage')
const innerSchema = `<script type="application/ld+json">${JSON.stringify(schema)}</script>`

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
  [schemaPattern, innerSchema],
]

process.env.NODE_ENV = 'production'
const { renderPage } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)

const shellPattern = /<div id="root">([\s\S]*)<\/div>(?=\s*<\/body>)/
if (!shellPattern.test(template)) throw new Error('Template tag not found: <div id="root">')
if (!template.includes('</head>')) throw new Error('Template tag not found: </head>')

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

const spanish = assets.find((f) => /^es-.*\.js$/.test(f))
if (!spanish) throw new Error('No built file found for the Spanish texts')

// The language is stored in the browser, so each file holds both versions and a
// small script picks one before anything is painted.
function page(html, path, key, content) {
  const early = `${path === '/' ? '' : preloads(key)}
    <script>
      (function () {
        var page = document.documentElement
        try { if (localStorage.getItem('lang') === 'es') page.classList.add('swap') } catch (e) { /* storage blocked */ }
        if (page.classList.contains('swap')) {
          var texts = document.createElement('link')
          texts.rel = 'modulepreload'
          texts.crossOrigin = ''
          texts.href = '/assets/${spanish}'
          document.head.appendChild(texts)
        }
        ${key === 'ignis' ? "try { if (sessionStorage.getItem('booted')) page.classList.add('skip-boot') } catch (e) { /* storage blocked */ }" : ''}
      })()
    </script>
    <style>.swap #root { display: none; }</style>
    <noscript><style>#root [style*="opacity:0"] { opacity: 1 !important; transform: none !important; }</style></noscript>
  </head>`
  const body = `<div id="root" data-prerendered="en">${content.en}</div>
    <template id="page-es">${content.es}</template>
    <script>
      (function () {
        var page = document.documentElement
        if (!page.classList.contains('swap')) return
        var root = document.getElementById('root')
        page.lang = 'es'
        root.dataset.prerendered = 'es'
        root.innerHTML = document.getElementById('page-es').innerHTML
        page.classList.remove('swap')
      })()
    </script>`
  // The content is already in the HTML, so the scripts let the first photo pass
  const main = /<script type="module" crossorigin src=/
  if (!main.test(html)) throw new Error('Template tag not found: main script')
  return html.replace(main, '<script type="module" crossorigin fetchpriority="low" src=')
    .replace('</head>', () => early)
    .replaceAll('<link rel="modulepreload" crossorigin', '<link rel="modulepreload" crossorigin fetchpriority="low"').replace(shellPattern, () => body)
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

// The page for unknown addresses keeps the template's loading shell: React draws
// the NotFound page into it. It must not be indexed or claim to be another page.
const notFound = { title: en.titles.notFound, description: en.seo.notFound }
if (!notFound.title || !notFound.description) throw new Error('Missing titles.notFound or seo.notFound in en.json')
const changes = [
  // Same tags as any page, but no canonical link and no address of its own
  ...rules(notFound.title, notFound.description, '', SITE_URL + DEFAULT_IMAGE)
    .filter(([pattern]) => !/canonical|og:url/.test(pattern.source)),
  [/<link rel="canonical" href="[^"]*" \/>/, '<meta name="robots" content="noindex" />'],
  [/\s*<meta property="og:url" content="[^"]*" \/>/, ''],
]
let notFoundHtml = template
for (const [pattern, replacement] of changes) {
  if (!pattern.test(notFoundHtml)) throw new Error(`Template tag not found for 404.html: ${pattern}`)
  notFoundHtml = notFoundHtml.replace(pattern, () => replacement)
}
writeFileSync(join(dist, '404.html'), notFoundHtml)
console.log('wrote 404.html')
