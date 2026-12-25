// Picks the small copies of a site photo, made by scripts/make-photos.mjs:
// "<name>-mini.webp", "<name>-thumb.webp" and "<name>-800.webp" next to every photo in /photos.
// Anything else (logos, brand assets, outside addresses) is returned unchanged.
import SIZES from '../data/photoSizes.json'

const isPhoto = (src) => !!src && src.startsWith('/photos/') && /\.(jpg|png)$/.test(src)
const copy = (src, suffix) => src.replace(/\.(jpg|png)$/, `${suffix}.webp`)

/** Address of the small copy, for spots that are never shown large */
export const thumb = (src) => (isPhoto(src) ? copy(src, '-thumb') : src)

/** Attributes for a carousel thumbnail, about 70 to 110 px wide */
export function mini(src) {
  if (!isPhoto(src)) return { src }
  const small = copy(src, '-mini')
  return { src: small, srcSet: `${small} 2x, ${thumb(src)} 3x` }
}

/**
 * Attributes for a photo whose size on screen varies: the browser picks the
 * smallest file that is sharp enough. `sizes` says how wide it is drawn.
 */
export function photo(src, sizes) {
  const size = SIZES[src]
  if (!size) return { src }
  const [width, height] = size
  const set = [
    `${copy(src, '-thumb')} ${height > width ? 360 : 480}w`,
    `${copy(src, '-800')} ${Math.min(width, 800)}w`,
  ]
  // Up to 800 px, the larger copy is already full size
  if (width > 800) set.push(`${src} ${width}w`)
  return { sizes, srcSet: set.join(', '), src }
}

/** The still shown before a video plays (a poster cannot have a srcset) */
export const still = (src) => (SIZES[src] ? copy(src, '-800') : src)
