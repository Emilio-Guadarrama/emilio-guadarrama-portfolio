// Checks the built site the way a visitor uses it. Run `npm run build` first, then
// `npm run check`, or only the checks whose name contains some text:
// `npm run check -- contact`. GitHub runs them all on every pull request
// (.github/workflows/check.yml).
//
// Files:   status codes, redirects, 404s, links, page metadata, the links between the
//          EN and ES versions, sitemap, EN/ES texts
// Browser: every page in EN and ES at phone and desktop width (script errors, missing
//          files, broken images, sideways scroll), the 404 page, the language button,
//          links staying in one language, the Back button, the menu, printing and the contact form
//
// Nothing leaves this computer: outside requests get an empty answer, and the
// contact form talks to a fake endpoint, so no message is ever sent.
//
// It uses the installed Chrome; set CHROME_PATH to use another one.
import { createServer } from 'node:http'
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'
import { LANGS, LOCALES, ROUTES, SITE_URL, alternates, pathIn, splitPath } from '../src/seo/routes.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const json = (file) => JSON.parse(readFileSync(join(root, file), 'utf-8'))
const vercel = json('vercel.json')
const texts = { en: json('src/i18n/en.json'), es: json('src/i18n/es.json') }

// Every page in every language, at its own address
const PAGES = LANGS.flatMap((lang) => ROUTES.map((route) => ({ ...route, lang, page: route.path, path: pathIn(lang, route.path) })))
const WIDTHS = [375, 1440]
const AT_ONCE = 3
const FORM_HOST = 'formspree.io'
const only = process.argv[2]?.toLowerCase()

if (!existsSync(join(dist, '404.html'))) {
  console.error('No build found in dist/. Run `npm run build` first.')
  process.exit(1)
}

/* ── Results ─────────────────────────────────────────────────────── */
let passed = 0
const failures = []

// Runs one check. `fn` returns a list of problems, or throws.
async function check(name, fn) {
  if (only && !name.toLowerCase().includes(only)) return
  let problems
  try {
    problems = (await fn()) ?? []
  } catch (error) {
    problems = [error.message]
  }
  if (problems.length === 0) { passed++; return }
  failures.push(name)
  console.log(`FAIL  ${name}`)
  for (const problem of new Set(problems)) console.log(`      ${problem}`)
}

const expect = (condition, message) => { if (!condition) throw new Error(message) }

/* ── A small server that answers like Vercel does ────────────────── */
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.pdf': 'application/pdf',
  '.xml': 'text/xml', '.txt': 'text/plain', '.webp': 'image/webp', '.woff2': 'font/woff2',
}

// The built file for an address, or null
function fileFor(pathname) {
  const file = normalize(join(dist, decodeURIComponent(pathname)))
  if (file !== dist && !file.startsWith(dist + sep)) return null
  if (!existsSync(file)) return null
  if (!statSync(file).isDirectory()) return file
  const index = join(file, 'index.html')
  return existsSync(index) ? index : null
}

const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  const redirect = vercel.redirects.find((r) => r.source === pathname)
  if (redirect) {
    res.writeHead(redirect.permanent ? 308 : 307, { location: redirect.destination })
    res.end()
    return
  }
  const found = fileFor(pathname)
  const file = found ?? join(dist, '404.html')
  res.writeHead(found ? 200 : 404, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  createReadStream(file).pipe(res)
})
await new Promise((resolve, reject) => {
  server.once('error', reject)
  server.listen(0, '127.0.0.1', resolve)
})
const base = `http://127.0.0.1:${server.address().port}`

/* ── Files ───────────────────────────────────────────────────────── */
const status = async (path) => (await fetch(base + path, { redirect: 'manual' })).status
function htmlOf(path) {
  const file = path === '/404' ? join(dist, '404.html') : fileFor(path)
  if (!file) throw new Error(`${path} has no HTML file`)
  return readFileSync(file, 'utf-8')
}
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;/g, "'").replace(/&amp;/g, '&')

// Every address on this site that a page points to
function localAddresses(html) {
  const found = [...html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map((m) => m[1])
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/gi)) {
    found.push(...set.split(',').map((part) => part.trim().split(/\s+/)[0]))
  }
  return found.map(decode)
    .map((url) => (url.startsWith(SITE_URL) ? url.slice(SITE_URL.length) || '/' : url))
    .filter((url) => (url.startsWith('/') || url.startsWith('#')) && !url.startsWith('//'))
}

function flatten(value, prefix = '') {
  return Object.entries(value).flatMap(([key, v]) =>
    v && typeof v === 'object' ? flatten(v, `${prefix}${key}.`) : [[prefix + key, v]])
}

async function fileChecks() {
  await check('every page answers 200, with and without a final slash', async () => {
    const problems = []
    for (const { path } of PAGES) {
      for (const address of path === '/' ? ['/'] : [path, `${path}/`]) {
        const code = await status(address)
        if (code !== 200) problems.push(`${address} answers ${code}`)
      }
    }
    return problems
  })

  await check('unknown addresses answer 404', async () => {
    const problems = []
    if (vercel.rewrites?.some((r) => /\*|:/.test(r.source))) problems.push('vercel.json has a catch-all rewrite, which hides 404s')
    for (const address of ['/nope', '/projects/nope', '/es/nope', '/es/projects/nope', '/photos/nope.jpg', '/assets/nope.js', '/.env']) {
      const code = await status(address)
      if (code !== 404) problems.push(`${address} answers ${code}`)
    }
    return problems
  })

  await check('redirects lead to something that exists', () => vercel.redirects
    .filter(({ destination }) => destination.startsWith('/') && !fileFor(destination))
    .map(({ source, destination }) => `${source} goes to ${destination}, which does not exist`))

  await check('links and files used by the pages exist', () => {
    const ids = new Map() // page → the ids it contains
    const idsOf = (path) => {
      if (!ids.has(path)) ids.set(path, new Set([...htmlOf(path).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])))
      return ids.get(path)
    }
    const problems = []
    for (const { path } of [...PAGES, { path: '/404' }]) {
      for (const address of localAddresses(htmlOf(path))) {
        const [target, hash] = address.split('#')
        const pathname = target.split('?')[0].replace(/(.)\/$/, '$1') || path
        const redirected = vercel.redirects.some((r) => r.source === pathname)
        if (!redirected && pathname !== '/404' && !fileFor(pathname)) problems.push(`${path} points to ${address}, which does not exist`)
        else if (hash && PAGES.some((r) => r.path === pathname) && !idsOf(pathname).has(hash)) {
          problems.push(`${path} points to ${address}, but that page has no section "${hash}"`)
        }
      }
    }
    return problems
  })

  await check('each page has its own title, description, address and share image', () => {
    const problems = []
    const seen = new Map()
    for (const { path, image, key, lang } of PAGES) {
      const html = htmlOf(path)
      const read = (pattern) => html.match(pattern)?.[1] ?? ''
      const title = read(/<title>([^<]*)<\/title>/)
      const description = read(/<meta name="description" content="([^"]*)"/)
      if (!title || !description) problems.push(`${path} has no title or description`)
      if (decode(title) !== texts[lang].titles[key] || decode(description) !== texts[lang].seo[key]) problems.push(`${path} has a title or description that is not its ${lang.toUpperCase()} one`)
      // A project's name can be the same in both languages
      if (seen.has(lang + title)) problems.push(`${path} has the same title as ${seen.get(lang + title)}`)
      seen.set(lang + title, path)
      if (read(/<meta property="og:url" content="([^"]*)"/) !== SITE_URL + path) problems.push(`${path} is shared with the wrong address`)
      if (read(/<link rel="canonical" href="([^"]*)"/) !== SITE_URL + path) problems.push(`${path} has the wrong canonical address`)
      if (decode(description).length > 165) problems.push(`${path} has a description of ${decode(description).length} characters; search results cut it after about 160`)
      if (/<meta name="robots" content="noindex"/.test(html)) problems.push(`${path} is hidden from search engines`)
      if (!fileFor(image)) problems.push(`${path} uses the share image ${image}, which does not exist`)
    }
    if (!/<meta name="robots" content="noindex"/.test(htmlOf('/404'))) problems.push('404.html can be indexed')
    return problems
  })

  await check('every page only allows its own scripts', () => {
    const problems = []
    for (const path of [...PAGES.map((p) => p.path), '/404']) {
      const policy = htmlOf(path).match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/)?.[1] ?? ''
      if (!policy.includes("script-src 'self'")) problems.push(`${path} has no security policy for scripts`)
      if (/unsafe-/.test(policy)) problems.push(`${path} allows unsafe scripts`)
    }
    return problems
  })

  await check('each page says its language and points to its other version', () => {
    const problems = []
    for (const { path, page, lang } of PAGES) {
      const html = htmlOf(path)
      if (!html.includes(`<html lang="${lang}">`)) problems.push(`${path} does not say it is in ${lang.toUpperCase()}`)
      if (!html.includes(`<div id="root" data-prerendered="${lang}">`)) problems.push(`${path} was not rendered in ${lang.toUpperCase()}`)
      if (!html.includes(`<meta property="og:locale" content="${LOCALES[lang]}"`)) problems.push(`${path} has the wrong og:locale`)
      const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`)
      const wanted = alternates(page).map(({ hreflang, href }) => `${hreflang} ${href}`)
      if (links.join() !== wanted.join()) problems.push(`${path} has the hreflang links ${links.join(', ') || '(none)'}`)
    }
    if (/hreflang=/.test(htmlOf('/404').split('</head>')[0])) problems.push('404.html claims to have versions in other languages')
    return problems
  })

  await check('links stay in the language of the page', () => {
    const problems = []
    for (const { path, page, lang } of PAGES) {
      const links = [...htmlOf(path).split('</head>')[1].matchAll(/<a\s[^>]*>/gi)].map((m) => m[0])
      const other = pathIn(lang === 'es' ? 'en' : 'es', page)
      let switches = 0
      for (const link of links) {
        const href = decode(link.match(/\shref="([^"]*)"/)?.[1] ?? '')
        if (/\shreflang=/i.test(link)) {
          switches++
          if (href !== other) problems.push(`${path}: the language button leads to ${href} instead of ${other}`)
          continue
        }
        const target = splitPath(href.split('#')[0])
        if (ROUTES.some((r) => r.path === target.path) && target.lang !== lang) problems.push(`${path} links to ${href}`)
      }
      if (!switches) problems.push(`${path} has no language button`)
    }
    return problems
  })

  await check('the profile data for search engines is valid', () => {
    const problems = []
    for (const { path, page } of PAGES) {
      const data = htmlOf(path).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
      if (!data) { problems.push(`${path} has no profile data`); continue }
      const entries = JSON.parse(data)['@graph']
      const find = (type) => entries.find((entry) => entry['@type'] === type)
      const person = find('Person')
      if (!person || !find('WebSite')) { problems.push(`${path} is missing the person or the site name`); continue }
      if (!fileFor(person.image.replace(SITE_URL, ''))) problems.push(`${path} uses the photo ${person.image}, which does not exist`)
      const profile = find('ProfilePage')
      if (Boolean(profile) !== (page === '/')) problems.push(`${path} ${profile ? 'claims to be' : 'is not marked as'} the profile page`)
      if (profile && profile.url !== SITE_URL + path) problems.push(`${path} gives the profile the address ${profile.url}`)
      if (profile && profile.mainEntity['@id'] !== person['@id']) problems.push(`${path} does not link the profile to the person`)
    }
    return problems
  })

  await check('sitemap.xml lists every page with its other version', () => {
    const entries = readFileSync(join(dist, 'sitemap.xml'), 'utf-8').split('<url>').slice(1)
      .map((entry) => ({ url: entry.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1], links: [...entry.matchAll(/hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`) }))
    const listed = entries.map(({ url }) => url)
    const wanted = PAGES.map(({ path }) => SITE_URL + path)
    return [
      ...PAGES.filter(({ path, page }) => {
        const entry = entries.find(({ url }) => url === SITE_URL + path)
        return entry && entry.links.join() !== alternates(page).map(({ hreflang, href }) => `${hreflang} ${href}`).join()
      }).map(({ path }) => `wrong hreflang links: ${path}`),
      ...wanted.filter((url) => !listed.includes(url)).map((url) => `missing: ${url}`),
      ...listed.filter((url) => !wanted.includes(url)).map((url) => `not a page: ${url}`),
    ]
  })

  await check('every text exists in EN and ES', () => {
    const problems = []
    const all = Object.fromEntries(LANGS.map((lang) => [lang, new Map(flatten(texts[lang]))]))
    for (const [lang, other] of [['en', 'es'], ['es', 'en']]) {
      for (const [key, value] of all[lang]) {
        if (!all[other].has(key)) problems.push(`${key} is in ${lang}.json but not in ${other}.json`)
        else if (value !== '' && all[other].get(key) === '') problems.push(`${key} is empty in ${other}.json`)
      }
    }
    return problems
  })
}

/* ── Browser ─────────────────────────────────────────────────────── */
// Opens a page (its Spanish address when `lang` is es) in a clean profile and collects
// everything that goes wrong in it. `stored` is the language chosen on an earlier visit.
// `form` answers the contact form's requests. On a busy computer Chrome can stall
// while opening a page, so a page that does not load in time gets a second try.
async function visit(...args) {
  try {
    return await visitOnce(...args)
  } catch (error) {
    if (!error.didNotLoad) throw error
    console.log(`retry ${args[1]}: ${error.message}`)
    return visitOnce(...args)
  }
}

async function visitOnce(browser, path, { lang, width, form, stored }, run) {
  const context = await browser.createBrowserContext()
  try {
    const page = await context.newPage()
    const problems = []
    page.on('pageerror', (error) => problems.push(`script error: ${error.message}`))
    page.on('console', (message) => {
      // The browser reports the 404 page's own status as an error; that one is right
      if (message.type() === 'error' && !/status of 404/.test(message.text())) problems.push(`console error: ${message.text()}`)
    })
    page.on('response', (response) => {
      const own = response.url().startsWith(base) && !response.request().isNavigationRequest()
      if (own && response.status() >= 400) problems.push(`${response.url().slice(base.length)} answers ${response.status()}`)
    })
    await page.setRequestInterception(true)
    page.on('request', (request) => {
      const url = new URL(request.url())
      if (url.host === FORM_HOST) {
        if (form) form(request)
        else { problems.push('the page contacted the form service by itself'); request.abort() }
      } else if (url.origin === base && !url.pathname.startsWith('/_vercel/')) request.continue()
      else if (url.protocol.startsWith('http')) request.respond({ status: 200, contentType: request.resourceType() === 'stylesheet' ? 'text/css' : 'text/javascript', body: '' })
      else request.continue()
    })
    if (stored) {
      await page.evaluateOnNewDocument((value) => {
        if (!localStorage.getItem('lang')) localStorage.setItem('lang', value)
      }, stored)
    }
    await page.setViewport({ width, height: width < 768 ? 740 : 900 })
    await page.goto(base + pathIn(lang, path), { waitUntil: 'load', timeout: 20000 }).catch((error) => {
      throw Object.assign(error, { didNotLoad: error.name === 'TimeoutError' })
    })
    await page.waitForSelector('#main-content h1', { timeout: 10000 })
    // The text is there before the script is; wait until React has taken over
    await page.waitForFunction(() => {
      const el = document.getElementById('main-content')
      return el && Object.keys(el).some((key) => key.startsWith('__react'))
    }, { timeout: 10000 }).catch(() => { throw new Error('the script did not start') })
    await run(page, problems)
    // Errors can come a moment later
    await new Promise((resolve) => setTimeout(resolve, 500))
    return problems
  } finally {
    await context.close()
  }
}

// Scrolls through the page so everything that loads on sight does so
const scrollThrough = (page) => page.evaluate(async () => {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.8) {
    window.scrollTo({ top: y, behavior: 'instant' })
    await wait(50)
  }
  const pending = () => [...document.images].some((img) => !img.complete)
  for (let i = 0; i < 50 && pending(); i++) await wait(100)
})

async function look(page, problems, { lang, width }) {
  await scrollThrough(page)
  const seen = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    headings: document.querySelectorAll('h1').length,
    contentWidth: document.documentElement.scrollWidth,
    broken: [...document.images].filter((img) => img.complete && img.naturalWidth === 0 && img.currentSrc).map((img) => img.currentSrc),
    unnamed: [...document.images].filter((img) => !img.hasAttribute('alt')).map((img) => img.currentSrc),
    // i18next shows the key itself when a text is missing
    keys: [...new Set(document.body.innerText.match(/\b[a-z][a-zA-Z0-9]*(?:\.[a-zA-Z0-9]+){2,}\b/g) ?? [])],
  }))
  if (seen.lang !== lang) problems.push(`the page says its language is "${seen.lang}"`)
  if (seen.headings !== 1) problems.push(`${seen.headings} main headings (h1) instead of 1`)
  if (seen.contentWidth > width) problems.push(`scrolls sideways: the content is ${seen.contentWidth}px wide`)
  for (const src of seen.broken) problems.push(`broken image: ${src}`)
  for (const src of seen.unnamed) problems.push(`image without alt text: ${src}`)
  const sections = new Set(Object.keys(texts.en))
  for (const key of seen.keys) if (sections.has(key.split('.')[0])) problems.push(`untranslated text: ${key}`)
}

const pageJobs = (browser) => [...ROUTES.map(({ path }) => path), '/nope'].flatMap((path) =>
  LANGS.flatMap((lang) => WIDTHS.map((width) => () =>
    check(`${pathIn(lang, path)} in ${lang.toUpperCase()} at ${width}px`, () =>
      visit(browser, path, { lang, width }, (page, problems) => look(page, problems, { lang, width }))))))

const clickLanguage = (page, lang) => page.locator(`header a[aria-label="${texts[lang].nav.switchLang}"]`).click()

// Waits until the page at `path` shows `text` and says it is in `lang`
const shown = (page, lang, path, text) => page.waitForFunction(
  (wanted, code, address) => document.body.innerText.toLowerCase().includes(wanted.toLowerCase()) &&
    document.documentElement.lang === code && location.pathname === address,
  { timeout: 5000 }, text, lang, path)
  .catch(async () => { throw new Error(`${path} did not show in ${lang.toUpperCase()}; the browser is at ${await page.evaluate(() => `${location.pathname}, in ${document.documentElement.lang}`)}`) })

const otherJobs = (browser) => [
  () => check('the language button opens the same page in the other language', () =>
    visit(browser, '/projects/magnis', { lang: 'en', width: 1440 }, async (page) => {
      await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }))
      await clickLanguage(page, 'en')
      await shown(page, 'es', '/es/projects/magnis', texts.es.magnis.hero.back)
      expect(await page.evaluate(() => window.scrollY) === 600, 'the page moved')
      expect(await page.evaluate(() => localStorage.getItem('lang')) === 'es', 'the choice was not stored')
      // The head follows a moment after the text; the checks below name what is wrong if it never does
      await page.waitForFunction((address) => document.querySelector('link[rel="canonical"]').href === address,
        { timeout: 5000 }, `${SITE_URL}/es/projects/magnis`).catch(() => {})
      const head = await page.evaluate(() => ({
        title: document.title,
        canonical: document.querySelector('link[rel="canonical"]').href,
        locale: document.querySelector('meta[property="og:locale"]').content,
        links: document.head.querySelectorAll('link[hreflang]').length,
      }))
      expect(head.title === texts.es.titles.magnis, `the title is "${head.title}"`)
      expect(head.canonical === `${SITE_URL}/es/projects/magnis`, `the canonical address is ${head.canonical}`)
      expect(head.locale === LOCALES.es && head.links === 3, 'og:locale or the hreflang links are wrong')
      await page.reload({ waitUntil: 'load' })
      await shown(page, 'es', '/es/projects/magnis', texts.es.magnis.hero.back)
      await clickLanguage(page, 'es')
      await shown(page, 'en', '/projects/magnis', texts.en.magnis.hero.back)
      expect(await page.evaluate(() => localStorage.getItem('lang')) === 'en', 'English was not stored')
    })),

  () => check('links in Spanish lead to Spanish pages and sections', () =>
    visit(browser, '/projects/magnis', { lang: 'es', width: 1440 }, async (page) => {
      await page.locator('a.back-link').click()
      await shown(page, 'es', '/es', texts.es.hero.headline)
      await page.waitForFunction(() => location.hash === '#more-projects' && window.scrollY > 300, { timeout: 5000 })
        .catch(() => { throw new Error('the section in the link was not reached') })
      await page.locator('a.entry[href="/es/projects/radar"]').click()
      await shown(page, 'es', '/es/projects/radar', texts.es.radar.hero.back)
      // From a project page the menu goes to a section of the home page
      await page.evaluate((label) => [...document.querySelectorAll('header nav a')].find((a) => a.textContent.trim() === label).click(), texts.es.nav.about)
      await page.waitForFunction(() => location.pathname === '/es' && location.hash === '#about', { timeout: 5000 })
        .catch(() => { throw new Error('the menu did not go to a section of /es') })
    })),

  () => check('Back and Forward cross from one language to the other', () =>
    visit(browser, '/', { lang: 'es', width: 1440 }, async (page) => {
      await page.locator('a.entry[href="/es/projects/magnis"]').click()
      await shown(page, 'es', '/es/projects/magnis', texts.es.magnis.hero.back)
      await clickLanguage(page, 'es')
      await shown(page, 'en', '/projects/magnis', texts.en.magnis.hero.back)
      await page.goBack()
      await shown(page, 'es', '/es', texts.es.hero.headline)
      await page.goForward()
      await shown(page, 'en', '/projects/magnis', texts.en.magnis.hero.back)
      // After a reload the Spanish texts are not in memory when Back asks for them
      await page.reload({ waitUntil: 'load' })
      await shown(page, 'en', '/projects/magnis', texts.en.magnis.hero.back)
      await page.goBack()
      await shown(page, 'es', '/es', texts.es.hero.headline)
    })),

  () => check('Back works even before the script has started', async () => {
    const problems = await visit(browser, '/', { lang: 'es', width: 1440 }, async (page) => {
      await page.locator('a.entry[href="/es/projects/magnis"]').click()
      await shown(page, 'es', '/es/projects/magnis', texts.es.magnis.hero.back)
      await clickLanguage(page, 'es')
      await shown(page, 'en', '/projects/magnis', texts.en.magnis.hero.back)
      // A slow computer, so that Back arrives before React does
      await page.emulateCPUThrottling(4)
      await page.evaluateOnNewDocument(() => {
        if (location.pathname === '/projects/magnis') document.addEventListener('DOMContentLoaded', () => history.back())
      })
      await page.reload({ waitUntil: 'load' })
      await shown(page, 'es', '/es', texts.es.hero.headline)
    })
    // React says that the HTML was another page's (error 418) and draws the right one
    return problems.filter((p) => !/React error #418/.test(p))
  }),

  () => check('Back stays in Spanish after choosing it', () =>
    visit(browser, '/', { lang: 'en', width: 1440 }, async (page) => {
      const card = 'a.entry[href="/projects/magnis"]'
      await page.$eval(card, (el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
      const before = await page.evaluate(() => window.scrollY)
      await page.locator(card).click()
      await shown(page, 'en', '/projects/magnis', texts.en.magnis.hero.back)
      await clickLanguage(page, 'en')
      await shown(page, 'es', '/es/projects/magnis', texts.es.magnis.hero.back)
      await page.goBack()
      await shown(page, 'es', '/es', texts.es.hero.headline)
      const after = await page.evaluate(() => window.scrollY)
      expect(Math.abs(after - before) < 5, `the home page did not return to the same place (${after} instead of ${before})`)
    })),

  ...[['/projects/magnis?a=1#top', '/es/projects/magnis', (t) => t.magnis.hero.back], ['/', '/es', (t) => t.hero.headline], ['/nope', '/es/nope', (t) => t.notFound.title]]
    .map(([from, to, text]) => () => check(`someone who chose Spanish moves from ${from} to ${to}`, () =>
      visit(browser, '/volunteering/techo', { lang: 'es', stored: 'es', width: 1440 }, async (page) => {
        const entries = await page.evaluate(() => history.length)
        await page.goto(base + from, { waitUntil: 'load' })
        await shown(page, 'es', to, text(texts.es))
        const now = await page.evaluate(() => ({ rest: location.search + location.hash, entries: history.length }))
        expect(now.rest === from.replace(/^[^?#]*/, ''), `the end of the address became "${now.rest}"`)
        expect(now.entries === entries + 1, 'the English address stayed in the history, so Back would bounce')
        await page.goBack()
        expect(new URL(page.url()).pathname === '/es/volunteering/techo', `Back went to ${page.url()}`)
        // Choosing English again, the English addresses stay in English
        await page.goForward()
        await shown(page, 'es', to, text(texts.es))
        await clickLanguage(page, 'es')
        await shown(page, 'en', from.split('?')[0], text(texts.en))
        await page.reload({ waitUntil: 'load' })
        await shown(page, 'en', from.split('?')[0], text(texts.en))
      }))),

  () => check('a Spanish address is in Spanish even after choosing English', () =>
    visit(browser, '/projects/magnis', { lang: 'es', stored: 'en', width: 1440 }, (page) =>
      shown(page, 'es', '/es/projects/magnis', texts.es.magnis.hero.back))),

  () => check('Back returns to where the visitor was', () =>
    visit(browser, '/', { lang: 'en', width: 1440 }, async (page) => {
      const card = 'a.entry[href="/projects/magnis"]'
      await page.$eval(card, (el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
      const before = await page.evaluate(() => window.scrollY)
      await page.locator(card).click()
      await page.waitForFunction(() => location.pathname === '/projects/magnis' && window.scrollY === 0, { timeout: 5000 })
        .catch(() => { throw new Error('the project page did not open at its top') })
      await page.goBack()
      await page.waitForFunction((y) => location.pathname === '/' && Math.abs(window.scrollY - y) < 5, { timeout: 5000 }, before)
        .catch(() => { throw new Error('the home page did not return to the same place') })
    })),

  ...LANGS.map((lang) => () => check(`printing the ${lang.toUpperCase()} home page shows all its text`, () =>
    visit(browser, '/', { lang, width: 1440 }, async (page, problems) => {
      // Compared with what the page shows on a screen, scrolled to or not
      await page.evaluate(() => { window.onScreen = new Set([...document.querySelectorAll('main *')].filter((el) => el.checkVisibility())) })
      await page.emulateMediaType('print')
      const hidden = await page.evaluate(() => [...document.querySelectorAll('main section')]
        .filter((section) => !section.matches('.photo-strip'))
        .flatMap((section) => [...section.querySelectorAll('h2, h3, p, li, dd')])
        // The form is left out on purpose, and some texts are only for phones
        .filter((el) => el.textContent.trim() && !el.closest('.contact-panel') && window.onScreen.has(el))
        .filter((el) => !el.checkVisibility({ opacityProperty: true }))
        .map((el) => el.textContent.trim().slice(0, 40)))
      if (hidden.length) problems.push(`${hidden.length} texts are missing on paper, like "${hidden[0]}"`)
    }))),

  () => check('menu entries are links that open the right section', () =>
    visit(browser, '/projects/magnis', { lang: 'es', width: 1440 }, async (page) => {
      const links = await page.$$eval('header nav a[href*="#"]', (all) => all.map((a) => a.getAttribute('href')))
      expect(links.length === 4 && links.every((href) => href.startsWith('/es')), `the menu links to ${links.join(', ') || 'nothing'}`)
      await page.locator('header nav a[href$="#experience"]').click()
      await page.waitForFunction(() => location.pathname === '/es' && Math.abs(document.getElementById('experience')?.getBoundingClientRect().top) < 120, { timeout: 5000 })
        .catch(() => { throw new Error('the Experience entry did not open that section') })
    })),

  () => check('the IGNIS boot screen ends by itself', () =>
    visit(browser, '/projects/ignis', { lang: 'en', width: 1440 }, async (page) => {
      await page.waitForFunction(() => !document.querySelector('.boot-screen'), { timeout: 10000 })
        .catch(() => { throw new Error('it still covers the page after 10 s') })
    })),

  // The links are only on the page while a menu is open
  ...[['navbar', '/projects/magnis', 1440, 'div.navbar-desktop button[aria-expanded]'], ['hero', '/', 1440, '#hero-cv button'], ['mobile', '/', 375, '.navbar-mobile-btn']].map(([menu, path, width, button]) => () =>
    check(`CV downloads in the ${menu} menu`, () =>
      visit(browser, path, { lang: 'en', width }, async (page) => {
        await page.locator(button).click()
        await page.waitForSelector('.cv-item, .cv-btn', { visible: true, timeout: 5000 })
        const files = await page.$$eval('.cv-item, .cv-btn', (links) => links.map((a) => a.getAttribute('href')))
        expect(new Set(files).size === 4, `4 different CVs expected, found: ${files.join(', ')}`)
        for (const file of files) expect(await status(file) === 200, `${file} does not exist`)
      }))),

  ...[['en', 1440], ['es', 375]].map(([lang, width]) => () =>
    check(`contact form in ${lang.toUpperCase()} at ${width}px`, () => contactForm(browser, lang, width))),
]

async function contactForm(browser, lang, width) {
  const t = texts[lang].contact
  const sent = []
  let answer = 200 // what the fake form service says next
  const form = (request) => {
    const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }
    if (request.method() === 'OPTIONS') { request.respond({ status: 204, headers }); return }
    sent.push(JSON.parse(request.postData()))
    if (answer === 'offline') request.abort('internetdisconnected')
    else request.respond({ status: answer, headers, contentType: 'application/json', body: '{}' })
  }
  const problems = await visit(browser, '/', { lang, width, form }, async (page) => {
    const input = (key) => `#contact-${key}`
    // Only the text a visitor sees, not the copy for screen readers
    const shows = (text, what) => page.waitForFunction((wanted) => {
      const walker = document.createTreeWalker(document.getElementById('contact'), NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        const el = walker.currentNode.parentElement
        if (walker.currentNode.data.includes(wanted) && !el.closest('.sr-only') && el.checkVisibility()) return true
      }
      return false
    }, { timeout: 5000 }, text).catch(() => { throw new Error(`${what}: "${text}" did not show`) })
    const fill = async (values) => {
      for (const [key, value] of Object.entries(values)) {
        await page.click(input(key), { count: 3 })
        await page.keyboard.press('Backspace')
        await page.type(input(key), value)
      }
    }
    const submit = () => page.locator('#contact form button[type="submit"]').click()
    const value = (key) => page.$eval(input(key), (el) => el.value)

    await page.$eval('#contact', (el) => el.scrollIntoView({ behavior: 'instant' }))
    if (width < 768) await page.locator('.contact-toggle').click()
    await page.waitForSelector(input('name'), { visible: true, timeout: 5000 })

    const autofill = await page.$$eval('#contact-name, #contact-email', (all) => all.map((el) => el.autocomplete).join())
    expect(autofill === 'name,email', 'the browser cannot fill in the name and email')

    await submit()
    await shows(t.terminal.errors.required, 'empty form')
    await fill({ name: '   ', email: 'ana@example.com', message: 'Hello' })
    await submit()
    await shows(t.terminal.errors.required, 'name made of spaces')
    await fill({ name: 'Ana', email: 'not-an-email' })
    await submit()
    await shows(t.terminal.errors.email, 'bad email')
    expect(sent.length === 0, 'an invalid form was sent')

    await fill({ name: ' Ana ', email: 'ana@example.com', message: 'Hello there' })
    for (const problem of [422, 'offline']) {
      answer = problem
      const before = sent.length
      await submit()
      await shows(t.terminal.failed, `answer ${problem}`)
      expect(sent.length === before + 1, `answer ${problem}: the form was not sent once`)
      expect(await value('message') === 'Hello there', `answer ${problem}: the message was lost`)
    }

    answer = 200
    await submit()
    await shows(t.terminal.sent, 'message sent')
    const last = sent.at(-1)
    expect(last.name === 'Ana' && last.email === 'ana@example.com' && last.message === 'Hello there', `wrong data was sent: ${JSON.stringify(last)}`)
    expect(last._gotcha === '', 'the spam trap was not empty')
  })
  // The browser logs the failures this check causes on purpose
  return problems.filter((p) => !/status of 422|ERR_INTERNET_DISCONNECTED/.test(p))
}

/* ── Run ─────────────────────────────────────────────────────────── */
const started = Date.now()
await fileChecks()

const browser = await puppeteer.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }),
  args: process.env.CI ? ['--no-sandbox'] : [],
})
try {
  const jobs = [...otherJobs(browser), ...pageJobs(browser)]
  await Promise.all(Array.from({ length: AT_ONCE }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }))
} finally {
  await browser.close()
  server.close()
  server.closeAllConnections()
}

if (passed + failures.length === 0) failures.push(`no check matches "${only}"`)
const seconds = Math.round((Date.now() - started) / 1000)
console.log(`${passed} checks passed, ${failures.length} failed (${seconds} s)`)
if (only) console.log(`Only the checks with "${only}" in their name were run`)
process.exitCode = failures.length ? 1 : 0
