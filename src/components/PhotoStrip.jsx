/* ── Moving photo strip ────────────────────────────────────────────────
 * A slow, endless row of photos across the page. Drag it (or swipe on a
 * phone) to scroll it by hand; click a photo to open it in the viewer.
 * With reduced motion it stays still and can still be dragged.
 * Keyboard focus pauses it and brings the focused photo to the centre.
 * A button above the row stops and restarts it; on phones it is an icon
 * in the row's bottom-right corner.
 * ─────────────────────────────────────────────────────────────────── */

import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Pause, Play } from 'lucide-react'
import { Lightbox } from './Gallery'
import { thumb } from './photo'
import RetryImg from './RetryImg'
import { useBrowserValue } from '../hooks/useBrowserValue'

// Captions come from captions.<key> in the translation files
const PHOTOS = [
  { src: '/photos/lasc/booth-team.jpg',                       caption: 'captions.lasc.boothTeam' },
  { src: '/photos/lasc/ignis1-handheld.jpg',                  caption: 'captions.lasc.handheld', focus: 'center 52%' },
  { src: '/photos/ignis/v2-bench.jpg',                     caption: 'captions.ignis.bench' },
  { src: '/photos/frc/2024-robot.jpg',                     caption: 'captions.frc.robot2024' },
  { src: '/photos/frc/2024-hermosillo-winners.jpg',        caption: 'captions.frc.winners' },
  { src: '/photos/ignitia/team-atrium.jpg',                   caption: 'captions.ignitia.teamAtrium', focus: 'center 70%' },
  { src: '/photos/ignis/v2-schematic.jpg',                    caption: 'captions.ignis.schematic' },
  { src: '/photos/ignitia/fil-talk-wati.jpg',              caption: 'captions.ignitia.filTalkWati', focus: 'center 51%' },
  { src: '/photos/techo/2026-handover.jpg',                caption: 'captions.techo.handover2026' },
  { src: '/photos/ignis/v5-sch-pyros.jpg',                    caption: 'captions.ignis.v5Pyros' },
  { src: '/photos/ignitia/enmice-team.jpg',                caption: 'captions.ignitia.enmiceTeam' },
  { src: '/photos/ignis/v2-reflow.jpg',                    caption: 'captions.ignis.reflow' },
  { src: '/photos/frc/2025-field-carry.jpg',               caption: 'captions.frc.carry2025' },
  { src: '/photos/vega/avionics-bay.jpg',                  caption: 'captions.vega.bay' },
  { src: '/photos/lasc/launch-team.jpg',                   caption: 'captions.lasc.launchTeam' },
  { src: '/photos/ignis/v5-sch-power.jpg',                    caption: 'captions.ignis.v5Power' },
  { src: '/photos/lasc/booth-hardware.jpg',                   caption: 'captions.lasc.boothHardware', focus: 'center 85%' },
  { src: '/photos/lasc/fin-signatures.jpg',                   caption: 'captions.lasc.finSignatures', focus: 'center 42%' },
  { src: '/photos/ignitia/fil-stand.jpg',                     caption: 'captions.ignitia.filStand', focus: 'center 60%' },
  { src: '/photos/ignitia/launch-day-tower.jpg',              caption: 'captions.ignitia.launchDayTower', focus: 'center 65%' },
  { src: '/photos/ignitia/launch-day-team.jpg',               caption: 'captions.ignitia.launchDayTeam' },
  { src: '/photos/lasc/recovery.jpg',                      caption: 'captions.lasc.recovery' },
  { src: '/photos/ignis/magnis-v1-schematic.jpg',             caption: 'captions.ignis.magnis' },
  { src: '/photos/lasc/rail-team.jpg',                        caption: 'captions.lasc.railTeam', focus: 'center 65%' },
  { src: '/photos/ignitia/launch-day-prep.jpg',               caption: 'captions.ignitia.launchDayPrep', focus: 'center 60%' },
  { src: '/photos/lasc/ignis1-handling.jpg',                  caption: 'captions.lasc.handling' },
  { src: '/photos/ignitia/fil-talk-1.jpg',                 caption: 'captions.ignitia.filTalk1' },
]

const SPEED = 32 // px per second

// Keep the offset inside one copy of the row, so the loop never shows a gap
function wrap(x, half) {
  if (!half) return x
  let n = x % half
  if (n > 0) n -= half
  return n
}

export default function PhotoStrip() {
  const { t } = useTranslation()
  const prefersReduced = useReducedMotion()
  const reduceMotion = useBrowserValue(() => prefersReduced, false)
  const items = PHOTOS.map((p) => ({ src: p.src, focus: p.focus, caption: t(p.caption) }))

  const [open, setOpen] = useState(null)
  const [stopped, setStopped] = useState(false)
  const rail = useRef(null)
  const track = useRef(null)
  const x = useRef(0)
  const half = useRef(0)
  const dragging = useRef(false)
  const moved = useRef(false)
  const paused = useRef(false)
  const startX = useRef(0)
  const startVal = useRef(0)
  const triggers = useRef([])
  const lastShown = useRef(null)

  const place = (v) => {
    x.current = v
    if (track.current) track.current.style.transform = `translateX(${v}px)`
  }

  // The row is drawn twice; half its width is one full loop. Photos load
  // lazily with fixed sizes, so the width is known before they arrive
  useEffect(() => {
    const measure = () => { if (track.current) half.current = track.current.scrollWidth / 2 }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    if (reduceMotion) return
    let raf, last = null
    const tick = (now) => {
      if (dragging.current || paused.current || stopped || open !== null) {
        last = null
      } else {
        if (last !== null) place(wrap(x.current - SPEED * (now - last) / 1000, half.current))
        last = now
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduceMotion, stopped, open])

  const onPointerDown = (e) => {
    if (e.button !== 0) return
    dragging.current = true
    moved.current = false
    startX.current = e.clientX
    startVal.current = x.current
  }
  const onPointerMove = (e) => {
    if (!dragging.current) return
    const dx = e.clientX - startX.current
    if (!moved.current && Math.abs(dx) > 4) {
      moved.current = true
      // Capture only once it is a real drag, so a plain click still opens a photo
      e.currentTarget.setPointerCapture(e.pointerId)
      rail.current.classList.add('is-dragging')
    }
    if (moved.current) place(wrap(startVal.current + dx, half.current))
  }
  const endDrag = () => {
    dragging.current = false
    rail.current?.classList.remove('is-dragging')
  }
  const onPointerLeave = () => { if (dragging.current && !moved.current) endDrag() }

  const onFocus = (e) => {
    paused.current = e.target.matches(':focus-visible')
    if (!paused.current) return
    const r = rail.current.getBoundingClientRect()
    const c = e.target.getBoundingClientRect()
    place(Math.min(0, x.current + (r.left + r.width / 2) - (c.left + c.width / 2)))
  }
  const onBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) paused.current = false
  }

  const openAt = (i) => {
    if (moved.current) return
    setOpen(i)
  }
  const close = () => setOpen(null)

  useEffect(() => {
    if (open !== null) lastShown.current = open
  }, [open])

  // Same as the galleries: the viewer is the only focusable thing while open,
  // and focus returns to the photo last shown
  useEffect(() => {
    if (open === null) return
    const root = document.getElementById('root')
    const els = triggers.current
    root.inert = true
    return () => {
      root.inert = false
      els[lastShown.current]?.focus()
    }
  }, [open])

  return (
    <section className="photo-strip" aria-label={t('gallery.all')}>
      <div className="photo-strip-frame">
        {/* The strip moves on its own, so there is a way to stop it. With
            reduced motion it never moves and the button is not needed. */}
        {!reduceMotion && (
          <div className="photo-strip-controls">
            <button type="button" className="photo-strip-toggle" onClick={() => setStopped((s) => !s)}>
              {stopped
                ? <Play className="photo-strip-toggle-icon" size={16} aria-hidden="true" />
                : <Pause className="photo-strip-toggle-icon" size={16} aria-hidden="true" />}
              <span className="photo-strip-toggle-text">{stopped ? t('gallery.stripPlay') : t('gallery.stripPause')}</span>
            </button>
          </div>
        )}
        <div
          ref={rail}
          className="photo-strip-rail"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={onPointerLeave}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          <div ref={track} className="photo-strip-track">
            {[...items, ...items].map((item, i) => {
              const copy = i >= items.length
              const idx = i % items.length
              return (
                <button
                  key={i}
                  ref={copy ? undefined : (el) => { triggers.current[idx] = el }}
                  type="button"
                  className="photo-strip-item"
                  aria-hidden={copy || undefined}
                  tabIndex={copy ? -1 : undefined}
                  aria-label={copy ? undefined : `${t('gallery.open')}: ${item.caption}`}
                  onClick={() => openAt(idx)}
                >
                  <RetryImg src={thumb(item.src)} style={{ objectPosition: item.focus }} alt="" loading="lazy" decoding="async" draggable="false" />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* No document while the home page is rendered to HTML at build time */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {open !== null && <Lightbox items={items} index={open} setIndex={setOpen} onClose={close} />}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  )
}
