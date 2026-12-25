import { focusTarget } from './focusTarget'

/**
 * Click handler for a link to a section of the same page: one smooth scroll.
 * Left to the link, the browser and ScrollManager both scroll to the hash and the
 * page lands off target. replaceState keeps the address shareable without setting
 * off ScrollManager.
 */
export function jumpTo(e, id) {
  const section = document.getElementById(id)
  if (!section || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' })
  focusTarget(section)
  window.history.replaceState(window.history.state, '', `#${id}`)
}
