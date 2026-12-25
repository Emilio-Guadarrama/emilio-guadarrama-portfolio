import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { focusTarget } from '../utils/focusTarget'
import { splitPath } from '../seo/routes'

/* ── Scroll on navigation ─────────────────────────────────────────────
 * New page → start at the top. Back and Forward → where the visitor left that
 * page. URL with a hash (/#projects) → scroll to
 * that section once it has rendered. Same page in the other language → stay put. After a route change or a section jump,
 * keyboard focus moves to the new content so it does not stay behind in the
 * navigation.
 * ─────────────────────────────────────────────────────────────────── */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const back = useNavigationType() === 'POP'
  const firstRender = useRef(true)
  const shown = useRef(null) // the history entry on screen, and its page
  const positions = useRef(new Map()) // history entry → how far down it was

  useEffect(() => {
    const save = () => { if (shown.current) positions.current.set(shown.current.entry, window.scrollY) }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [])

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  useLayoutEffect(() => {
    const initial = firstRender.current
    firstRender.current = false
    const entry = `${key} ${pathname}`
    // Links inside a page also count as "back"; only another page is a real one
    const otherPage = shown.current?.pathname !== pathname
    const onlyLanguage = otherPage && !back &&
      splitPath(shown.current?.pathname ?? '').path === splitPath(pathname).path
    shown.current = { entry, pathname }
    if (onlyLanguage) {
      positions.current.set(entry, window.scrollY)
      return
    }
    const saved = positions.current.get(entry)
    if (!initial && back && otherPage && saved !== undefined) {
      const restore = () => window.scrollTo({ top: saved, left: 0, behavior: 'instant' })
      const tallEnough = () => document.documentElement.scrollHeight >= saved + window.innerHeight
      focusTarget(document.getElementById('main-content'))
      restore()
      if (tallEnough()) return
      // The page's own file may still be loading; try until it is there
      let tries = 0
      const timer = setInterval(() => {
        if (!tallEnough() && ++tries <= 60) return
        clearInterval(timer)
        restore()
      }, 50)
      return () => clearInterval(timer)
    }
    if (!hash) {
      // Pages are readable before the script runs: do not undo an early scroll
      if (initial) return
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      focusTarget(document.getElementById('main-content'))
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
  }, [pathname, hash, key, back])

  return null
}
