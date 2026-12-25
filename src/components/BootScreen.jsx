/* ── IGNIS boot screen ────────────────────────────────────────────────
 * What the board prints over USB on a good first power-up. The lines are the
 * Serial messages in the IGNIS v2.2 firmware (FC_Ignis-v2.2.ino, DataLogger.h),
 * so keep them in step with that code and in English in both languages.
 *
 * Shown on the IGNIS page only, once per session, and never with reduced motion.
 * The timing is all CSS (.boot-screen in index.css): it runs before the script
 * arrives and always ends by itself with a hard cut to the page.
 * ─────────────────────────────────────────────────────────────────── */

import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useBrowserValue } from '../hooks/useBrowserValue'
import { splitPath } from '../seo/routes'
import { readStored, writeStored } from '../utils/storage'

const LINES = [
  { text: '[SD] logging to /FLIGHT000.CSV' },
  { text: '=== IGNIS 1.0.0 | boot 1 | reset POWERON | NEW FLIGHT ===', tone: 'boot-line-title' },
  { text: 'BMP180=1 MPU6050=1 SD=1 LoRa=1 | drogue CH2, main CH1' },
  { text: '!!! Board powered = PYRO LIVE !!!', tone: 'boot-line-strong' },
]

// scripts/prerender-routes.mjs reads the same key before the first paint
const alreadySeen = () =>
  !!readStored('sessionStorage', 'booted') ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function BootScreen() {
  const { pathname } = useLocation()
  const skip = useBrowserValue(alreadySeen, false)
  const [done, setDone] = useState(false)
  if (done || skip || splitPath(pathname).path.replace(/\/+$/, '') !== '/projects/ignis') return null
  return <Log onDone={() => { writeStored('sessionStorage', 'booted', '1'); setDone(true) }} />
}

function Log({ onDone }) {
  const { t } = useTranslation()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === ' ') e.preventDefault() // Space would also scroll the page
      onDone()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onDone])

  // The log can finish before the script arrives, and then there is no
  // animationend left to hear
  const onMount = (el) => {
    if (el && getComputedStyle(el).visibility === 'hidden') onDone()
  }

  return (
    <div
      ref={onMount}
      className="boot-screen"
      aria-hidden="true"
      onClick={onDone}
      onAnimationEnd={(e) => { if (e.target === e.currentTarget) onDone() }}
    >
      <div className="term boot-term">
        <div className="term-bar">
          <span className="term-dot" /><span className="term-dot" /><span className="term-dot" />
          <span className="term-title">{t('boot.title')}</span>
        </div>
        <div className="term-body">
          {LINES.map(({ text, tone = '' }, i) => (
            <p key={text} className={`boot-line ${tone}`} style={{ animationDelay: `${150 + i * 220}ms` }}>{text}</p>
          ))}
        </div>
      </div>
      <p className="boot-skip">{t('boot.skip')}</p>
    </div>
  )
}
