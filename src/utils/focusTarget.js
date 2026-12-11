/**
 * Moves keyboard focus to `el` without scrolling, making it focusable first
 * when it is a plain container (section, main). Used after in-page and route
 * navigation so keyboard and screen-reader users land where the page scrolled.
 */
export function focusTarget(el) {
  if (!el) return
  if (!el.hasAttribute('tabindex') && !el.matches('a[href], button, input, select, textarea, summary')) {
    el.setAttribute('tabindex', '-1')
  }
  el.focus({ preventScroll: true })
}
