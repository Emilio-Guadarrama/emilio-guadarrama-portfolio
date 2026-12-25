import { Component } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '../hooks/usePageTitle'
import { pathIn } from '../seo/routes'

// Shown when a page fails to load or render. The usual cause is a page file
// that no longer exists because the site was updated while the tab was open,
// so reloading is the fix.
function RouteError() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('titles.error'))

  return (
    <section role="alert" style={{ paddingTop: 60, minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '64px 24px', width: '100%' }}>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 16 }}>
          {t('routeError.title')}
        </h1>
        <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '52ch', marginBottom: 32 }}>
          {t('routeError.desc')}
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="ext-link"
            style={{ background: 'transparent', cursor: 'pointer', fontFamily: 'inherit' }}
            onClick={() => window.location.reload()}
          >
            {t('routeError.reload')}
          </button>
          {/* A plain link on purpose: a full page load gets a fresh copy of the site */}
          <a href={pathIn(i18n.language, '/')} className="ext-link">{t('notFound.home')}</a>
        </div>
      </div>
    </section>
  )
}

export default class RouteErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <RouteError /> : this.props.children
  }
}
