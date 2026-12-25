/* ── Shown while a page's files are downloading ──────────────────────
 * Nothing for the first 300 ms, so a normal load does not flash. Then a
 * terminal-style "loading /path" line. After 8 s it says the load is slow
 * and offers a reload, so a stuck connection is not a blank screen.
 * A load that fails outright is handled by RouteErrorBoundary instead.
 * ─────────────────────────────────────────────────────────────────── */

import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { pathIn } from '../seo/routes'

const SHOW_MS = 300
const SLOW_MS = 8000

export default function PageLoading() {
  const [phase, setPhase] = useState('quiet') // quiet | loading | slow
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const show = setTimeout(() => setPhase('loading'), SHOW_MS)
    const slow = setTimeout(() => setPhase('slow'), SLOW_MS)
    return () => { clearTimeout(show); clearTimeout(slow) }
  }, [])

  return (
    <div className="page-loading">
      {/* mounted from the start so screen readers hear what appears in it */}
      <div className="page-loading-inner" role="status">
        {phase !== 'quiet' && (
          <p className="page-loading-line">
            {t('loading.label')} <span className="term-path">{pathname}</span> <span className="term-cursor" aria-hidden="true" />
          </p>
        )}
        {phase === 'slow' && (
          <>
            <p className="page-loading-slow">{t('loading.slow')}</p>
            <div className="page-loading-actions">
              <button type="button" className="ext-link page-loading-reload" onClick={() => window.location.reload()}>
                {t('routeError.reload')}
              </button>
              <a href={pathIn(i18n.language, '/')} className="ext-link">{t('notFound.home')}</a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
