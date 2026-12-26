/* ── LASC 2026 flight chart ────────────────────────────────────────────
 * Altitude against time from the RRC3 backup altimeter, launch to parachute
 * deployment, with apogee and deployment marked. Hover (or focus it and use
 * the arrow keys) to read any sample; the full table sits under the chart.
 * Drawn in pixels from the measured width, so text stays the same size on
 * every screen.
 * ─────────────────────────────────────────────────────────────────── */

import { useState, useRef, useEffect, useId } from 'react'
import { useTranslation } from 'react-i18next'
import { LASC_FLIGHT as DATA, APOGEE, DEPLOY } from '../data/lascFlight'

const X_MAX = 12.5
const Y_MAX = 350
const X_TICKS = [0, 2, 4, 6, 8, 10, 12]
const Y_TICKS = [0, 100, 200, 300]
const M = { top: 28, right: 12, bottom: 46, left: 40 }
const STEP = 5 // arrow keys move 5 samples (0.25 s)

const num = (v, d = 1) => v.toFixed(d)

export default function FlightChart() {
  const { t } = useTranslation()
  const box = useRef(null)
  const [w, setW] = useState(0)
  const [hover, setHover] = useState(null)
  const captionId = useId()

  useEffect(() => {
    const el = box.current
    const ro = new ResizeObserver(([e]) => setW(Math.floor(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const h = w < 520 ? 240 : 300
  const iw = Math.max(0, w - M.left - M.right)
  const ih = h - M.top - M.bottom
  const x = (s) => M.left + (s / X_MAX) * iw
  const y = (m) => M.top + ih - (m / Y_MAX) * ih
  const path = DATA.map(([s, m], i) => `${i ? 'L' : 'M'}${x(s).toFixed(1)},${y(m).toFixed(1)}`).join('')

  // Nearest sample to the pointer (samples are evenly spaced, 0.05 s)
  const pick = (clientX) => {
    const r = box.current.getBoundingClientRect()
    const s = ((clientX - r.left - M.left) / iw) * X_MAX
    const i = Math.round(s / 0.05)
    return Math.min(DATA.length - 1, Math.max(0, i))
  }

  const onKeyDown = (e) => {
    const keys = { ArrowRight: STEP, ArrowLeft: -STEP, Home: -Infinity, End: Infinity }
    if (!(e.key in keys)) return
    e.preventDefault()
    setHover((i) => {
      const cur = i ?? 0
      const next = keys[e.key] === -Infinity ? 0 : keys[e.key] === Infinity ? DATA.length - 1 : cur + keys[e.key]
      return Math.min(DATA.length - 1, Math.max(0, next))
    })
  }

  const p = hover !== null ? DATA[hover] : null
  const tipLeft = p ? Math.min(Math.max(x(p[0]), 70), w - 70) : 0
  const apogee = t('ignis.flight.chart.apogee', { alt: num(APOGEE.alt), t: num(APOGEE.t) })
  // Ends beside the apogee, but never starts left of the chart (7.3 px per character)
  const apogeeEnd = Math.max(x(APOGEE.t) - 10, apogee.length * 7.3)
  const facts = t('ignis.flight.chart.facts', { returnObjects: true })

  return (
    <figure className="flight-chart">
      <figcaption className="flight-chart-head">
        <h3 className="flight-chart-title">{t('ignis.flight.chart.title')}</h3>
        <p className="flight-chart-sub">{t('ignis.flight.chart.sub')}</p>
      </figcaption>

      <div
        ref={box}
        className="flight-chart-plot"
        tabIndex={0}
        role="group"
        aria-label={t('ignis.flight.chart.aria')}
        aria-describedby={captionId}
        onPointerMove={(e) => setHover(pick(e.clientX))}
        onPointerLeave={() => setHover(null)}
        onFocus={() => setHover((i) => i ?? DATA.findIndex(([s]) => s === APOGEE.t))}
        onBlur={() => setHover(null)}
        onKeyDown={onKeyDown}
      >
        {w > 0 && (
          <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
            {/* Grid and y labels */}
            {Y_TICKS.map((v) => (
              <g key={v}>
                <line x1={M.left} x2={w - M.right} y1={y(v)} y2={y(v)} className="fc-grid" />
                <text x={M.left - 8} y={y(v)} dy="0.32em" textAnchor="end" className="fc-tick">{v}</text>
              </g>
            ))}
            <text x={0} y={M.top - 14} textAnchor="start" className="fc-tick">
              {t('ignis.flight.chart.yLabel')}
            </text>

            {/* x labels */}
            {X_TICKS.map((v) => (
              <text key={v} x={x(v)} y={y(0) + 18} textAnchor="middle" className="fc-tick">{v}</text>
            ))}
            <text x={w - M.right} y={h - 4} textAnchor="end" className="fc-tick">{t('ignis.flight.chart.xLabel')}</text>

            {/* Deployment reference line, labelled at its foot where the plot is empty */}
            <line x1={x(DEPLOY.t)} x2={x(DEPLOY.t)} y1={M.top} y2={y(0)} className="fc-ref" />
            <text x={x(DEPLOY.t) - 8} y={y(0) - 10} textAnchor="end" className="fc-note">
              {t('ignis.flight.chart.deploy', { t: num(DEPLOY.t) })}
            </text>

            {/* Altitude trace */}
            <path d={path} className="fc-line" />

            {/* Apogee */}
            <circle cx={x(APOGEE.t)} cy={y(APOGEE.alt)} r={4} className="fc-dot" />
            <text x={apogeeEnd} y={y(APOGEE.alt) - 12} textAnchor="end" className="fc-note">{apogee}</text>

            {/* Crosshair */}
            {p && (
              <g>
                <line x1={x(p[0])} x2={x(p[0])} y1={M.top} y2={y(0)} className="fc-cross" />
                <circle cx={x(p[0])} cy={y(p[1])} r={4} className="fc-dot" />
              </g>
            )}
          </svg>
        )}

        {p && (
          <div className="flight-chart-tip" style={{ left: tipLeft }}>
            <span>{num(p[0], 2)} s</span>
            <span>{num(p[1])} m</span>
            <span>{num(p[2])} m/s</span>
          </div>
        )}
      </div>

      <p id={captionId} className="flight-chart-caption">{t('ignis.flight.chart.caption')}</p>

      <dl className="flight-chart-facts">
        {facts.map((f) => (
          <div key={f.k}>
            <dt>{f.k}</dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>

      <details className="flight-chart-table">
        <summary>{t('ignis.flight.chart.table')}</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">{t('ignis.flight.chart.colTime')}</th>
              <th scope="col">{t('ignis.flight.chart.colAlt')}</th>
              <th scope="col">{t('ignis.flight.chart.colVel')}</th>
            </tr>
          </thead>
          <tbody>
            {DATA.filter((_, i) => i % 5 === 0 || i === DATA.length - 1).map(([s, m, v]) => (
              <tr key={s}>
                <td>{num(s, 2)}</td>
                <td>{num(m)}</td>
                <td>{num(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
