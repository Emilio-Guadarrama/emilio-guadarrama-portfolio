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
  { path: '/projects/wgs',          key: 'wgs', image: '/og/wgs.jpg' },
  { path: '/volunteering/techo',    key: 'techo', image: '/og/techo.jpg' },
  { path: '/volunteering/fifa-wc',  key: 'fifawc', image: '/og/fifa-wc.jpg' },
]
