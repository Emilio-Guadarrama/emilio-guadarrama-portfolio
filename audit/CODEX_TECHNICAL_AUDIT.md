# Codex technical audit — Phase 1

**Date:** 2026-11-28 (America/Mexico_City)  
**Scope:** Local `main` checkout at `d2de4adf2d55d3ba71cefc04853cba7293688bad`, public site at `https://emilio-guadarrama-portfolio.vercel.app/`. This is an independent technical review. No product files, deployment, or Git history were changed.

## 1. Executive summary

The portfolio has a coherent, distinctive engineering identity and a working React/Vite production build. The live home page displayed the same hero, typography, colors, project links, CV choices, and EN/ES title/content behavior observed in source. `npm run lint` and `npm run build` passed. The main JS and CSS asset hashes in the local build matched those loaded by production. No P0 issue was established. The largest confirmed defects are accessibility and internationalization gaps; production form delivery, deep-route media, and deployment commit provenance remain unverified.

**Priority count:** P1: 4; P2: 6; P3: 3. “Verified” below means directly supported by code, local checks, or the limited live-browser observations described here. It does not imply a full Chrome functional or visual audit.

## 2. Architecture and audit method

- **Stack:** React 19, Vite 8, React Router 7, Framer Motion 12, i18next/react-i18next, Lucide icons, Tailwind 3/PostCSS, ESLint 9. `puppeteer` is a runtime dependency used by the repository's `screenshot.mjs`, not by the site itself. No shadcn/ui package or generated components were found despite the older spec's stack description.
- **Entry and routes:** `index.html` → `src/main.jsx` → `src/App.jsx`. `App` mounts fixed `Navbar`, `Cursor`, route-specific `BootScreen`, `ScrollManager`, lazy subpages, and `Footer`. Home is eager. Routes cover home, IGNIS, Satellite, Ignitia, FRC, WGS, TECHO, FIFA WC, 404, and the old FC-2026 redirect. `vercel.json` provides the server redirect and SPA rewrite.
- **Data and relationships:** Most page text and structured project, experience, and gallery captions live in `src/i18n/en.json` and `es.json`. `Home` composes `Experience`, `AwardsCarousel`, and `ContactForm`; project pages reuse `Gallery`, `Tag`, `SectionLabel`, `MobileCollapse`, `VideoPlayer`, `usePageTitle`, and `thumb`.
- **Styles/assets:** `src/index.css` supplies CSS variables, reset, component and responsive rules; `src/App.css` adds layout utilities. Many components also use inline style objects. Public media are under `public/photos`, `public/logos`, and `public/brand_assets`; raw source material is under `brand_assets` and is not itself published unless copied into `public`. Google Fonts loads Inter and JetBrains Mono. CSS has breakpoints at 900, 768, 760, 640, 600, 560, 500, and 480 px.
- **Checks:** Read repository docs/spec, brand rules, all 9 page modules, shared components, i18n setup, config, and styles; compared EN/ES key sets (250 each, none missing); ran lint and build successfully; inspected the live home page, asset URLs, CV menu, and language switch. Full Chrome visual/functional review belongs to the independent reviewer. `modern-web-guidance` instructions were read, but its CLI guide search could not run because the npm registry lookup failed in this sandbox. Taste instructions were read and used as evaluation prompts where compatible with the owner's brand.

### Design system: preserve

`brand_assets/colors.md` is authoritative and differs from the older spec on muted text: **use `#8a8a8a`**, not the spec's former `#424242`. The palette is background `#070707`, card `#111111`, border `#242424` / hover `#2a2a2a`, divider `#1a1a1a`, primary text `#f0f0f0`, secondary `#c8c8c8`, white accent `#d8d8d8`, and selective amber `#b89060` with `#120e06`/`#28200e` tint/border. Body is Inter; technical labels are JetBrains Mono. Layout uses a 1100 px content maximum, 24 px side padding, usually 64–96 px section padding, square-to-small 4/8 px radii, hairline borders, card grids, and an editorial text/photo hero. Motion includes one-time reveal/stagger, hover transitions, animated menus, cursor, carousel, and IGNIS boot sequence. Preserve the flat near-black ground, restrained type, real engineering photography/PCB imagery, and amber's project association. Taste's generic dealer, photo counts, image-caption ban, and prescribed scene effects are **not** grounds to override this existing brand or content structure.

### Component and route review

| Area | Assessment |
|---|---|
| `App`, `main`, `ScrollManager` | Clear route composition and lazy subpages. SPA rewrite and old URL redirect are explicit. Hash navigation retries briefly; focus is not managed after route changes. |
| `Navbar`, `Footer` | Shared navigation and social destinations; desktop menus have focus/Escape handling. Mobile menu focus/close behavior and footer email name need work. |
| `Home`, `Experience` | Strong content hierarchy, featured IGNIS card, reusable experience model, thumbnail helper. Some card/hero styles duplicate CSS tokens; amber use needs brand check. |
| `Gallery`, `VideoPlayer`, `MobileCollapse` | Reused extensively across photo-led routes. Thumbnails and adjacent slide preloading are thoughtful. Dialog focus and responsive disclosure semantics require attention. |
| `AwardsCarousel`, `BootScreen`, `Cursor`, `Reveal` | Distinctive motion language; awards controls and reduced-motion treatment need correction. Cursor adds continuous animation and hides the native pointer globally on fine-pointer devices. |
| `ContactForm` | Formspree fetch, loading/success/error states and visible contact alternatives exist. Field labels, localization, and delivery need verification. |
| `IGNIS`, `Satellite`, `Ignitia` | Project-specific technical content and galleries preserve the strongest brand material; revision, failure, and mission structures are clear. |
| `FRC`, `TECHO`, `FIFAWC`, `WGS`, `NotFound` | Clear individual routes and headings. WGS is sparse by content design; do not add invented material. FRC/TECHO map translation records to fixed media arrays by index/year, a maintainability risk. |

## 3–8. Findings: design, functionality, accessibility, performance, security

Each finding includes evidence, affected area, technical cause, recommendation, expected impact, and estimated complexity. Production behavior is marked separately from source inspection.

### F01 — P1 — Awards cards cannot be operated by keyboard **[verified in source]**

**Evidence / files:** `src/components/AwardsCarousel.jsx` renders each expandable `Card` as a clickable `<div onClick={onToggle}>` without `tabIndex`, button role, keyboard handler, or expanded state; the track duplicates `ITEMS` for looping.  
**Explanation:** Keyboard users cannot reach or expand award details; duplicated content is also exposed twice to assistive technology.  
**Recommendation:** Use a native button/disclosure control per card, expose expanded state, and hide the visual duplicate from the accessibility tree and tab order; retain the visual loop if desired.  
**Impact:** Makes an entire interactive content area usable by keyboard and screen reader. **Complexity:** Medium.

### F02 — P1 — Gallery lightbox lacks focus containment **[verified in source]**

**Evidence / files:** `src/components/Gallery.jsx` `Lightbox` uses `role="dialog"`, `aria-modal`, initial close-button focus and Escape, but has no focus trap/inert background; the portal sits beside the still-focusable page.  
**Explanation:** Tab can leave the visual modal and reach controls behind it even though the dialog claims modality. The existing focus-return callback is a good start.  
**Recommendation:** Use native `<dialog>` with `showModal()` or implement equivalent focus containment, background inertness, and reliable focus return; test photo and video modes.  
**Impact:** Predictable keyboard/screen-reader use of all galleries. **Complexity:** Medium.

### F03 — P1 — Mobile navigation can leave focus behind its overlay **[verified in source; mobile behavior to verify visually]**

**Evidence / files:** `src/components/Navbar.jsx` `MobileMenu` is a portal overlay with scroll locking, but no initial focus, Escape close, focus containment, or focus return. The toggle has `aria-expanded`; mobile accordion triggers do not.  
**Explanation:** Focus order can move into the obscured page and menu state is not fully exposed to assistive technology.  
**Recommendation:** Treat the mobile navigation as a modal or controlled disclosure: focus its first action when opened, close on Escape, restore toggle focus, prevent background interaction, and add `aria-expanded`/`aria-controls` to accordion triggers.  
**Impact:** Reliable mobile keyboard and assistive navigation. **Complexity:** Medium.

### F04 — P1 — Contact fields have no programmatic labels **[verified in source]**

**Evidence / files:** `src/components/ContactForm.jsx` renders prompt text in a sibling `<div>` before `<input>`/`<textarea>`; there is no `<label htmlFor>` or `aria-label`. Controls also set `outline: none`.  
**Explanation:** Placeholder text and adjacent text do not guarantee an accessible name; removing the outline obscures keyboard focus unless replaced.  
**Recommendation:** Bind visible labels with unique IDs, preserve the terminal presentation, and add a clear focus-visible treatment. Put submit status in an appropriate live region.  
**Impact:** Form becomes understandable and navigable without sight or pointer. **Complexity:** Low.

### F05 — P2 — Reduced-motion preference is only partly honored **[verified in source]**

**Evidence / files:** `src/App.jsx` skips `BootScreen` under reduced motion, and `src/index.css` disables only gallery thumbnail motion at lines 377–380. `Reveal`, `Stagger`, `AwardsCarousel` RAF loop, contact cursor, and various Framer Motion transitions still animate.  
**Explanation:** Continuous horizontal motion and entry animations persist for users requesting less motion.  
**Recommendation:** Make Framer Motion variants and the awards loop respect the preference; provide static content and manual carousel controls where motion is disabled.  
**Impact:** Better comfort and accessibility while retaining the site's motion for others. **Complexity:** Medium.

### F06 — P2 — Several UI strings bypass EN/ES translations **[verified in source and live language switch]**

**Evidence / files:** `src/components/AwardsCarousel.jsx` hardcodes all awards and header text; `ContactForm.jsx` hardcodes field prompts, placeholders, progress/error/success text; `Navbar.jsx` hardcodes project dropdown descriptions, mobile menu label, and helper counts; `src/pages/WGS.jsx` hardcodes technology labels. The live language switch changed the title and main home copy, but these strings remain hardcoded in source.  
**Explanation:** Key parity (250 EN, 250 ES) measures only existing translation keys; it cannot catch untranslated literals.  
**Recommendation:** Move user-facing prose into both locale files; keep proper names and technical terms as specified. Use a small audit of visible text in both languages.  
**Impact:** Completes bilingual behavior without changing content or visual identity. **Complexity:** Medium.

### F07 — P2 — Amber appears outside the stated restricted use **[verified in source; brand decision needed]**

**Evidence / files:** `brand_assets/colors.md` reserves `#b89060` for Ignitia/competition tags. `src/pages/Home.jsx` uses amber in the hero role line and language proficiency bars; `src/components/Cursor.jsx` turns amber over every interactive element. `AwardsCarousel.jsx` uses amber on full cards and numbers, not just tags.  
**Explanation:** This broadens the accent beyond the written brand rule. Some Ignitia/competition associations may be intentional, so the issue is consistency, not a demand for redesign.  
**Recommendation:** Ask the owner/visual reviewer which uses are deliberate; confine any correction to uses that lack an Ignitia/competition meaning.  
**Impact:** Restores a recognizable accent hierarchy. **Complexity:** Low.

### F08 — P2 — Form delivery and “download” behavior are not proven **[potential functional risk]**

**Evidence / files:** `src/components/ContactForm.jsx` posts JSON to a fixed Formspree endpoint and displays “Message delivered” after HTTP `ok`; no end-to-end delivery evidence or service configuration is in the repo. `src/components/Navbar.jsx` and `src/pages/Home.jsx` label CV actions “Download” but open PDFs with `target="_blank"`; both public PDF files exist.  
**Explanation:** HTTP acceptance does not prove receipt, and opening a PDF is browser dependent rather than an explicit download. No form submission was made in this audit.  
**Recommendation:** Have the owner verify receipt with a consented test submission and check rate/spam handling. Decide whether PDF opening or actual download is intended, then align label and behavior.  
**Impact:** Confidence in the key contact and CV conversion flows. **Complexity:** Low–Medium.

### F09 — P2 — Page metadata is home-specific on subroutes and Spanish mode **[verified in source and live Spanish home]**

**Evidence / files:** `index.html` sets a home canonical, `og:url`, English Open Graph description and `og:locale=en_US`. `usePageTitle` updates only `document.title`. Live Spanish mode changed `<html lang>`/title while `og:locale` remained `en_US`.  
**Explanation:** Shared SPA metadata can misdescribe direct project URLs and Spanish shares; client-side title changes do not reliably fix crawler previews.  
**Recommendation:** Establish per-route/share metadata through an appropriate prerender or deployment strategy, with language-aware values and canonical rules.  
**Impact:** More accurate search and social previews. **Complexity:** Medium–High.

### F10 — P2 — Media and animation can impose avoidable cost **[verified in source/build; user impact unmeasured]**

**Evidence / files:** `public/photos` has 140 JPEGs (~12.7 MB total) and six MP4s (~20.7 MB total); the largest video is 6.24 MB. `Gallery` uses thumbnails in grids but eager-loads every carousel thumbnail and warms neighboring full slides; `AwardsCarousel` runs an endless RAF transform; `Cursor` mounts on every route and hides the native pointer. Build's main JS is 337.85 kB (100.95 kB gzip).  
**Explanation:** Asset totals are repository totals, **not** measured page transfer. Long galleries and animation may consume bandwidth/CPU, especially on phones; actual LCP/INP/CLS were not measured.  
**Recommendation:** Measure representative routes/devices before optimizing. Then prioritize carousel thumbnail loading, media encoding/format, and pausing offscreen continuous animation; preserve the engineering imagery.  
**Impact:** Potentially faster, calmer browsing on constrained devices. **Complexity:** Medium.

### F11 — P3 — Repeated inline styles complicate maintenance **[verified in source]**

**Evidence / files:** `Home.jsx`, `Navbar.jsx`, `ContactForm.jsx`, and page modules repeat `#070707`, `#242424`, font declarations, 1100 px wraps, and card/CTA styles despite CSS variables and shared `Tag`/`SectionLabel`. `WGS.jsx` duplicates a tag style instead of using `Tag`.  
**Explanation:** Later brand or responsive fixes must be repeated and can drift.  
**Recommendation:** Consolidate only styles touched by approved fixes into existing tokens/shared primitives; avoid wholesale refactoring.  
**Impact:** Lower maintenance cost and fewer visual inconsistencies. **Complexity:** Low–Medium.

### F12 — P3 — Route/anchor navigation does not move focus **[verified in source; impact to verify]**

**Evidence / files:** `src/components/ScrollManager.jsx` scrolls to top or hash target; `Navbar.jsx` smooth-scrolls home sections; neither moves keyboard focus to the destination.  
**Explanation:** After navigation, a screen reader's reading position and keyboard focus may remain at the originating control.  
**Recommendation:** Add a visible skip link and deliberate focus transfer to the main/target heading after route or anchor navigation, without disrupting ordinary pointer use.  
**Impact:** Easier navigation for keyboard/screen-reader visitors. **Complexity:** Low–Medium.

### F13 — P3 — Dependencies and repository hygiene need targeted review **[verified facts; vulnerability status unverified]**

**Evidence / files:** `package.json` includes `puppeteer` under production `dependencies` though only `screenshot.mjs` imports it; Tailwind is configured, but much of the site uses CSS/inline styles. `npm ls --depth=0` passed. `npm audit`/current advisory lookup was not possible with this sandbox's unavailable npm registry. No exposed credential was identified in the inspected web source/config; the Formspree form ID is a public client endpoint identifier, not an authentication secret.  
**Explanation:** Install/deployment size and future maintenance may be larger than needed; a passed build is not a vulnerability scan.  
**Recommendation:** Move development-only tooling to dev dependencies after confirming deployment behavior, assess Tailwind usage before removing it, and run a current dependency advisory scan in an authorized networked environment.  
**Impact:** Smaller install surface and clearer security posture. **Complexity:** Low.

## 9. Production/source consistency and limits

- The live home screenshot and DOM showed the same name, title, hero portrait, featured projects, colors, fonts, and links as this checkout. Live English/Spanish toggle changed document language, title, nav, and home copy. Live desktop CV menu showed both language PDFs. The local build emitted `index-Dk9DDNIs.js` and `index-BkiYSTBM.css`, exactly the filenames observed on production, strongly indicating the deployed bundle matches this source/config at audit time.
- **Deployment commit is unverified.** The Vercel deployment API returned 403 for the account/team scope; no deployment SHA or branch was available. Asset-hash agreement does not establish that uncommitted local files or every source asset are deployed. The checkout already had uncommitted changes in `.claude` and `brand_assets`; this audit did not alter them.
- Only the home page and its CV/language controls were exercised in production. Deep routes, mobile dimensions, gallery/video interaction, external destinations, PDF response, and actual Formspree delivery await the independent audit or a separately authorized test. No claim of full production functional correctness is made.
- Security inspection covered visible source/config and public asset inventory, not historical secret scanning, external service settings, or current dependency advisories. Do not infer absence of all secrets or vulnerabilities from this limited check.

## 10. Prioritized recommendations and independent-review handoff

1. **P1 accessibility batch:** awards controls/duplicates, lightbox modality, mobile navigation focus, and contact labels (F01–F04). Verify with keyboard and screen reader after any fix.
2. **P2 behavior/content batch:** reduced motion, full EN/ES coverage, Formspree receipt and CV action semantics (F05, F06, F08).
3. **P2 design/metadata/performance batch:** decide exact amber exceptions with the owner, establish route-aware metadata, and measure media/animation cost before changing assets (F07, F09, F10).
4. **P3 maintenance batch:** consolidate styles as part of touched components, improve route focus, and review development dependencies/advisories (F11–F13).

### Questions for the independent Chrome reviewer

- At 390, 768, 1024, and 1440 px, do the mobile menu, hero actions, cards, galleries, and long technical tables fit without clipping or horizontal overflow? Is the visual hierarchy still recognizably Emilio's brand?
- With only keyboard input, can every menu, CV choice, awards detail, carousel, lightbox, video, and contact field be reached, operated, closed, and refocused? Does Tab remain inside open overlays?
- In EN and ES, which visible strings remain in English? Are external-link/download labels and form states clear? Does Spanish mode persist after a reload and direct route visit?
- Does the IGNIS boot screen block the page or trap focus? What changes under reduced motion and on touch devices? Is the custom cursor ever invisible or confusing?
- Do deep routes, image/video slides, social links, both CV PDFs, hash jumps, and the legacy redirect work in production? Check browser network/console for failed media and inspect whether project photos match captions.
- Is amber visually confined to meaningful Ignitia/competition content, or are the hero role line, language bars, cursor and awards an intentional extension of the brand?

### Components/interactions requiring visual verification

`Navbar` desktop dropdowns and mobile overlay; `Home` hero, cards and stats; `AwardsCarousel`; `ContactForm`; `Gallery` grid/carousel/lightbox; `VideoPlayer`; `MobileCollapse` on IGNIS; `BootScreen` and `Cursor`; all route-specific hero/media layouts; EN/ES and reduced-motion states. The reviewer should report observations independently before Phase 2 reconciliation.

**Phase boundary:** This document contains Phase 1 findings only. No consolidated audit, implementation plan, code change, commit, push, or deployment has been started.
