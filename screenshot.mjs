import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const url = process.argv[2] || 'http://localhost:5173';
const label = process.argv[3] || '';

const dir = './screenshots';
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

const existing = fs.readdirSync(dir).filter(f => f.endsWith('.png'));
const nums = existing.map(f => parseInt(f.match(/screenshot-(\d+)/)?.[1] || '0')).filter(Boolean);
const next = nums.length ? Math.max(...nums) + 1 : 1;

const filename = label
  ? `screenshot-${next}-${label}.png`
  : `screenshot-${next}.png`;

const filepath = path.join(dir, filename);

// The installed Chrome; Puppeteer's own download is not needed
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

const page = await browser.newPage();
const viewport = { width: 1440, height: 900 };
await page.setViewport({ ...viewport, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

// Sections fade in and photos load when they come into view, so scroll through
// the page first and then go back to the top
const height = await page.evaluate(async () => {
  for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
    window.scrollTo({ top: y, behavior: 'instant' });
    await new Promise(r => setTimeout(r, 120));
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  return document.documentElement.scrollHeight;
});
// Chrome can't draw images taller than 16384 px, so long pages are saved at 1x
if (height * 2 > 16384) await page.setViewport({ ...viewport, deviceScaleFactor: 1 });
await page.waitForNetworkIdle({ timeout: 10000 }).catch(() => {});
await new Promise(r => setTimeout(r, 1000));
await page.screenshot({ path: filepath, fullPage: true });
await browser.close();

console.log(`Saved: ${filepath}`);
