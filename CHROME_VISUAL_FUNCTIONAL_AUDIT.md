# Independent Chrome visual and functional audit

**Production reviewed:** https://emilio-guadarrama-portfolio.vercel.app/  
**Review date:** 2026-11-28 (America/Mexico_City)  
**Method:** Chrome extension browser session, visual screenshots, viewport changes, accessibility tree and rendered DOM inspection, and direct interaction. This is a production experience review, independent of the repository technical audit. No form was submitted and no external message was sent.

## A. Executive summary

The portfolio presents a distinctive engineering identity: near-black surfaces, restrained typography, fine borders, PCB-inspired branding, and real hardware and team photography. The first screen quickly communicates specialization, ownership of IGNIS, and competition outcomes. IGNIS has unusually strong technical storytelling; its revision history, photos, flight material, and decisions provide credible evidence of engineering work. The supporting project pages are useful, though some are much shorter.

The most important **verified** issues are keyboard access to the photo lightbox, the mobile menu's failure to close with Escape, and the contact form's visually labeled but programmatically unnamed fields. The awards rail presents cards with a pointer cursor, but they are not keyboard controls and clicking the tested card produced no visible action. Spanish mode leaves the awards rail and contact terminal copy in English. These issues can be addressed within the current brand.

No P0 issue was confirmed. No page-level horizontal overflow or broken *loaded* image was observed at the five specified viewport sizes or on the project pages inspected. This does not establish that every remote link, download, media file, or contact delivery works.

## B. Brand identity assessment

**What is working.** The visual system is predominantly black and charcoal with off-white type, muted gray secondary text, small monospaced technical labels, thin outlines, and restrained warm/gold accents. The chip-like mark, terminal-style contact panel, technical tags, PCB and rocket imagery, and precise competition statistics make the site recognizable. Large sans-serif headings establish hierarchy while monospaced captions give the technical detail its own voice. The hero portrait adds a human introduction without displacing the work. Cards and image captions generally use consistent spacing and borders. Motion is restrained, although the entry reveal can briefly show a nearly blank frame after navigation.

**Preserve.** Keep the monochrome technical identity, chip mark, current type pairing, real engineering imagery, project facts, and the detailed IGNIS narrative. Improvements should tighten behavior and clarity rather than replace the site with a generic portfolio layout. The warm accent use is sparse enough to retain meaning.

**Design guidance used.** I read the installed `design-taste-frontend` (Taste) and `modern-web-guidance` (Modern Web Design) skill instructions. I applied their guidance on coherent visual hierarchy, authentic imagery, responsive layout, interaction feedback, and accessible web controls. The Modern Web Guidance CLI search was unavailable in this environment, so this review does not claim to have used its live search results.

## C. Section-by-section review

| Area | Observed strengths | Observed weaknesses or limits |
| --- | --- | --- |
| Header and navigation | Compact chip logo, clear section links, project and volunteering menus, language switch, and CV control. Desktop remains readable at 1440 and 1366; mobile collapses to a full-screen menu. | Mobile menu stayed open after Escape. The menu did not move focus into its content when opened. The Projects disclosure exposed its child links, but its expanded state was not reported in the accessibility view used during testing. |
| Hero and statistics | Name, specialization, IGNIS ownership, portrait, primary actions, and measurable competition results are visible quickly. The hierarchy and composition remain coherent at mobile widths. | The five hero actions are dense on small screens, though no clipping was observed. Navigation/reload entry motion temporarily obscured most of the hero in captured intermediate frames. |
| About and education | Short biography and education card support the technical focus. Layout and type align with the rest of the site. | Some secondary copy is small and muted against very dark surfaces; exact contrast should be measured in a dedicated accessibility pass. |
| Experience and skills | Chronology and technical tags make the breadth of work scannable. | Dense technical copy rewards careful reading; a recruiter scanning quickly may miss the clearest ownership statements if they do not open IGNIS. This is a presentation opportunity, not a verified defect. |
| Project cards | Real project images, category tags, and concise summaries communicate range. The IGNIS card has the strongest visual and narrative pull. | Supporting projects have uneven depth. The Smart Irrigation page is much shorter and contains no project image in the rendered page. This may reflect available material; do not invent imagery. |
| Certifications and awards rail | Competition results are prominent and use the established technical card style. | A tested award card had `cursor: pointer` but no visible result after click. Cards are rendered as generic containers rather than keyboard controls. The continuously moving rail and separate achievements list repeat much of the same information. |
| Achievements | Static cards make key results readable without following the moving rail. | Repetition with the awards rail lengthens the page; consider whether each presentation serves a distinct purpose. This is subjective. |
| Contact and footer | Contact options are plainly visible; the terminal visual treatment matches the brand. Empty submission was blocked by browser required-field validation and focused the name field. | Name, email, and message fields have no associated labels or accessible names in the rendered DOM. The footer email icon link had no accessible name in the browser accessibility view. Delivery was not tested. |
| IGNIS detail | Strongest page: revision sequence, PCB and build imagery, flight evidence, failure analysis, decisions, and hardware details create a credible engineering case study. Mobile details expanded; image viewer opened; Escape closed it and returned focus to the image trigger. | Tab moved focus out of the open lightbox, despite its modal presentation. Some images initially appeared black while loading, then resolved; no broken image was confirmed. |
| Ignitia Rocket Lab detail | Strong identity, project/team context, LASC and ENMICE sections, galleries, external links, and team history. Real imagery supports the story. | A video region initially appeared black; its poster and media outcome were not verified. |
| CanSat detail | Competition and team evidence are present; loaded images showed no broken state. | The story is shorter than IGNIS. A clearer statement of personal technical contribution may improve a quick review if the facts support it. |
| FIRST Robotics detail | Clear year-by-year progression and team photography; championship qualification is easy to find. | No major visible defect confirmed in the inspected portions. |
| Smart Irrigation detail | Concise overview distinguishes the project and Emilio's role. | The page is substantially sparser than the other detail pages; no image was rendered. This is a content opportunity if authentic photos or diagrams exist. |
| TECHO volunteering detail | Strong personal photograph, role progression, dates, and location; multiple build sections document activity. | No major visible defect confirmed in the inspected portions. |
| Unmatched route | `/projects/techo` displayed the site's branded “This page doesn't exist” state. | This was a manually entered incorrect path; the actual TECHO route is `/volunteering/techo`. It is not evidence of a broken site link. |

## D. Interactive elements inventory

**Status key:** VERIFIED = action and immediate browser result observed; PARTIAL = control or destination inspected but end-to-end outcome not established; NOT VERIFIED = not exercised or unavailable. Grouped rows cover repeated instances of the same control pattern.

| Control or family | Test status | Browser evidence and result |
| --- | --- | --- |
| Desktop section navigation: About, Experience, Contact | PARTIAL | Controls and their corresponding sections were present; not every anchor transition was individually replayed. |
| Desktop Projects and Volunteering menus | PARTIAL | Controls and route structure visible. The mobile Projects disclosure was directly tested; every desktop submenu item was not individually opened. |
| Logo/Home and detail-page Back to Home | PARTIAL | Visible on pages; direct return navigation was not separately replayed. |
| Mobile menu toggle | VERIFIED | At 360×800 it opened the full-screen menu. Escape did not close it. A project selection navigated and the menu closed after the route loaded. |
| Mobile Projects disclosure and IGNIS child link | VERIFIED | Disclosure revealed five project links; choosing IGNIS navigated to `/projects/ignis`. |
| Other mobile project and volunteering links | PARTIAL | Destinations were visible in the menu; each was not individually clicked from that menu. Relevant detail routes were opened directly. |
| Language switch EN/ES | VERIFIED | Switching to ES changed nav, hero, title, document language, and achievements. Awards rail labels and contact terminal copy remained English. Persistence after a browser restart was not tested. |
| Header and hero CV dropdowns | PARTIAL | Header dropdown opened and exposed English and Spanish PDF paths: `/brand_assets/Resume_English.pdf` and `/brand_assets/Resume_Spanish.pdf`. PDF content and actual download were not opened or verified. Hero dropdown uses the same visible control pattern but was not separately opened. |
| Hero View Projects and See IGNIS | PARTIAL | CTAs visible; IGNIS destination was opened directly, while both CTA clicks were not individually replayed. |
| Hero GitHub and LinkedIn; contact text links; footer social icons | PARTIAL | Rendered destinations included GitHub profile, LinkedIn profile, and `mailto:` contact. External destination loading and email-client behavior were not tested. Footer GitHub and LinkedIn icons had accessible names; footer email icon did not. |
| Project cards | PARTIAL | Cards and detail pages inspected, but each card click was not individually replayed. |
| Awards rail cards | VERIFIED | A visible ENMICE honorary card showed a pointer cursor. Clicking produced no visible detail, route, or dialog. Its rendered element was a generic `div`, with no keyboard role. |
| IGNIS image lightbox | VERIFIED | Hero image opened a viewer. Escape closed it and returned focus. Tab moved focus outside the open viewer. |
| IGNIS gallery/carousel controls | PARTIAL | Next control was exercised and slide state changed; complete wraparound, previous direction, and all slides were not verified. |
| IGNIS mobile Hardware expandable section | VERIFIED | Expanded on tap and revealed the hardware table. |
| Ignitia media and external links | PARTIAL | Link targets and visible media region inspected; video playback and external destination loading were not verified. |
| Contact form submit | PARTIAL | Empty click triggered native required-field validation and focused the name field. A valid submission and delivery were intentionally not performed. |
| Other project-page galleries or media controls | NOT VERIFIED | Pages were inspected visually, but every image and media action was not individually exercised. |

## E. Responsive design findings

The following viewport sizes were set in Chrome. `scrollWidth` did not exceed `innerWidth` in any checked home layout; the 6 px difference on most views reflects the visible scrollbar. Layout screenshots were inspected after entry animation settled where needed.

| Viewport | Observed layout | Result and limits |
| --- | --- | --- |
| 1440×900 | Full desktop navigation; two-column hero with portrait; four-across statistic strip; wider project storytelling. | Strong hierarchy and alignment. Home and multiple detail pages were inspected. No page-level horizontal overflow. |
| 1366×768 | Desktop navigation and portrait remain side-by-side; hero CTAs stay in one row. | No clipping or page-level overflow. The first screenshot caught the entry animation; settled screenshot showed normal content. |
| 768×1024 | Navigation collapses to hamburger; hero portrait and action grid reorganize for tablet. | No observed clipping or page-level overflow. A full tablet pass of every detail page was not performed. |
| 390×844 | Single-column mobile hero and compact CTA layout; statistics form two columns. | Name wraps cleanly and content remains readable. No page-level overflow. |
| 360×800 | Narrow mobile menu and hero; two-column statistic cards; IGNIS detail and gallery sampled. | No page-level overflow. Menu opens, but Escape does not dismiss it. IGNIS viewer and Hardware disclosure were tested here. |

The mobile hero has many actions and a long specialization line, so it feels dense at 360 px, but no actual collision or truncation was observed. The IGNIS detail also had no page-level horizontal overflow at 360 px. These checks do not guarantee that every carousel, long table, or media element fits at every intermediate width.

## F. Accessibility and usability

1. **Verified — photo viewer focus escape (P1).** On IGNIS at 360×800, opening the hero image put focus on the close control. Pressing Tab moved focus to the document body while the viewer remained open. Expected: focus stays within the modal until it closes. Escape dismissal and focus restoration did work.
2. **Verified — mobile menu Escape behavior (P2).** At 360×800, Escape left the expanded full-screen menu visible. Expected: keyboard users can dismiss it and return to the toggle. Focus also remained on the toggle when the menu opened rather than moving into menu content; decide the intended focus pattern as part of the fix.
3. **Verified — contact field names (P1).** The three fields have visual terminal labels, but rendered `input`/`textarea` elements had no associated label, `aria-label`, or accessible name. Expected: each field announces its purpose to assistive technology. Native required-field validation worked, but it does not replace a field name.
4. **Verified — award cards' misleading affordance (P2).** Cards use a pointer cursor but are generic containers, and clicking the tested card produced no visible outcome. Expected: either implement a real keyboard-operable action with feedback or present them as noninteractive information with a normal cursor.
5. **Verified — footer email icon name (P2).** The icon-only email link had no accessible name in the browser accessibility view, unlike the GitHub and LinkedIn icons. Expected: a concise name such as “Email Emilio.”
6. **Verified — partial Spanish translation (P2).** With document language `es`, awards rail content and contact form terminal labels/button remained English. Expected: a consistent language choice, except for proper names and technical terms intentionally retained.
7. **Potential — muted small text contrast (P3).** Some monospaced captions are visually subtle on charcoal. A contrast measurement against the actual computed colors is needed before treating this as a compliance failure.
8. **Not verified.** Full screen-reader navigation, reduced-motion behavior, all hover and focus states, every image's alternative text quality, and comprehensive keyboard traversal were outside this pass.

## G. Professional presentation

For a technical recruiter, the landing screen provides a clear specialty, role, school, and concrete outcomes without requiring a long read. For an engineering manager, the IGNIS page is the strongest proof: it connects hardware revisions to builds, flight evidence, failures, and decisions. For a collaborator or interviewer, the real photography and detailed descriptions make the work feel attributable and discussable. The English/Spanish switch broadens the audience, but the untranslated blocks weaken that promise.

The largest presentation gap is uneven project depth. IGNIS is a full case study, while Smart Irrigation is a brief summary. A consistent short structure—problem, personal contribution, evidence, result—would help reviewers assess supporting work quickly when those facts and authentic media are available. This is a recommendation, not a claim that existing information is false or missing from the source.

## H. Improvement recommendations

No P0 finding was confirmed. Each item below is based on the production browser; source-level cause and implementation scope belong in Phase 2 reconciliation.

| Priority | Finding and status | Expected vs actual; impact | Recommended improvement | Source verification needed |
| --- | --- | --- | --- | --- |
| P1 | **Photo lightbox leaks keyboard focus — verified.** IGNIS image viewer. | Expected focus to remain in modal; Tab reached body while viewer stayed open. Keyboard and screen-reader users can lose the active control context. | Trap focus in the open viewer; retain Escape and focus restoration behavior. | Confirm modal component and focus lifecycle. |
| P1 | **Contact fields lack accessible names — verified.** Home contact form. | Visual labels are present, but DOM fields have no associated labels/names. Assistive technology cannot reliably identify fields. | Use actual associated labels or equivalent accessible names while preserving terminal styling. | Confirm form component markup. |
| P2 | **Mobile menu does not close with Escape — verified.** 360×800 menu. | Expected keyboard dismissal; menu remained expanded. | Handle Escape, close menu, and return focus to toggle. Review expanded-state announcements for nested Projects disclosure. | Confirm menu event and focus management. |
| P2 | **Award rail cards imply a click action without visible result — verified for one card.** Home awards rail. | Pointer cursor suggests action; tested card click did not show a response, and card is not keyboard accessible. | Decide whether cards are static or actionable; remove misleading cursor or implement semantic controls with feedback. | Confirm intended action and card handler, if any. |
| P2 | **Spanish mode is incomplete — verified.** Awards rail and contact terminal. | Nav and hero translated, but these blocks remain English under `lang=es`. | Translate UI copy consistently; preserve names and established technical terms. | Confirm translation data boundaries. |
| P2 | **Footer email icon lacks a name — verified.** Footer. | Icon-only link has no accessible name. | Add an accessible name consistent with other social icons. | Confirm footer link markup. |
| P3 | **Short supporting case study — subjective.** Smart Irrigation. | The page communicates the role but has little visual evidence compared with IGNIS. | Add authentic evidence and concise problem/contribution/result detail if available. | Confirm available assets and factual content before editing. |
| P3 | **Achievements duplicate awards rail — subjective.** Home. | Repetition increases scroll length but also supplies a static alternative to moving cards. | Keep the accessible static summary; consider simplifying the rail or distinguishing its purpose. | Review content and motion accessibility before changing. |
| P3 | **Small muted captions may need contrast adjustment — potential.** Labels and metadata. | Legibility looked lower in some dark areas; no numeric contrast failure was measured. | Measure computed contrast and adjust only failing combinations within the existing palette. | Perform contrast audit with exact colors and font sizes. |

### Items requiring targeted Phase 2 verification

- Confirm whether the award rail is intended to be interactive and whether any card action exists in source.
- Check whether the photo viewer uses a modal dialog pattern and where focus is sent on Tab.
- Inspect translation coverage for awards, contact terminal, and detail pages.
- Verify both CV PDFs open and contain the intended current content; only their visible paths were checked here.
- Verify contact delivery in a safe test environment; this audit only tested empty-field validation.
- Check the Ignitia video poster/playback and the exact behavior of all external destinations. Initial black media frames were not enough to declare a defect.
- Run a numeric contrast and reduced-motion audit before making visual changes to the brand.

## I. Visual scorecard

These are reviewer judgments from the inspected production experience, not automated benchmark scores.

| Category | Score / 10 | Reason |
| --- | ---: | --- |
| Visual design | 8.5 | Strong hierarchy, disciplined dark palette, real technical imagery, and especially effective IGNIS case study. |
| Brand consistency | 9 | Chip, mono labels, borders, terminal contact, and engineering photography form a coherent identity across pages. |
| UX | 7.5 | Clear primary paths, but dense mobile actions, duplicate achievements, and a few misleading or inaccessible interactions add friction. |
| Navigation | 7 | Desktop structure is clear; mobile Escape and focus behavior need work. |
| Functionality | 7 | Core navigation, language switch, gallery, disclosure, and form validation responded; downloads, delivery, external sites, and all media were not end-to-end verified. |
| Responsiveness | 8.5 | No page-level overflow at the five requested sizes; hero, portrait, navigation, and CTA layouts adapt coherently. |
| Accessibility | 5.5 | Modal focus escape, unnamed form fields, menu dismissal, award semantics, and footer icon name are concrete defects. Full assistive technology testing remains open. |
| Professional credibility | 9 | Clear ownership, quantified competition outcomes, authentic build photos, and detailed technical decisions support the engineering claims. |

**Report status:** Ready to be provided to Codex for Phase 2 reconciliation. This report makes no repository or deployment changes.
