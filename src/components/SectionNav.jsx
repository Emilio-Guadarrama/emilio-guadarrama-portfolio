import { useEffect, useRef, useState } from 'react'
import { focusTarget } from '../utils/focusTarget'

/* ── Section bar ──────────────────────────────────────────────────────
 * One line of in-page links that stays under the navbar and marks the
 * section being read. On narrow screens it scrolls sideways.
 * ─────────────────────────────────────────────────────────────────── */

// A section counts as current once its top passes under navbar + bar
const OFFSET = 60 + 45 + 24

export default function SectionNav({ label, items }) {
  const [active, setActive] = useState(null)
  const list = useRef(null)
  const ids = items.map((i) => i.id).join(' ')

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const sections = ids.split(' ').map((id) => document.getElementById(id)).filter(Boolean)
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = atEnd
        ? sections[sections.length - 1]
        : sections.filter((s) => s.getBoundingClientRect().top <= OFFSET).pop()
      setActive(current?.id ?? null)
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  // Keep the current link visible when the bar is wider than the screen.
  // scrollIntoView would move the page too, so only the bar is scrolled.
  useEffect(() => {
    const bar = list.current
    const link = bar?.querySelector('[aria-current]')
    if (!bar) return
    bar.scrollLeft = link ? link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2 : 0
  }, [active])

  // One scroll, done here. Left to the link, the browser and ScrollManager both
  // scroll to the hash and the page lands off target. replaceState keeps the
  // address shareable without setting off ScrollManager.
  const jump = (e, id) => {
    const section = document.getElementById(id)
    if (!section || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    section.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' })
    focusTarget(section)
    window.history.replaceState(window.history.state, '', `#${id}`)
  }

  return (
    <nav className="section-nav" aria-label={label}>
      <ul ref={list}>
        {items.map(({ id, text }) => (
          <li key={id}>
            <a href={`#${id}`} onClick={(e) => jump(e, id)} aria-current={active === id ? 'location' : undefined}>{text}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
