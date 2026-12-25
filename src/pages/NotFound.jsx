import { useLocation } from 'react-router-dom'
import Link from '../components/Link'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '../hooks/usePageTitle'
import { ROUTES, pathIn } from '../seo/routes'
import { closestRoute } from '../seo/closestRoute'

// A mistyped address can hold anything; show it readable, and never crash on it
function readable(path) {
  try { return decodeURIComponent(path) } catch { return path }
}

export default function NotFound() {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation() // without the /es of Spanish addresses
  usePageTitle(t('titles.notFound'))

  const suggestion = closestRoute(pathname)
  // Page titles read "Name — Emilio Guadarrama"; the list only needs the name
  const nameOf = (route) => (route.path === '/' ? t('notFound.homeName') : t(`titles.${route.key}`).split(' — ')[0])

  return (
    <section className="notfound">
      <div className="notfound-grid">
        <div>
          <h1 className="section-heading notfound-title">{t('notFound.title')}</h1>
          <p className="notfound-desc">{t('notFound.desc')}</p>
          {suggestion && (
            <p className="notfound-suggest">
              {t('notFound.suggest')} <Link to={suggestion.path}>{nameOf(suggestion)}</Link>?
            </p>
          )}
          <Link to="/" className="ext-link">{t('notFound.home')}</Link>
        </div>

        {/* Same window as the contact form */}
        <div className="term">
          <div className="term-bar">
            <span className="term-dot" /><span className="term-dot" /><span className="term-dot" />
            <span className="term-title">{t('notFound.terminalTitle')}</span>
          </div>
          <div className="term-body">
            <p className="term-muted">$ open <span className="term-path">{readable(pathIn(i18n.language, pathname))}</span></p>
            <p>{t('notFound.error')}</p>
            <p className="term-muted term-gap">$ ls ./pages</p>
            <nav aria-label={t('notFound.listLabel')}>
              <ul className="term-list">
                {ROUTES.map((route) => (
                  <li key={route.path}>
                    <Link to={route.path} className={`term-row${suggestion?.path === route.path ? ' is-suggested' : ''}`}>
                      <span className="term-row-path">{pathIn(i18n.language, route.path)}</span>
                      <span className="term-row-name">{nameOf(route)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="term-muted" aria-hidden="true">$ <span className="term-cursor" /></p>
          </div>
        </div>
      </div>
    </section>
  )
}
