/* ── Photo gallery + lightbox ─────────────────────────────────────────
 * items: [{ src, caption, video?, poster?, focus?, label? }]
 *   - images: `src` is the photo
 *   - videos: `video` is the mp4, `poster` the still shown in the grid
 *   - focus: CSS object-position for the cropped thumbnail (e.g. 'center 80%')
 *   - label: short tag shown under the thumbnail in the carousel (e.g. "3D top")
 * variant: 'grid' (default) — captioned thumbnails, click opens the lightbox
 *          'carousel' — one slide with arrows/swipe, plus a thumbnail column
 *                       on the right (below on phones) to jump to any photo
 * columns: grid columns on desktop (collapses to 2, then 1 on mobile)
 * aspect:  thumbnail aspect ratio in grid mode (photos are cropped to fill it)
 * stageAspect / mobileAspect: slide aspect ratio in carousel mode on desktop / phones
 * ─────────────────────────────────────────────────────────────────── */

import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { X, ChevronLeft, ChevronRight, Play, Maximize2 } from 'lucide-react'
import VideoPlayer from './VideoPlayer'
import RetryImg from './RetryImg'
import { thumb } from './thumb'

export default function Gallery({ items, columns = 3, aspect = '4 / 3', variant = 'grid', stageAspect = '16 / 10', mobileAspect = '1 / 1' }) {
  const [open, setOpen] = useState(null)
  const triggers = useRef([])
  const lastShown = useRef(null)
  const opener = useRef(null)
  const { t } = useTranslation()
  const isOpen = open !== null

  const openAt = (i) => {
    opener.current = document.activeElement
    setOpen(i)
  }
  const close = useCallback(() => setOpen(null), [])

  useEffect(() => {
    if (open !== null) lastShown.current = open
  }, [open])

  // The viewer is portalled outside #root, so making #root inert leaves it as
  // the only thing that can be focused or clicked. On close, focus goes back
  // to the thumbnail of the photo last shown (it must stop being inert first).
  useEffect(() => {
    if (!isOpen) return
    const root = document.getElementById('root')
    const thumbs = triggers.current
    root.inert = true
    return () => {
      root.inert = false
      const thumbEl = thumbs[lastShown.current]
      const target = thumbEl?.isConnected ? thumbEl : opener.current
      target?.focus()
    }
  }, [isOpen])

  return (
    <>
      {variant === 'carousel' ? (
        <Carousel items={items} stageAspect={stageAspect} mobileAspect={mobileAspect} onOpen={openAt} registerTrigger={(i, el) => { triggers.current[i] = el }} />
      ) : (
        <div className={`cgrid gallery gallery-cols-${columns}`}>
          {items.map((item, i) => (
            <figure key={item.video || item.src} style={{ margin: 0 }}>
              <button
                ref={(el) => (triggers.current[i] = el)}
                type="button"
                className="gallery-thumb"
                onClick={() => openAt(i)}
                aria-label={`${t('gallery.open')}: ${item.caption}`}
                style={{ aspectRatio: aspect }}
              >
                <RetryImg
                  src={thumb(item.video ? item.poster : item.src)}
                  alt=""
                  loading="lazy"
                  style={item.focus ? { objectPosition: item.focus } : undefined}
                  decoding="async"
                />
                {item.video && (
                  <span className="gallery-video-badge">
                    <Play size={11} strokeWidth={2.5} aria-hidden="true" />
                    {t('gallery.video')}
                  </span>
                )}
              </button>
              <figcaption className="gallery-caption">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* No document while the pages are rendered to HTML at build time */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {open !== null && (
            <Lightbox items={items} index={open} setIndex={setOpen} onClose={close} />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}

/* ── Carousel: large slide + thumbnail grid ────────────────────────── */
function Carousel({ items, stageAspect, mobileAspect, onOpen, registerTrigger }) {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const touchX = useRef(null)
  const item = items[index]
  const many = items.length > 1
  const go = (d) => setIndex((i) => (i + d + items.length) % items.length)

  // Warm the browser cache with the neighbouring slides so arrows feel instant
  useEffect(() => {
    if (items.length < 2) return
    for (const d of [1, -1]) {
      const it = items[(index + d + items.length) % items.length]
      const src = it.video ? it.poster : it.src
      if (src) new Image().src = src
    }
  }, [index, items])

  const onKeyDown = (e) => {
    if (e.target.tagName === 'VIDEO') return
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
    touchX.current = null
  }

  return (
    <div className={`carousel${many ? '' : ' is-single'}${items.length > 12 ? ' is-long' : ''}`} onKeyDown={onKeyDown}>
      <figure style={{ margin: 0 }}>
        <div className="carousel-stage" style={{ aspectRatio: stageAspect, '--mobile-aspect': mobileAspect }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={item.video || item.src}
              className="carousel-slide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {item.video ? (
                <VideoPlayer src={item.video} poster={item.poster} label={item.caption} />
              ) : (
                <button
                  ref={(el) => registerTrigger(index, el)}
                  type="button"
                  className="carousel-open"
                  onClick={() => onOpen(index)}
                  aria-label={`${t('gallery.open')}: ${item.caption}`}
                >
                  <RetryImg src={item.src} alt={item.caption} decoding="async" />
                  <span className="carousel-expand" aria-hidden="true"><Maximize2 size={14} /></span>
                </button>
              )}
            </motion.div>
          </AnimatePresence>

          {many && (
            <>
              <button type="button" className="lightbox-btn carousel-prev" onClick={() => go(-1)} aria-label={t('gallery.prev')}>
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" className="lightbox-btn carousel-next" onClick={() => go(1)} aria-label={t('gallery.next')}>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
        <figcaption className="carousel-caption">
          {many && (
            <span className="lightbox-count">
              {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
          )}
          <span aria-live="polite">{item.caption}</span>
        </figcaption>
      </figure>

      {many && (
        <div className="carousel-side">
        <div className="carousel-thumbs" role="group" aria-label={t('gallery.all')}>
          {items.map((it, i) => (
            <button
              key={it.video || it.src}
              type="button"
              aria-pressed={i === index}
              aria-label={it.label || it.caption}
              className={`carousel-thumb${i === index ? ' is-active' : ''}`}
              onClick={() => setIndex(i)}
            >
              <span className="carousel-thumb-img">
                <RetryImg
                  src={thumb(it.video ? it.poster : it.src)}
                  alt=""
                  loading="eager"
                  decoding="async"
                  style={it.focus ? { objectPosition: it.focus } : undefined}
                />
                {it.video && <Play size={12} strokeWidth={2.5} className="carousel-thumb-play" aria-hidden="true" />}
              </span>
              {it.label && <span className="carousel-thumb-label">{it.label}</span>}
            </button>
          ))}
        </div>
        </div>
      )}
    </div>
  )
}

export function Lightbox({ items, index, setIndex, onClose }) {
  const { t } = useTranslation()
  const closeBtn = useRef(null)
  const dialog = useRef(null)
  const item = items[index]
  const many = items.length > 1

  // Tab past either end of the viewer wraps to the other end. Focus guards
  // (not a keydown handler) so the video's own controls stay reachable.
  const wrapFocus = (toLast) => {
    const els = [...dialog.current.querySelectorAll('button, video[controls]')]
      .filter((el) => el.getClientRects().length)
    els[toLast ? els.length - 1 : 0]?.focus()
  }

  const go = useCallback(
    // null means already closed (arrow pressed during the fade-out)
    (d) => setIndex((i) => (i === null ? null : (i + d + items.length) % items.length)),
    [items.length, setIndex],
  )

  useEffect(() => {
    closeBtn.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.target.tagName === 'VIDEO') return // arrows seek the video
      if (e.key === 'ArrowRight' && many) go(1)
      if (e.key === 'ArrowLeft' && many) go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [go, many, onClose])

  return (
    <motion.div
      ref={dialog}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <span tabIndex={0} className="sr-only" onFocus={() => wrapFocus(true)} />
      <div className="lightbox-bar">
        <span className="lightbox-count">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button ref={closeBtn} type="button" className="lightbox-btn" onClick={onClose} aria-label={t('gallery.close')}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <figure className="lightbox-figure" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
        {item.video ? (
          <VideoPlayer key={item.video} src={item.video} poster={item.poster} label={item.caption} autoPlay className="lightbox-media" />
        ) : (
          <RetryImg key={item.src} src={item.src} alt={item.caption} className="lightbox-media" />
        )}
        <figcaption className="lightbox-caption">{item.caption}</figcaption>
      </figure>

      {many && (
        <>
          <button type="button" className="lightbox-btn lightbox-prev" onClick={() => go(-1)} aria-label={t('gallery.prev')}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" className="lightbox-btn lightbox-next" onClick={() => go(1)} aria-label={t('gallery.next')}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </>
      )}
      <span tabIndex={0} className="sr-only" onFocus={() => wrapFocus(false)} />
    </motion.div>
  )
}
