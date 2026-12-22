# Brand Colors & Design System

## Colors

| Token | Hex | Usage |
|---|---|---|
| Background | `#070707` | Page background |
| Card | `#111111` | Card surfaces, elevated elements |
| Border | `#242424` | All borders at rest |
| Divider | `#1a1a1a` | Section dividers, subtle lines |
| Text primary | `#f0f0f0` | Headings, main content |
| Text secondary | `#c8c8c8` | Subheadings, descriptions |
| Text muted | `#8a8a8a` | Labels, metadata, inactive (was #424242; raised to meet 4.5:1 contrast) |
| Accent white | `#d8d8d8` | CTAs, primary interactive elements |
| **Accent amber** | `#b89060` | The only accent: IGNIS, LASC 2026 and Ignitia marks, hero role line, first stat, flight trace, language bars, cursor and media hover |
| Amber bg | `#120e06` | Background behind amber elements |
| Amber border | `#28200e` | Border around amber elements |

## Typography

| Role | Font | Usage |
|---|---|---|
| Body | Inter | All body copy, paragraphs, descriptions |
| Technical | JetBrains Mono | Badges, labels, dates, links, stats, GPIO and hardware tables, code, the contact terminal |

## Rules

1. **No grid, no texture, no noise** — flat #070707 background only
2. **No glow, no blur, no gradients** — hard edges only
3. **Amber rule** — #b89060 is the only accent, used only where the Accent amber row lists it. Not for body text, headings or vertical bars beside headings.
4. **Monospace rule** — JetBrains Mono only where the Technical row lists it. Never on body copy or headings.
5. **Borders** — 1px solid #242424 at rest. Never soft or glowing.
6. **Hover state** — borders go to text muted (#8a8a8a) and text brightens to text primary; photos and media get an amber border.
7. **Images** — real photos, renders and schematics only. If one is missing, ask; never ship a placeholder.
