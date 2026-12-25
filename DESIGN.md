# DESIGN.md: emilioguadarrama.com

Short record of the design as built. `brand_assets/colors.md` holds the color values.

## Audience and job
Recruiters and engineers checking whether Emilio can design real flight hardware.
IGNIS is the proof, so it gets the most space. Everything else supports it.

## Color (dark only, flat)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#070707` | Page |
| `--card` | `#111111` | Media frames, tables, form |
| `--border` | `#242424` | Rules and frames |
| `--divider` | `#1a1a1a` | Section lines |
| `--text-primary` | `#f0f0f0` | Headings, key copy |
| `--text-secondary` | `#c8c8c8` | Body |
| `--text-muted` | `#8a8a8a` | Metadata |
| `--amber` | `#b89060` | The only accent: competition and Ignitia marks, hero role line, first stat, flight trace, cursor hover, language bars |

No gradients, glow, blur or background texture.

## Type
- Inter: headings and body. Display 76px max, section headings 28 to 36px.
- JetBrains Mono: dates, labels, links, stats, hardware tables, the contact terminal.
- Nothing on a page is smaller than 12px. Both fonts are served from `public/fonts/`.

## Shape and space
- 1px borders, radius 4px (8px for the terminal and menus).
- 1100px column, 24px gutters, 64 to 88px between sections.
- Lists (awards, education) sit open, separated by top rules. Frames are for media, tables, the form and the failure log.
- Projects lead with a wide real photo. A project without one is a full-width text row.
- Volunteering is secondary: smaller heading, a small thumbnail beside the text.
- Awards sit on a `--card` band so the page reads in blocks.
- Experience is one raised panel (`--divider` surface), roles on a timeline under each organization's logo, photos beside the text (under it on phones).
- The home failure analysis is a plain three-row table. No mock window or dashboard chrome around it.
- No vertical accent bars beside headings or the intro.
- Long pages (IGNIS, Ignitia) have a section bar that stays under the navbar.
- Every project and volunteering page ends with the next page in its list, then contact and CV.

## Signature elements (do not swap without asking)
Crosshair cursor, terminal contact form, draggable photo strip, amber accent.

## Imagery
Real photos, renders and schematics only.

## Motion
Framer Motion entrance fades, once. `prefers-reduced-motion` is respected.

## Languages
English and Spanish from `src/i18n/`. Part names, LASC, ENMICE, FIRST and IGNIS stay in English.
