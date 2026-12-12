import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ROUTES, SITE_URL, DEFAULT_IMAGE } from '../seo/routes'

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

/* Keeps the head in step with the current route and language: description,
 * canonical URL, Open Graph and Twitter text and share image. The title itself is set by each
 * page through usePageTitle. Unknown URLs are marked noindex and lose their
 * canonical so they never point search engines at the homepage. */
export default function RouteMeta() {
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const route = ROUTES.find((r) => r.path === path)
    const key = route ? route.key : 'notFound'
    const title = t(`titles.${key}`)
    const description = t(`seo.${key}`)
    const url = route ? SITE_URL + (route.path === '/' ? '/' : route.path) : null

    setRobots(!route)
    setCanonical(url)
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
