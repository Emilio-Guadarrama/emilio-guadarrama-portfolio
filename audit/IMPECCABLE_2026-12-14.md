# Impeccable audit and critique, 14 Dec 2026

⚠️ DEGRADED: single-context (no subagents were used; one pass did both the design review and the detector check).

Scope: every route at 1440×900 and 390×844, source detector plus rendered detector.

## Audit score: 13/20

| Dimension | Score | Key finding |
|---|---|---|
| Accessibility | 3/4 | Inactive carousel labels at 4.1:1 and 10px |
| Performance | 3/4 | One 583 kB JS bundle (183 kB gzip); most images have no width/height |
| Theming | 2/4 | Tokens exist, many hex values are still typed by hand in JSX |
| Responsive | 3/4 | No sideways scroll; MAGNIS render unreadable on the home card |
| Implementation integrity | 2/4 | Same bordered card and mono tag repeated for every kind of content |

Source detector: 0 findings. Rendered detector: small text, low contrast, long lines, one-word last lines, Inter flagged as overused (kept on purpose).

## Critique score: 24/32 (heuristics 7 and 10 not applicable to a portfolio)

| # | Heuristic | Score |
|---|---|---|
| 1 | Visibility of system status | 3 |
| 2 | Match with the real world | 4 |
| 3 | User control and freedom | 3 |
| 4 | Consistency and standards | 3 |
| 5 | Error prevention | 3 |
| 6 | Recognition over recall | 3 |
| 8 | Aesthetic and minimalist design | 2 |
| 9 | Error recovery | 3 |

The content is specific to you (flight log, failure analysis, board photos). The frame around it is what looks generic: boxes and tags.

## Findings by priority

### P1
1. IGNIS does not dominate: every section after it is a set of equal bordered boxes.
2. "Download CV" appears twice on the first desktop screen.
3. MAGNIS board render is shown at 112px on the home page.

### P2
4. Vertical accent bars on every heading, the intro, the FRC result and an IGNIS note.
5. Water Growth Solutions sits alone and centered under a two-column grid.
6. Mono tags above page titles and sections repeat what the title already says.
7. The team area is named three ways (electronics, avionics; member, person).
8. Carousel labels: 4.1:1 contrast and 10px text.
9. Body lines reach about 90 characters on IGNIS, MAGNIS and Ignitia.

### P3
10. Single words left alone on the last line.
11. "Pause photos" (30px) and "Show the data" (20px) are short tap targets.
12. `★` characters used as icons.

### Not changed, for you to decide
- `emilio_portfolio_spec.md` says the CanSat placed "9th/50"; the site and your CV say 9th of 24. The site was left as is.
- The 583 kB JS bundle and hand-typed hex values are code cleanup outside a light visual pass.
