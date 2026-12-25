// Single source of truth for the indexable routes. Used at runtime by
// RouteMeta and at build time by scripts/prerender-routes.mjs.
// `key` matches titles.<key> and seo.<key> in the i18n files.
// `image` is the share card for that page (1200x627); the cards in public/og
// come from scripts/make-share-images.mjs.
export const SITE_URL = 'https://emilioguadarrama.com'

export const DEFAULT_IMAGE = '/og-image.png'

export const ROUTES = [
  { path: '/',                      key: 'home', image: '/og-image.png' },
  { path: '/projects/ignis',        key: 'ignis', image: '/og/ignis.jpg' },
  { path: '/projects/magnis',       key: 'magnis', image: '/og/magnis.jpg' },
  { path: '/projects/satellite',    key: 'satellite', image: '/og/satellite.jpg' },
  { path: '/projects/ignitia',      key: 'ignitia', image: '/og/ignitia.jpg' },
  { path: '/projects/frc',          key: 'frc', image: '/og/frc.jpg' },
  { path: '/projects/radar',         key: 'radar', image: '/og/radar.jpg' },
  { path: '/volunteering/techo',    key: 'techo', image: '/og/techo.jpg' },
  { path: '/volunteering/fifa-wc',  key: 'fifawc', image: '/og/fifa-wc.jpg' },
]

// English pages live at the addresses above and Spanish ones under /es. The address
// alone decides the language of a page.
export const LANGS = ['en', 'es']
export const LOCALES = { en: 'en_US', es: 'es_MX' }

// The address of a page in one language: ('es', '/#contact') gives /es#contact
export function pathIn(lang, path) {
  if (lang !== 'es') return path
  return `/es${/^\/(?=$|[#?])/.test(path) ? path.slice(1) : path}`
}

// The reverse: '/es/projects/ignis' gives { lang: 'es', path: '/projects/ignis' }
export function splitPath(pathname) {
  const spanish = /^\/es(?=\/|$)/.test(pathname)
  return spanish ? { lang: 'es', path: pathname.slice(3) || '/' } : { lang: 'en', path: pathname }
}

// Tells search engines which addresses hold the same page: one per language, and
// English for everyone else
export const alternates = (path) => [
  ...LANGS.map((lang) => ({ hreflang: lang, href: SITE_URL + pathIn(lang, path) })),
  { hreflang: 'x-default', href: SITE_URL + path },
]
