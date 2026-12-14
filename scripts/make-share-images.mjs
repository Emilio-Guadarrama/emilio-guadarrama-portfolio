// Renders the per-page share images (1200x627) into public/og/.
// Run by hand when a card changes: `node scripts/make-share-images.mjs`
// The output is committed, so the Vercel build does not need a browser.
// Layout and colours follow public/og-image.png (the homepage card).
import puppeteer from 'puppeteer'
import { readFileSync, mkdirSync } from 'node:fs'
import { dirname, join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public/og')
mkdirSync(outDir, { recursive: true })

// tag: mono line under the subtitle. amber: only Ignitia / competition pages.
// photo: path under public/, or null for a text-only card. fit: how the photo
// sits in its panel.
const CARDS = [
  { file: 'ignis', title: 'IGNIS', sub: 'Open-source rocket flight computer', tag: 'ESP32-S3 · LoRa · GNSS · IMU', amber: true, photo: 'photos/ignis/v2-transparent.png', fit: 'contain' },
  { file: 'magnis', title: 'MAGNIS v1', sub: 'LoRa ground station for IGNIS', tag: 'Omni + Yagi · 915 MHz · ESP32', amber: false, photo: 'photos/magnis/3d-top.jpg', fit: 'cover' },
  { file: 'satellite', title: 'LASC 2026 CanSat', sub: 'Ignitia Rocket Lab', tag: 'Mission Leader', amber: true, photo: 'photos/lasc/patch-cansat.png', fit: 'contain' },
  { file: 'ignitia', title: 'Ignitia Rocket Lab', sub: 'Student rocketry team, Tec de Monterrey', tag: 'Vice President & Electronics & Avionics Lead', amber: true, photo: 'photos/ignitia/launch-day-team.jpg', fit: 'cover' },
  { file: 'frc', title: 'FIRST Robotics', sub: 'Team Daedalus 7102', tag: 'Hermosillo Regional winners · 2024', amber: false, photo: 'photos/frc/2024-hermosillo-winners.jpg', fit: 'cover' },
  { file: 'radar', title: 'SPECULA-1 Radar', sub: '5.8 GHz FMCW radar, in design', tag: 'ADF4159 · ESP32-S3 · Python', amber: false, photo: 'photos/radar/display-radar.jpg', fit: 'cover' },
  { file: 'wgs', title: 'Water Growth Solutions', sub: 'Automated vertical irrigation', tag: 'Arduino · sensors · pumps · solar power', amber: false, photo: null },
  { file: 'techo', title: 'TECHO México', sub: 'Emergency housing with families in Jalisco', tag: 'Volunteer, then crew leader', amber: false, photo: 'photos/techo/hero.jpg', fit: 'cover' },
  { file: 'fifa-wc', title: 'FIFA World Cup 2026', sub: 'Cast volunteer, pre-match ceremonies', tag: 'Guadalajara Stadium', amber: false, photo: 'photos/fifa/pre-match-ceremony.jpg', fit: 'cover' },
]

const mime = { '.jpg': 'image/jpeg', '.png': 'image/png' }
const dataUri = (rel) => `data:${mime[extname(rel)]};base64,${readFileSync(join(root, 'public', rel)).toString('base64')}`
const logo = dataUri('logo.png')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const html = (c) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 627px; background: #070707; color: #f0f0f0; font-family: 'Inter', sans-serif; position: relative; overflow: hidden; }
  .logo { position: absolute; left: 88px; top: 44px; width: 44px; height: 44px; }
  .host { position: absolute; right: 88px; top: 56px; font: 500 15px 'JetBrains Mono', monospace; color: #8a8a8a; }
  .text { position: absolute; left: 88px; top: ${c.photo ? 150 : 200}px; width: ${c.photo ? 600 : 1020}px; }
  h1 { font-weight: 700; font-size: ${c.title.length > 18 ? 66 : 80}px; line-height: 1.04; letter-spacing: -0.02em; }
  .sub { margin-top: 28px; font-size: 30px; line-height: 1.25; color: #d8d8d8; font-weight: 500; }
  .tag { margin-top: 34px; padding-left: 16px; border-left: 2px solid ${c.amber ? '#b89060' : '#242424'};
         font: 400 18px/1.5 'JetBrains Mono', monospace; color: ${c.amber ? '#b89060' : '#8a8a8a'}; }
  .photo { position: absolute; right: 88px; top: 152px; width: 340px; height: 370px; border: 1px solid #242424; border-radius: 6px; overflow: hidden; background: #111111; }
  .photo img { width: 100%; height: 100%; object-fit: ${c.fit}; display: block; }
  .photo.pad img { padding: 24px; }
</style></head><body>
<img class="logo" src="${logo}" alt="">
<div class="host">emilioguadarrama.com</div>
<div class="text"><h1>${esc(c.title)}</h1><div class="sub">${esc(c.sub)}</div><div class="tag">${esc(c.tag)}</div></div>
${c.photo ? `<div class="photo ${c.fit === 'contain' ? 'pad' : ''}"><img src="${dataUri(c.photo)}" alt=""></div>` : ''}
</body></html>`

const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 627 })
  for (const c of CARDS) {
    await page.setContent(html(c), { waitUntil: 'load', timeout: 60000 })
    await page.evaluate(async () => { await document.fonts.load("700 40px Inter"); await document.fonts.load("500 18px 'JetBrains Mono'"); await document.fonts.ready })
    await page.screenshot({ path: join(outDir, `${c.file}.jpg`), type: 'jpeg', quality: 88 })
    console.log(`wrote public/og/${c.file}.jpg`)
  }
} finally {
  await browser.close()
}
