# Portfolio implementation plan — proposed, awaiting approval

**Prepared:** 2026-11-29 (America/Mexico_City)  
**Basis:** [Consolidated audit](CONSOLIDATED_AUDIT.md). These are proposed batches, not authorization to edit the site. Preserve the current brand and avoid unrelated refactoring.

## Batch 1 — Accessible controls (highest impact)

**Scope:** `Gallery.jsx`, `Navbar.jsx`, `ContactForm.jsx`, `AwardsCarousel.jsx`, `Footer.jsx`; minimal shared CSS if needed.  
**Complexity:** Medium overall.

1. Bind the three contact prompts to their fields; add visible keyboard focus and status announcements. Name the footer email icon.
2. Contain focus in gallery lightboxes, prevent interaction with the page behind them, keep Escape close and trigger focus return, and test image and video variants.
3. Give the mobile menu a complete focus/close lifecycle, including Escape, background isolation, focus return, and expanded-state semantics for nested sections.
4. Convert award detail activators to semantic buttons/disclosures, expose their expanded state, and hide the visual duplicate track from assistive technology. Confirm pointer activation in a stable paused position.

**Acceptance:** Keyboard-only navigation can open, operate, and close each control; Tab never reaches obscured content; screen-reader names/states are meaningful; pointer behavior and existing styling remain intact. Run lint/build and inspect at 1440×900 and 360×800.

## Batch 2 — Language and key contact paths

**Scope:** Translation data and hardcoded UI strings in awards, contact, nav, and WGS; CV controls only if verification shows a mismatch.  
**Complexity:** Medium.

1. Translate user-facing UI copy in both locales without changing project facts or proper names.
2. Open and review both public CV PDFs. Align “Download” wording with actual browser behavior or make an explicit download action, according to the owner's intended experience.
3. With the owner's authorization for an external submission, send one controlled Formspree test and verify receipt; confirm error and success wording. Do not infer delivery from HTTP acceptance alone.

**Acceptance:** Every inspected route and control reads coherently in EN and ES; document language and labels agree; both CV choices lead to the intended documents; a consented form test has a recorded outcome. Run lint/build and check narrow mobile copy wrapping.

## Batch 3 — Reduced motion and navigation orientation

**Scope:** Reveal/stagger effects, awards loop, terminal cursor, boot transition, route/anchor focus.  
**Complexity:** Medium.

1. Apply the reduced-motion preference to continuous and entry animations, with static/manual access to award content.
2. Add a skip link and deliberate focus handling after route or anchor navigation where keyboard testing shows it is needed.

**Acceptance:** With reduced motion enabled, no continuous decorative motion remains and all content is available. Keyboard navigation reaches main/target content without losing orientation. Normal motion retains the current restrained identity.

## Batch 4 — Brand and metadata alignment

**Scope:** Selected amber uses, documented brand rules, route/share metadata.  
**Complexity:** Low for accent alignment; Medium–High for metadata.

1. Resolve intended amber exceptions with the owner; adjust only clearly unrelated uses, especially global cursor behavior if the written restriction stands.
2. Verify current search/social output for direct project URLs and Spanish content, then choose a route-aware metadata strategy suited to the static/Vite deployment.

**Acceptance:** Amber use matches the agreed brand rule. Direct shares show accurate project and language metadata after verification; no new design system is introduced.

## Batch 5 — Evidence-driven performance and maintenance

**Scope:** Representative pages/media, animation cost, dependency placement, touched styling only.  
**Complexity:** Variable; measure before estimating implementation.

1. Measure actual transfer and Core Web Vitals on home, IGNIS, Ignitia, and 360 px mobile. Verify Ignitia video poster and playback.
2. Optimize only observed bottlenecks, such as thumbnail loading, media formats, or offscreen continuous animation.
3. Run a current dependency advisory scan; confirm deployment behavior before moving `puppeteer` to development dependencies. Assess Tailwind usage before removal.
4. Consolidate repeated style declarations only where a batch already changes a component.

**Acceptance:** Changes show a measured benefit or remove a confirmed dependency risk; authentic images and project detail remain; lint/build pass; diff contains no unrelated redesign.

## Optional editorial batch

If the owner has authentic supporting evidence, enrich shorter project pages with concise problem, personal contribution, evidence, and result sections. Do not manufacture metrics, imagery, or responsibility claims. This batch is lower priority than the confirmed interaction defects.

## Release gate

For every approved batch: implement incrementally, check the diff, run relevant lint/build checks, verify the affected browser flows in English and Spanish at desktop and mobile widths, and record completed and deferred items. Do not commit, push, or deploy unless separately authorized. **Stop here until the owner explicitly approves implementation.**
