# CLAUDE.md: Emilio Guadarrama Portfolio

## Sources of truth
- **Design:** `DESIGN.md` (layout, type, signature elements) and `brand_assets/colors.md` (exact color values). If they disagree with `emilio_portfolio_spec.md` or this file, they win.
- **Content:** `emilio_portfolio_spec.md` and `brand_assets/Emilio_Guadarrama_Electronics_Semiconductor_CV_EN.pdf` (degree, experience, projects, skills, awards). Read the spec section for the page you are changing, not the whole file.
- **Routes:** `src/App.jsx` and `src/seo/routes.js`.
- **Stack and scripts:** `package.json`. Shared UI primitives live in `src/components/ui.jsx` (there is no component library).

## Before visual work
- For new UI or a visual change, use the `frontend-design` skill. The signature elements in `DESIGN.md` override any design skill's defaults; propose changes to them first, on a preview branch.

## Git workflow
- Work on a branch, open a PR, share the preview, merge only when Emilio says so.

## Dev server and checking
- Run it with the `dev` config in `.claude/launch.json` (port 5173). Don't start a second instance, and never screenshot a `file:///` URL.
- For a visual change, check it at desktop width and at 375px, and fix what you see before reporting. Text-only changes don't need screenshots.
- `npm run build` and then `npm run check` tests every page of the built site in both languages, plus links, redirects, 404s and the contact form (with a fake endpoint). GitHub runs it on every PR. Add part of a check's name to run only that one: `npm run check -- contact`.
- `node screenshot.mjs <url> [label]` saves a full-page 1440px capture to `./screenshots/` if a file is needed.

## Brand assets
- `brand_assets/photos/hero/photo.png`: Emilio's headshot (hero section)
- `brand_assets/photos/fc2026/`: IGNIS flight computer: `V1/` renders, `V2 and 2V2/` board photos, renders, layers and notes, `V4/`, `V5/` BOM
- `brand_assets/photos/LASC 2026/`, `ENMICE 2025/`, `Ignitia General/`: rocketry photos
- `brand_assets/photos/FRC/`: one folder per season (1 = 2023, 2 championship = 2024, 3 = 2025)
- `brand_assets/photos/volunteering/`: TECHO (one folder per build) and FIFA World Cup 2026
- Served copies: `public/brand_assets/` (CV PDFs, hero, v1 renders) and `public/photos/` (resized gallery photos). After adding or replacing a photo there, run `node scripts/make-photos.mjs`: it makes the small WebP copies the pages use
- If an asset is missing, ask for it. Never ship a placeholder image.

## Rules that are easy to break
- Colors only from `brand_assets/colors.md`; no Tailwind default colors (no blue, indigo or purple). One exception: the red, yellow and green dots on the terminal windows.
- Amber only where `brand_assets/colors.md` lists it.
- Flat #070707 background. No gradients, glow, blur, grid, texture or noise.
- No `transition-all`; list the properties being animated.
- Every clickable element has hover, focus-visible and active states.
- Mobile-first.
- Pages are rendered to HTML at build time: don't read `window`, `document` or storage while rendering (use `src/hooks/useBrowserValue.js` and `src/utils/storage.js`).
- Don't add content that isn't in the spec or the CV.

## Bilingual (EN/ES)
- Every visible string has EN and ES in `src/i18n/`. The address decides the language: Spanish pages are under `/es`. The language button stores the choice in localStorage.
- Internal links use `src/components/Link.jsx`, not the router's `Link`, so they stay in the current language. New pages also go in `public/sitemap.xml`, once per language; when a page's content changes, update its `lastmod` there.
- Stay in English in both languages: technical terms (ESP32-S3, LoRa, MOSFET, UART), competition names (LASC, ENMICE, FIRST) and tagged labels (IGNIS, LASC 2026).
