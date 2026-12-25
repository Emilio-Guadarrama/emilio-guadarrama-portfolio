// Runs after `vite build` and the server build of src/entry-server.jsx. Writes
// one HTML file per route and language into dist/ with its own title, description,
// canonical, language and share tags, and with the page's content already in it. Crawlers
// and link previews that do not run JavaScript see the right page, and visitors
// can read it before the script arrives. Vercel serves real files, so
// /projects/ignis gets dist/projects/ignis/index.html, and its Spanish version
// /es/projects/ignis gets dist/es/projects/ignis/index.html. React then attaches to
// that markup (src/main.jsx) and RouteMeta keeps the head correct.
// Also writes dist/404.html, which Vercel sends with status 404 for any address
// that has no file.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { ROUTES, SITE_URL, DEFAULT_IMAGE, LANGS, LOCALES, alternates, pathIn } from '../src/seo/routes.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const texts = Object.fromEntries(LANGS.map((lang) =>
  [lang, JSON.parse(readFileSync(join(root, `src/i18n/${lang}.json`), 'utf-8'))]))
const template = readFileSync(join(dist, 'index.html'), 'utf-8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Only the home page is the profile page; the rest keep the site and person entries
const schemaPattern = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
const schema = JSON.parse(template.match(schemaPattern)?.[1] ?? 'null')
if (!schema) throw new Error('Template tag not found: application/ld+json')
function schemaFor(path, address, title) {
  const graph = path === '/'
    ? schema['@graph'].map((entry) => (entry['@type'] === 'ProfilePage'
      ? { ...entry, '@id': `${SITE_URL + address}#profile`, url: SITE_URL + address, name: title }
      : entry))
    : schema['@graph'].filter((entry) => entry['@type'] !== 'ProfilePage')
  return `<script type="application/ld+json">${JSON.stringify({ ...schema, '@graph': graph })}</script>`
}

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

const alternatesPattern = /(?:<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\s*)+/
const languageRules = (lang, path) => [
  [/<html lang="[^"]*">/, `<html lang="${lang}">`],
  [/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${LOCALES[lang]}" />`],
  [/<meta property="og:locale:alternate" content="[^"]*" \/>/, `<meta property="og:locale:alternate" content="${LOCALES[lang === 'es' ? 'en' : 'es']}" />`],
  [alternatesPattern, `${alternates(path).map(({ hreflang, href }) => `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`).join('\n    ')}\n\n    `],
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

// A visitor who chose Spanish on an earlier visit and opens an English address moves to
// the same page under /es before anything is painted. Search engines have no stored
// choice, so they always get the page they asked for. First in the head, so nothing
// else is downloaded for a page that will not be shown.
const charset = '<meta charset="UTF-8" />'
if (!template.includes(charset)) throw new Error('Template tag not found: charset')
const moveToSpanish = (html) => html.replace(charset, () => `${charset}
    <script>
      try {
        if (localStorage.getItem('lang') === 'es' && !/^\\/es(\\/|$)/.test(location.pathname)) {
          document.documentElement.classList.add('moving')
          location.replace('/es' + (location.pathname === '/' ? '' : location.pathname) + location.search + location.hash)
        }
      } catch (e) { /* storage blocked */ }
    </script>
    <style>.moving #root { display: none; }</style>`)

// Only this site's own scripts may run: its files, and the short ones written in the
// page, which are recognised by their hash. Vercel adds its comment bar to previews.
const scriptSources = ["'self'", ...(process.env.VERCEL_ENV === 'preview' ? ['https://vercel.live'] : [])]
function withPolicy(page) {
  const html = page.replace(/\r\n/g, '\n') // browsers hash the text with plain line ends
  const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map(([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`)
  const policy = [
    `script-src ${[...scriptSources, ...new Set(hashes)].join(' ')}`,
    "object-src 'none'", "base-uri 'none'", "form-action 'self'",
  ].join('; ')
  return html.replace(charset, () => `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`)
}

// Puts the page's content and the files it needs into the template
function page(html, key, lang, content) {
  const spanishTexts = lang === 'es' ? `<link rel="modulepreload" crossorigin href="/assets/${spanish}">` : ''
  const skipBoot = `<script>
      try { if (sessionStorage.getItem('booted')) document.documentElement.classList.add('skip-boot') } catch (e) { /* storage blocked */ }
    </script>`
  const early = `${[
    key === 'home' ? '' : preloads(key),
    spanishTexts,
    key === 'ignis' ? skipBoot : '',
    '<noscript><style>#root [style*="opacity:0"] { opacity: 1 !important; transform: none !important; }</style></noscript>',
  ].filter(Boolean).join('\n    ')}
  </head>`
  const body = `<div id="root" data-prerendered="${lang}">${content}</div>`
  // The content is already in the HTML, so the scripts let the first photo pass
  const main = /<script type="module" crossorigin src=/
  if (!main.test(html)) throw new Error('Template tag not found: main script')
  return html.replace(main, '<script type="module" crossorigin fetchpriority="low" src=')
    .replace('</head>', () => early)
    .replaceAll('<link rel="modulepreload" crossorigin', '<link rel="modulepreload" crossorigin fetchpriority="low"').replace(shellPattern, () => body)
}

for (const lang of LANGS) {
  for (const { path, key, image } of ROUTES) {
    const title = texts[lang].titles[key]
    const description = texts[lang].seo[key]
    if (!title || !description) throw new Error(`Missing titles.${key} or seo.${key} in ${lang}.json`)

    const address = pathIn(lang, path)
    let html = template
    for (const [pattern, replacement] of [
      ...rules(title, description, SITE_URL + address, SITE_URL + image),
      ...languageRules(lang, path),
      [schemaPattern, schemaFor(path, address, title)],
    ]) {
      if (!pattern.test(html)) throw new Error(`Template tag not found for ${address}: ${pattern}`)
      html = html.replace(pattern, () => replacement)
    }
    const content = await renderPage(address)
    if (!content.includes('<h1')) throw new Error(`${address} was rendered without its content`)
    const dir = join(dist, address)
    mkdirSync(dir, { recursive: true })
    html = page(html, key, lang, content)
    if (lang === 'en') html = moveToSpanish(html)
    html = withPolicy(html)
    writeFileSync(join(dir, 'index.html'), html)
    console.log(`prerendered ${address} (${Math.round(html.length / 1024)} KB)`)
  }
}

// The page for unknown addresses keeps the template's loading shell: React draws
// the NotFound page into it. It must not be indexed or claim to be another page.
const notFound = { title: texts.en.titles.notFound, description: texts.en.seo.notFound }
if (!notFound.title || !notFound.description) throw new Error('Missing titles.notFound or seo.notFound in en.json')
const changes = [
  // Same tags as any page, but no canonical link, no address of its own and no
  // version in another language
  ...rules(notFound.title, notFound.description, '', SITE_URL + DEFAULT_IMAGE)
    .filter(([pattern]) => !/canonical|og:url/.test(pattern.source)),
  [/<link rel="canonical" href="[^"]*" \/>/, '<meta name="robots" content="noindex" />'],
  [/\s*<meta property="og:url" content="[^"]*" \/>/, ''],
  [alternatesPattern, ''],
  [schemaPattern, schemaFor('/404')],
]
let notFoundHtml = template
for (const [pattern, replacement] of changes) {
  if (!pattern.test(notFoundHtml)) throw new Error(`Template tag not found for 404.html: ${pattern}`)
  notFoundHtml = notFoundHtml.replace(pattern, () => replacement)
}
writeFileSync(join(dist, '404.html'), withPolicy(moveToSpanish(notFoundHtml)))
console.log('wrote 404.html')
