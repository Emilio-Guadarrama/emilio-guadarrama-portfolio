import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ROUTES, SITE_URL, DEFAULT_IMAGE, LOCALES, alternates, pathIn, splitPath } from '../seo/routes'

function setContent(selector, value) {
  document.head.querySelector(selector)?.setAttribute('content', value)
}

function setRobots(noindex) {
  let el = document.head.querySelector('meta[name="robots"]')
  if (!noindex) { el?.remove(); return }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', 'robots')
    document.head.appendChild(el)
  }
  el.setAttribute('content', 'noindex')
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!href) { el?.remove(); return }
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

// The links between a page and its other languages; none on unknown addresses
function setAlternates(links) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove())
  for (const { hreflang, href } of links) {
    const el = document.createElement('link')
    el.setAttribute('rel', 'alternate')
    el.setAttribute('hreflang', hreflang)
    el.setAttribute('href', href)
    document.head.appendChild(el)
  }
}

/* Keeps the head in step with the current route and language: description,
 * canonical URL, links to the other language, Open Graph and Twitter text and share image. The title itself is set by each
 * page through usePageTitle. Unknown URLs are marked noindex and lose their
 * canonical so they never point search engines at the homepage. */
export default function RouteMeta() {
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const { lang, path: page } = splitPath(pathname)
    const path = page === '/' ? '/' : page.replace(/\/+$/, '')
    const route = ROUTES.find((r) => r.path === path)
    const key = route ? route.key : 'notFound'
    const title = t(`titles.${key}`)
    const description = t(`seo.${key}`)
    const url = route ? SITE_URL + pathIn(lang, route.path) : null

    setRobots(!route)
    setCanonical(url)
    setAlternates(route ? alternates(route.path) : [])
    setContent('meta[property="og:locale"]', LOCALES[lang])
    setContent('meta[property="og:locale:alternate"]', LOCALES[lang === 'es' ? 'en' : 'es'])
    setContent('meta[name="description"]', description)
    setContent('meta[property="og:title"]', title)
    setContent('meta[property="og:description"]', description)
    setContent('meta[name="twitter:title"]', title)
    setContent('meta[name="twitter:description"]', description)
    if (url) setContent('meta[property="og:url"]', url)
    const image = SITE_URL + (route ? route.image : DEFAULT_IMAGE)
    setContent('meta[property="og:image"]', image)
    setContent('meta[name="twitter:image"]', image)
    setContent('meta[property="og:image:alt"]', route ? title : 'Emilio Guadarrama')
  }, [pathname, t, i18n.language])

  return null
}
