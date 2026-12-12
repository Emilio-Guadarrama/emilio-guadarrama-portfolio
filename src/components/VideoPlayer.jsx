/* ── Video with a YouTube-style centre play button ───────────────────
 * Paused: the poster shows with a large play button, and clicking
 * anywhere on the frame starts playback. Playing: the native controls
 * take over (seek, volume, fullscreen) and clicking the picture pauses.
 * If the file cannot be loaded, or playback stalls for 10 s without
 * recovering, a message with a "Try again" button replaces the frame
 * instead of leaving a black box.
 * ─────────────────────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Play } from 'lucide-react'

const STALL_MS = 10000

export default function VideoPlayer({ src, poster, autoPlay = false, className = '', label }) {
  const ref = useRef(null)
  const stallTimer = useRef(null)
  const [playing, setPlaying] = useState(autoPlay)
  const [started, setStarted] = useState(autoPlay)
  const [failed, setFailed] = useState(false)
  const { t } = useTranslation()

  const clearStall = () => { clearTimeout(stallTimer.current); stallTimer.current = null }
  useEffect(() => clearStall, [])

  // Playing can be refused for reasons that are not failures: the browser
  // blocking autoplay, or the element leaving the page while it was starting.
  const start = () => {
    ref.current?.play()?.catch((err) => {
      if (err?.name === 'NotAllowedError' || err?.name === 'AbortError') return
      setFailed(true)
    })
  }

  const play = () => {
    setStarted(true)
    start()
  }

  const retry = () => {
    clearStall()
    setFailed(false)
    setStarted(true)
    ref.current?.load()
    start()
  }

  // Waiting for data with no progress: give it a while, then say so
  const watchStall = () => {
    if (stallTimer.current) return
    stallTimer.current = setTimeout(() => {
      stallTimer.current = null
      setFailed(true)
    }, STALL_MS)
  }

  return (
    <div className={`video-player${playing ? ' is-playing' : ''} ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        playsInline
        preload={autoPlay ? 'auto' : 'none'}
        controls={started && !failed}
        onPlay={() => setPlaying(true)}
        onPause={() => { clearStall(); setPlaying(false) }}
        onEnded={() => { clearStall(); setPlaying(false) }}
        onWaiting={watchStall}
        onStalled={watchStall}
        onPlaying={clearStall}
        onCanPlay={clearStall}
        onError={() => { clearStall(); setPlaying(false); setFailed(true) }}
        // Native controls only toggle on click in some browsers; do it everywhere
        onClick={(e) => {
          if (!started) return
          const v = e.currentTarget
          // Leave clicks on the native control bar (bottom strip) alone
          if (e.clientY > v.getBoundingClientRect().bottom - 56) return
          e.preventDefault()
          if (v.paused) start()
          else v.pause()
        }}
      />
      {failed ? (
        <div className="video-fail" role="alert">
          <p>{t('gallery.videoFailed')}</p>
          <button type="button" className="video-retry" onClick={retry}>{t('gallery.retry')}</button>
        </div>
      ) : (
        !playing && (
          <button
            type="button"
            className={`video-play${started ? ' leaves-controls' : ''}`}
            onClick={play}
            aria-label={label ? `${t('gallery.play')}: ${label}` : t('gallery.play')}
          >
            <span className="video-play-icon" aria-hidden="true">
              <Play size={30} strokeWidth={2} fill="currentColor" />
            </span>
          </button>
        )
      )}
    </div>
  )
}
