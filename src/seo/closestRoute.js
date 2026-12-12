// "Did you mean …?" for the 404 page: the real route closest to a mistyped one,
// or null when nothing is close enough to be worth suggesting.
import { ROUTES } from './routes.js'

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    row = next
  }
  return row[b.length]
}

const lastPart = (path) => path.split('/').filter(Boolean).pop() ?? ''

export function closestRoute(pathname) {
  const wanted = pathname.toLowerCase().replace(/\/+$/, '')
  const tail = lastPart(wanted)
  let best = null
  let bestScore = Infinity
  for (const route of ROUTES) {
    if (route.path === '/') continue
    const name = lastPart(route.path)
    let score = distance(wanted, route.path)
    if (tail === name) score = 0 // right page name, wrong folder: /ignis
    else if (tail.length >= 4 && distance(tail, name) <= 2) score = Math.min(score, 1)
    if (score < bestScore) { best = route; bestScore = score }
  }
  return bestScore <= 3 ? best : null
}
