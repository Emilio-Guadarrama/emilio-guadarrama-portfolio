# Design audit: what a recruiter sees

**Date:** 2026-12-09
**Build reviewed:** local dev server, current working tree (uncommitted changes included)
**Method:** screen-by-screen captures at 1440×900 and 390×844 of Home and IGNIS, 1440×900 of every other subpage, plus DOM measurements (headings, font sizes, font families, tap targets). Judged against the Taste skill (`design-taste-frontend` 2.5.1), modern web practice, and the project's own rules in `CLAUDE.md` and `brand_assets/colors.md`.
**Screenshots:** [`design-audit-2026-12/`](design-audit-2026-12/)

This audit is about **persuasion and readability**. Accessibility defects already covered in [CONSOLIDATED_AUDIT.md](CONSOLIDATED_AUDIT.md) (R01–R10) are not repeated here.

---

## 1. Verdict

The evidence is strong: real hardware you designed, a flight at LASC 2026, five board revisions, a failure analysis with symptoms, root causes and fixes. Few student portfolios have this. The IGNIS page is already at the level of a professional case study.

The **home page hides that evidence**. A recruiter gets a passport-style photo, five equal buttons and a row of small grey monospace labels. The flagship project starts **3.6 screens down on desktop and about 6 screens down on a phone** (of 7 and 12). There are no real section headings, 68% of the text on the page is set in monospace, and 102 text elements are under 12px. The page reads like a well-made terminal, not like an argument for hiring you.

**The fix is reordering and hierarchy, not a redesign.** Keep the palette, the chip mark, the photography and the IGNIS case study. Change what comes first, how big it is, and how many words it takes.

---

## 2. The 30-second recruiter test

Recruiters skim a portfolio for about 30 seconds before deciding whether to read on. These are the questions they need answered, and where the site stands today.

| Recruiter question | Answered on screen 1? | Today |
|---|---|---|
| Who is this and what do they do? | Partly | Name is huge; "Electronics and Semiconductor Engineering Student" is a degree, not a skill. The real answer ("I design, build and fly rocket flight computers") is in the About bio on screen 2. |
| What are they looking for? | **No** | The spec's target (internships) is never stated. A recruiter cannot tell if you are available. |
| Is there proof? | Partly | The stat strip shows `IGNIS`, `9th / 45`, `9th / 50`, `v1 → v5`. Without context, `9th / 45` reads as a date or a score. `IGNIS` is a name, not a stat. |
| What is the best thing they built? | **No** | There is no IGNIS photo on screen 1. The best photo you have (you integrating the avionics bay at LASC) is buried in the Experience card. |
| How do I get the CV or contact them? | Yes, but weak | "Download CV" is the faintest button in the hero, inside a dropdown. The email address only appears at the very bottom, in monospace. |

---

## 3. Priorities

### P1. Put the flagship project on the first two screens

**Evidence.** Section order today: Hero → Stats → About → Experience → Skills → **Projects** → Certifications carousel → Achievements → Contact. On desktop the Projects label is at about 3,250px; on a 390px phone it is about 5,100px down, after the full Experience card with 8 bullets. ([02](design-audit-2026-12/02-about-gap-1440.png), [05](design-audit-2026-12/05-home-mobile-390.png))

**Fix.** Proposed order:

1. **Hero**: who, what, open to what, CV + email
2. **Featured: IGNIS**: large photo, three lines (role, result, what it proves), link to the case study
3. **Other projects**: CanSat, Ignitia, FRC, WGS as a 2×2 grid
4. **Experience**: condensed (see P5)
5. **Skills**
6. **Awards and certifications**: one grid (see P6)
7. **Education and languages**: compact row
8. **Volunteering**: TECHO and FIFA as one compact row
9. **Contact**

About can merge into the hero: its bio repeats the hero description almost word for word.

### P2. Make the hero say what you do, what you want, and how to reach you

**Evidence.** ([01](design-audit-2026-12/01-hero-1440.png))
- Five buttons of similar weight: View Projects, See IGNIS, GitHub, LinkedIn, Download CV. The Taste rule is two actions in a hero at most. Here the outlined "View Projects" is the loudest, and "Download CV", the one a recruiter wants, is the quietest.
- The role line (`Vice President & Electronics & Avionics Lead at Ignitia Rocket Lab · Tec de Monterrey`) is 11px amber monospace, the hardest line on the screen to read, yet it is your strongest title.
- The portrait is a white-background ID photo. On a #070707 page it is the brightest object on screen, so the eye goes there before your name or the buttons.

**Fix.**
- Under the name, use the sentence you already wrote: *"I design, build and fly rocket flight computers, from multilayer PCB design to lab bring-up, flight testing and failure analysis."* That one line does more than the degree title. Move the degree title to the education row.
- Add one line on what you are looking for. The spec says the target is internships. For example: *"Open to hardware and embedded systems internships."* Add a start date only if you have one (see §7).
- Set the role line in Inter at 15–16px, light grey (#c8c8c8). It is a job title, not a technical label, so by your own monospace rule it should not be mono.
- Buttons: **Download CV** as the primary (solid #d8d8d8 fill, dark text), **See IGNIS** as the secondary (outline). GitHub, LinkedIn and email go in a row of small icon links underneath. Drop "View Projects": the next section is the projects.
- Portrait: either use a version with a dark or neutral background, or keep the small circular headshot (as mobile already does) next to the name and give the right half of the hero to a real work photo: `/photos/lasc/avionics-bay.jpg` (you at the avionics bay) or the IGNIS board. A photo of you doing the work beats a studio portrait for an engineering role.

### P3. Make the proof strip readable on its own

**Evidence.** `IGNIS` / `9th / 45` / `9th / 50` / `v1 → v5` in 32px monospace, with 12px grey captions.

**Fix.** Every figure should make sense to someone who has never heard of LASC. Use facts that are already in the spec:

| Figure | Caption |
|---|---|
| **Flown** | IGNIS v2.2, primary flight computer at LASC 2026, Brazil |
| **9th of 45** | teams, LASC 2026 Rocket Challenge, 1 km |
| **5 revisions** | of IGNIS hardware, each driven by test findings |
| **30 members** | Vice President; leads the 9-person avionics area |

Write "9th of 45" instead of "9th / 45", and drop the CanSat 9th/50 from the strip (it fits in the CanSat card). Set captions at 13–14px, not 12px.

### P4. Give every section a real heading

**Evidence.** The home page has **one** `<h2>` ("Get in touch"). Every other section title (About, Experience, Technical Skills, Projects, Achievements) is an 11px, #8a8a8a, letter-spaced monospace `div`. Project titles are not headings at all. A skimming reader has nothing to anchor on, and screen readers and search engines see no outline.

**Fix.** Each section gets an `<h2>` in Inter, 32–40px desktop and 26–28px mobile, #f0f0f0. The small mono label can stay above it as an eyebrow if you like it. Headings should name the thing or state a plain claim. Avoid slogans. Examples:

- "IGNIS flight computer" (eyebrow: `FEATURED PROJECT`)
- "Projects"
- "Experience"
- "Technical skills"
- "Awards and certifications"

Project card titles become `<h3>`.

### P5. Cut the words on the home page; let the CV and case studies carry detail

**Evidence.** 1,125 words in `<main>` on the home page (Taste budget: about 900 for a whole page, 60–80 per screen on a technical site). The Ignitia role alone has 8 bullets, about 230 words, mostly copied from the CV. The facts repeat: "9th of 45" appears in the nav description, stat strip, Experience, project card, Achievements and the awards carousel (6 times).

**Fix.**
- Experience on the home page: **3 bullets per role**, one line each where possible. Example for the VP role, using only CV facts:
  - Lead hardware designer of IGNIS: architecture, schematics, 4-layer PCB, RF and power, bring-up. Five revisions, v2.2 flown at LASC 2026.
  - Redesigned v5 for turnkey SMT assembly at JLCPCB (109 placements, 40 BOM lines) so it can be built without its original designer.
  - Vice President of a 30-member team; trained new members in Altium until they designed VEGA v1.3 on their own.
  Then a "Full details in the CV" link.
- Remove scattered bold. Today almost every bullet has 1–3 bold phrases, so nothing stands out. Bold the result only, or nothing.
- Each fact should appear once on the home page, in the place it proves something.

### P6. Remove the moving awards carousel; keep one Awards grid

**Evidence.** "// Certifications & Awards" is an auto-scrolling marquee with cards cut off at both screen edges, followed directly by "Achievements", a static grid of mostly the same facts. ([03](design-audit-2026-12/03-projects-awards-1440.png)) Motion that the reader did not start, and the same content twice, both cost attention. Taste lists auto-moving rails and carousels under "never".

**Fix.** Delete the carousel. Check it against the grid and move any item that only the carousel has into a single "Awards and certifications" grid (in the captures, every carousel item visible was also in Achievements). Use a regular 2- or 3-column grid with left-aligned rows. The current grid centres the last odd card ("Honorable Mention"), which breaks the left edge.

### P7. Apply your own monospace and amber rules

**Evidence.**
- **Monospace:** 173 of 254 text elements on the home page (68%) are JetBrains Mono. `CLAUDE.md` limits mono to badges, labels, GPIO tables and code. Currently mono also covers the email, LinkedIn and GitHub links, the location, the footer subtitle, "View Project" links, dates, the contact form and the language card. That makes everything look like a label, so the real technical labels stop standing out.
- **Amber:** the rule is amber only on IGNIS, LASC 2026 and Ignitia tags. It also appears on the hero role line, the language progress bars, "View Project →" on the IGNIS card, the award numbers in the carousel, and the cursor hover colour.
- **Small type:** font-size histogram on the home page: 36 elements at 9px, 22 at 10px, 44 at 11px. Nothing a recruiter must read should be under 12px, and body text should be 15–16px.

**Fix.** Use Inter for contact details, dates, links, captions and the footer. Keep mono for skill chips, tags, and spec tables on the case-study pages. Limit amber to the tags. Set a type floor of 12px for labels and 14px for anything in a sentence.

### P8. Make contact plain: one email button, the form second

**Evidence.** ([04](design-audit-2026-12/04-contact-1440.png)) The form is styled as a macOS terminal: red/yellow/green window dots, `SENDER_NAME:`, `MESSAGE_BODY:`, `>_ TRANSMIT MESSAGE`. It is well built, but the theme adds reading effort exactly where a recruiter should feel no friction, and the window dots are a widely used AI-template look.

The location listed is **"Monterrey, Nuevo León, Mexico"**, but your campus is Guadalajara and every role lists Zapopan, Jalisco. A recruiter screening for location will be confused (see §7).

**Fix.** Lead the section with your email in Inter, a "Copy email" or "Email me" button, and the CV link. Keep the form below with plain labels (Name, Email, Message) and a "Send message" button. Drop the window dots.

### P9. Remove the custom cursor

**Evidence.** `Cursor.jsx` hides the system cursor site-wide (`* { cursor: none !important }`) and draws a 44px crosshair that turns amber on hover. It also removes the text I-beam in the form and the pointer hand over links, which are the cues people rely on to know what is clickable.

**Fix.** Delete it. It is decoration that recruiters only notice when it gets in the way.

### P10. Fix the layout gaps and orphans

- **About:** at 1440px the bio column ends after 5 lines while Education and Languages continue for 350px more, leaving a large empty block. ([02](design-audit-2026-12/02-about-gap-1440.png)) This goes away if About merges into the hero (P1).
- **Projects grid:** 3 cards, then 2 centred. WGS has no picture, so its card is half empty at the top. Use a 2×2 grid under the IGNIS feature, all cards the same height, the picture always in the same place. If WGS has no real photo, give it a text-only card on purpose rather than an empty image slot.
- **Volunteering in Projects:** TECHO sits in the projects grid. For a hardware recruiter it dilutes the engineering list. Move it to a compact Volunteering row with FIFA (P1).

---

## 4. Mobile (390px)

([05](design-audit-2026-12/05-home-mobile-390.png))

- The page is 11.7 screens long. After the reorder, IGNIS should start on screen 2.
- The hero stacks well; the small circular headshot works better here than on desktop.
- The 2×2 hero button grid plus a full-width CV button is 5 actions again. Apply P2: Download CV and See IGNIS full-width, then icon links.
- **Tap targets under 44px:** logo 36×36, menu button 36×36, hero Download CV 39px tall.
- The Experience card takes about 3 screens on mobile. P5 brings that to about one.
- The stat strip wraps into 2×2 with 9px captions, too small to read on a phone.

---

## 5. Subpages

| Page | Length @1440 | Verdict | Change |
|---|---|---|---|
| **IGNIS** | 8.8 screens | The strongest page. Revision timeline, hardware tables, the **failure-analysis cards** (symptom → root cause → fix) and the v5 DFM section are what hiring engineers look for. ([06](design-audit-2026-12/06-ignis-failures-1440.png)) | Add a short "On this page" jump row under the hero (Revisions · Flight · Failures · v5 · Decisions). Put the hero board image on a dark background or cut it out: the white card is the brightest thing on the page. Consider showing one failure card on the home page IGNIS feature. |
| **Ignitia** | 8.6 screens | Rich, good photos. | Long for a supporting page; the team history list can collapse. |
| **Satellite (CanSat)** | 1.9 screens | Short for a Mission Leader role. | Say in one line what you personally owned, if the CV supports it. |
| **FRC** | 3.3 screens | Clear year-by-year progression. | No change needed. |
| **WGS** | 1 screen | No image; reads unfinished. | Add a real photo or diagram if one exists; otherwise make it a deliberate text-only page. Do not invent material. |
| **TECHO / FIFA** | 4.2 / 1.4 | Good photos, clear roles. | Fine as volunteering; keep them out of the Projects list. |
| **IGNIS boot screen** | ~1 s, IGNIS direct visits only | Fun, short. | Low priority. Most recruiters land on IGNIS from the CV link, so this is their first impression. Consider skipping it when the visitor arrives from outside the site. |

---

## 6. Where the Taste skill does not apply

Taste is written for company and product sites. Some of its rules conflict with a personal engineering portfolio or with your own `CLAUDE.md`, and I did not apply them:

- **"One section per screen" (every section exactly 1 or 2 screens tall).** A portfolio is read, not paged; forcing heights would add empty space. I used the underlying idea instead: one idea per section, the hero alone on screen 1.
- **"No caption under any image."** On a case study, a short caption ("v4 on the bench; two units built before part availability halted it") is evidence, not decoration. Keep captions on subpages and keep them to one line.
- **"Strip of figures is a tell."** It is when the numbers are invented. Yours are real competition results, so the strip stays, rewritten to be self-explanatory (P3).
- **Shader effects, dealt palettes, scenes.** Your `CLAUDE.md` forbids glow, blur, gradients and textures, and the flat black identity is a strength. Nothing here suggests adding effects.

The rules that **do** apply and drive this audit: plain copy that says what it is in five seconds (P2, P3), at most two hero actions (P2), headings that name things (P4), a word budget (P5), no auto-moving rails or duplicate content (P6), one type system (P7), and equal left edges with no orphan centering (P6, P10).

---

## 7. Decisions only you can make

These need your input before implementation. Per `CLAUDE.md`, no content is added beyond the spec without your confirmation.

1. **Location:** spec and contact say Monterrey, Nuevo León; campus and every role say Guadalajara / Zapopan, Jalisco. Which is correct for a recruiter?
2. **Availability:** what are you open to (summer 2027 internship, part-time, semester abroad), and from when? One line in the hero.
3. **Target roles:** hardware/PCB design, embedded firmware, or both? This decides which skills lead the Skills section.
4. **Hero visual on desktop:** headshot on a dark background, or a work photo (avionics bay / IGNIS board) with a small headshot?
5. **The terminal contact form:** keep as a secondary option with plain labels, or remove in favour of email only?

---

## 8. Implementation order

Each step is small and can ship on its own. Translate each change to Spanish in the same step.

1. **Hero rewrite** (P2, P3) and **remove the custom cursor** (P9). Biggest first-impression gain, smallest diff.
2. **Section headings** (P4) and the **type floor / mono / amber cleanup** (P7).
3. **Reorder the home page** with the IGNIS feature section (P1, P10).
4. **Condense Experience** (P5) and **merge the awards** (P6).
5. **Contact simplification** (P8) after the location decision.
6. **Mobile tap targets** and subpage tweaks (§4, §5).

## 9. What to keep

- The flat #070707 palette, hairline borders, chip logo, Inter + JetBrains Mono pairing.
- Real photographs everywhere: nothing stock, nothing invented.
- The IGNIS case study structure, especially the failure-analysis cards and the design-decision table.
- The bilingual toggle and the honest credits (for example, the pyro-circuit credit on IGNIS).
- The skills table layout: grouped, scannable, and the right place for monospace.
