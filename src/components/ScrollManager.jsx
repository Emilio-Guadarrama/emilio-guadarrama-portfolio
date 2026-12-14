import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { focusTarget } from '../utils/focusTarget'

/* ── Scroll on navigation ─────────────────────────────────────────────
 * New page → start at the top. URL with a hash (/#projects) → scroll to
 * that section once it has rendered. After a route change or a section jump,
 * keyboard focus moves to the new content so it does not stay behind in the
 * navigation.
 * ─────────────────────────────────────────────────────────────────── */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const firstRender = useRef(true)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  useLayoutEffect(() => {
    const initial = firstRender.current
    firstRender.current = false
    if (!hash) {
      // Home is readable before the script runs: do not undo an early scroll
      if (initial && pathname === '/') return
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      // Not on the first page load: the browser already starts at the top
      if (!initial) focusTarget(document.getElementById('main-content'))
      return
    }
    // The target section may mount a frame later; retry briefly
    let tries = 0
    const id = decodeURIComponent(hash.slice(1))
    const timer = setInterval(() => {
      const el = document.getElementById(id)
      if (el || ++tries > 100) {
        clearInterval(timer)
        // Jump (not smooth): arriving from another page, a smooth scroll gets
        // interrupted while the new page's images load
        el?.scrollIntoView({ behavior: 'instant' })
        focusTarget(el)
      }
    }, 50)
    return () => clearInterval(timer)
  }, [pathname, hash])

  return null
}
