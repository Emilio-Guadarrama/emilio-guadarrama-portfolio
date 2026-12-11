// Single source of truth for the indexable routes. Used at runtime by
// RouteMeta and at build time by scripts/prerender-routes.mjs.
// `key` matches titles.<key> and seo.<key> in the i18n files.
export const SITE_URL = 'https://emilio-guadarrama-portfolio.vercel.app'

export const ROUTES = [
  { path: '/',                      key: 'home' },
  { path: '/projects/ignis',        key: 'ignis' },
  { path: '/projects/satellite',    key: 'satellite' },
  { path: '/projects/ignitia',      key: 'ignitia' },
  { path: '/projects/frc',          key: 'frc' },
  { path: '/projects/wgs',          key: 'wgs' },
  { path: '/volunteering/techo',    key: 'techo' },
  { path: '/volunteering/fifa-wc',  key: 'fifawc' },
]
