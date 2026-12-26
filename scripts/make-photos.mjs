// Makes the small WebP copies of the photos in public/photos:
//   <name>-mini.webp   240 px wide, for carousel thumbnails
//   <name>-thumb.webp  480 px wide (360 if upright), for grids and cards
//   <name>-800.webp    800 px wide (or full size if smaller), for large slots on
//                      phones and normal screens
// and writes src/data/photoSizes.json, the real [width, height] of every photo
// that has the larger copy. src/components/photo.js turns these into src and srcset.
//
// Run it after adding or replacing a photo: `node scripts/make-photos.mjs`
// It skips copies that are newer than their photo; add --all to redo them.
// The output is committed, so the Vercel build does not have to do this work.
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const photos = join(root, 'public/photos')
const all = process.argv.includes('--all')
// Only used to draw the share images, never on a page
const UNUSED = ['ignis/v2-transparent.png']

const walk = (dir) => readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))

const sources = walk(photos)
  .filter((f) => /\.(jpg|png)$/.test(f))
  .map((file) => ({ file, name: relative(photos, file).split(sep).join('/') }))
  .filter(({ name }) => !UNUSED.includes(name))
  .sort((a, b) => (a.name < b.name ? -1 : 1))

let made = 0
async function copy(file, suffix, width, quality) {
  const out = file.replace(/\.(jpg|png)$/, `${suffix}.webp`)
  if (!all && existsSync(out) && statSync(out).mtimeMs >= statSync(file).mtimeMs) return
  await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(out)
  made++
}

const sizes = {}
await Promise.all(sources.map(async ({ file, name }) => {
  const { autoOrient } = await sharp(file).metadata()
  const { width, height } = autoOrient
  const small = height > width ? 360 : 480
  await copy(file, '-mini', 240, 70)
  await copy(file, '-thumb', small, 74)
  if (width <= small) return
  await copy(file, '-800', 800, 76)
  sizes[`/photos/${name}`] = [width, height]
}))

const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => (a < b ? -1 : 1)))
const lines = Object.entries(sorted).map(([name, size]) => `  ${JSON.stringify(name)}: ${JSON.stringify(size)}`)
writeFileSync(join(root, 'src/data/photoSizes.json'), `{\n${lines.join(',\n')}\n}\n`)
console.log(`${sources.length} photos, ${made} copies written, ${Object.keys(sorted).length} with a larger copy`)
