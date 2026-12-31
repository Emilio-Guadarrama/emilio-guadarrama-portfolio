# Emilio Guadarrama — Portfolio Website Spec
> Full structure, content, and design system for Claude Code

---

## 1. Project Overview

**Owner:** Emilio Guadarrama Gutiérrez  
**Purpose:** Personal portfolio website showcasing electronics engineering, embedded systems, rocketry, and leadership experience.  
**Target:** Internships, competitions, professional network — not actively job-hunting yet, so content can reflect work in progress.

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | React + Vite |
| Styling | Plain CSS (`src/index.css`) and inline styles |
| Animations | Framer Motion |
| Routing | React Router |
| i18n | i18next (EN/ES, persisted in localStorage) |
| Component library | shadcn/ui |
| Deployment | Vercel (auto-deploy from GitHub) |

---

## 3. Design System

### Colors
```
Background:       #070707   (near-pure black)
Card surface:     #111111
Border:           #242424
Dividers:         #1a1a1a

Text primary:     #f0f0f0
Text secondary:   #c8c8c8
Text muted:       #8a8a8a

Accent white:     #d8d8d8   (headings, CTAs, primary interactive elements)
Accent amber:     #b89060   (the only accent; allowed uses are listed in brand_assets/colors.md)
Amber tint bg:    #120e06   (background behind amber-tagged elements)
Amber tint border:#28200e
```

### Typography
```
Body font:        Inter
Technical font:   JetBrains Mono
  → Used for: badges, labels, GPIO tables, code snippets, monospace details
```

### Rules
- **No background grid or texture** — flat black only
- **No glow, no blur, no gradients** — hard edges only
- **Borders:** 1px solid #242424 at rest, #2a2a2a on hover
- **Amber rule:** `#b89060` is the only accent, used only where `brand_assets/colors.md` lists it. Everything else is white-on-black.
- **Monospace only on technical content** — body copy uses Inter

---

## 4. Global Elements

### Navbar
- Logo: `EG` — links to `/`
- Nav links: About · Experience · Contact · Projects (dropdown) · Volunteering (dropdown)
- Language toggle: `EN / ES` — remembers preference in localStorage
- CTA button: `Download CV` — dropdown with English and Spanish PDFs

### Footer
- Name + role
- Email · GitHub · LinkedIn
- Copyright line

---

## 5. Site Map

```
/ ................................ Home (single-page scroll)
/projects/ignis ................. IGNIS Flight Computer (flagship)
/projects/fc-2026 ............... redirects to /projects/ignis (old URL)
/projects/satellite ............. LASC 2026 CanSat — Satellite Challenge
/projects/ignitia ............... Ignitia Rocket Lab hub
/projects/frc ................... FIRST Robotics Competition
/volunteering/techo ............. TECHO México
/volunteering/fifa-wc ........... FIFA World Cup 2026™ volunteer
```

---

## 6. Page Content

> Source of truth for degree, experience, projects, skills and awards: Emilio's CV
> (`brand_assets/Emilio_Guadarrama_Electronics_Semiconductor_CV_EN.pdf`). Hardware tables come from the public IGNIS repos.
> Exception: LASC 2026 results were corrected by Emilio (Oct 2026), and the Rocket Challenge ranking again on 9 Dec 2026: 9th of 45 (the IGNIS-1 poster and the first correction said 25); Rocket Challenge 1 km: 9th of 45;
> Satellite Challenge CanSat: 9th of 24 in the PocketQube/CanSat category (13th of 49 entries overall; source: official LASC 2026 Satellite scoreboard, mission 217).

---

### 6.1 Home `/`

#### Hero
Shortened Dec 2026 so that phones show hardware on the first screen.

- **Name:** Emilio Guadarrama — the main heading (largest text on the page). Use "Emilio Guadarrama" everywhere on the site (no second surname).
- **Headline:** "I design, build and fly rocket flight computers."
- **Role line (amber):** EN "Electronics and Semiconductor Engineering student at Tec de Monterrey." · ES "Estudiante de Ingeniería en Electrónica y Semiconductores en el Tec de Monterrey."
- **Description (secondary text color):** EN "Lead designer of IGNIS, the primary flight computer on our rocket at LASC 2026." · ES "Diseñador principal de IGNIS, la computadora de vuelo principal de nuestro cohete en LASC 2026."
- **Internship line:** "Open to embedded hardware and PCB design internships"
- **Buttons:** Download CV · See the IGNIS case study. At 768 px and below they sit side by side and the second reads "See IGNIS" / "Ver IGNIS".
- **Links:** Email · LinkedIn · GitHub
- **Portrait:** `brand_assets/photos/hero/photo.png` (served as `/photos/hero-studio.jpg`): beside the text on desktop, small and round beside the name on phones.
- **Phones only:** a full-width photo of Emilio integrating the avionics bay under the links, `/photos/lasc/avionics-bay.jpg`, cropped 4:3 (up to 500 px wide, the lighter `avionics-bay-phone.jpg`). It appears only here on the home page: Experience shows the five v2.2 boards, and the photo strip shows the FIL talk in its place.

#### Stats Bar
| Value | Label |
|---|---|
| IGNIS | Flight computer flown at LASC 2026 (amber) |
| 9th / 45 | LASC 2026 Rocket Challenge · 1 km |
| 9th / 24 | LASC 2026 Satellite Challenge, PocketQube/CanSat category |
| v1 → v5 | IGNIS hardware revisions |

#### About
- **Bio:** "I'm an Electronics and Semiconductor Engineering student at Tecnológico de Monterrey. I design, build and fly rocket flight computers, from multilayer PCB design to lab bring-up, flight testing and failure analysis. Before university I spent three seasons in FIRST Robotics, going from technician to Mechanical Lead."
- **Education:** Tecnológico de Monterrey, Campus Guadalajara · B.S. Electronics and Semiconductor Engineering · Aug 2025 – Jun 2029 (expected)
- **Languages:** Spanish (Native) · English (C1 — TOEFL iBT 99) · German (Elementary)

#### Technical Skills
| Group | Skills |
|---|---|
| Hardware & PCB | Altium Designer · Schematic capture · 4-layer PCB layout · RF layout · Power distribution · BOM management |
| Embedded | ESP32-S3 · C/C++ · Arduino · SPI · I2C · UART · USB · LoRa (RFM95W/SX1276) · GNSS · Sensor integration |
| Lab & Test | Oscilloscope · Signal generator · Bench power supply · Multimeter · Board bring-up · Failure analysis |
| Assembly & Manufacturing | DFM for turnkey SMT (JLCPCB/LCSC) · Stencil printing · Reflow oven · Soldering & hot-air rework |
| Software & Tools | KiCad · LTspice · NI Multisim · Verilog · Python (pandas, PySide6) · Git / GitHub |

#### Experience (grouped by organization, LinkedIn-style)
**Ignitia Rocket Lab** · Tecnológico de Monterrey · Aug 2025 – Feb 2027 (Emilio leaves the team in Feb 2027) · Zapopan, Jalisco
| Period | Role |
|---|---|
| Jan 2026 – Feb 2027 | Vice President & Electronics & Avionics Lead — 30-member team, leads the 9-member electronics & avionics area; IGNIS lead hardware designer; LASC 2026 (9th/45 Rocket Challenge 1 km, CanSat Mission Leader 9th/50); v5 DFM; trained the new generation's electronics members until they designed VEGA v1.3 themselves; presented at FIL Guadalajara 2026 |
| Aug 2025 – Dec 2025 | Electronics & Avionics Division Member — ENMICE 2025 |

**FIRST Robotics Competition** · Team Daedalus 7102 · Jan 2023 – May 2025 · Zapopan, Jalisco
| Season | Role |
|---|---|
| 2025 | Mechanical Lead & Mentor |
| 2024 | Mechanical Lead |
| 2023 | Robotics Technician |

> Each role may show one photo (desktop only). Phones show each role's last two bullets. TECMUN was removed (not relevant to engineering).
> Technical Skills is a compact list: one row per group with the skills as chips.
> Home order: hero, stats, IGNIS, Technical Skills, More projects, Experience (changed Dec 2026 so phones reach the skills sooner).
> Phones: More projects entries are a small photo beside the name; Certifications and academics starts collapsed. Languages have no level bars. The contact form opens from a "Send a message" button, with the contact links showing. The photo strip's pause button is a small see-through icon, with no box, in its bottom-right corner.

#### Featured Projects Grid
| Project | Tag | Link |
|---|---|---|
| IGNIS Flight Computer | LASC 2026 · Flown | `/projects/ignis` |
| LASC 2026 CanSat | LASC 2026 · 9th of 24 | `/projects/satellite` |
| Ignitia Rocket Lab | Rocketry | `/projects/ignitia` |
| FIRST Robotics — Team Daedalus | Robotics | `/projects/frc` |
| TECHO México | Volunteering | `/volunteering/techo` |

> IGNIS is the featured/large card. All others are standard size.

#### Achievements (Emilio's own — team awards from before Aug 2025 live only on the Ignitia timeline)
- LASC 2026 — 9th of 45, Rocket Challenge (1 km category) · 9th of 24, Satellite Challenge PocketQube/CanSat category (CanSat Mission Leader)
- FIRST World Championship qualifier — Hermosillo Regional winner, 2024
- ENMICE 2025 — 2nd place, project presentation (WIRIKUTA 1.1 test bench) + Honorary Recognition for Team Conduct
- Tec de Monterrey Engineering Expo 2025 — 1st place, Physical Prototype (Ignitia Rocket Lab)
- TOEFL iBT — Score 99 · C1 CEFR · ETS · April 2025
- Advanced Robotics Course — Asociación de Robótica Aplicada y Ciencias de la Tecnología (UNAM) · July 2024 · 45 h · Final grade 10/10
- Honorable Mention — Bicultural High School · GPA 96/100 · Tec de Monterrey · May 2025

#### Contact
- Email: emilio@emilioguadarrama.com
- GitHub: https://github.com/Emilio-Guadarrama
- LinkedIn: https://www.linkedin.com/in/emilioguadarrama/
- Location: Monterrey, Nuevo León, Mexico

---

### 6.2 IGNIS Flight Computer `/projects/ignis`

Structured like the CV's technical portfolio: one revision timeline for v1–v5, with
**v2 / v2.2** (the flight hardware) and **v5** (the manufacturing redesign) as the two main sections.

#### Hero
- **Title:** IGNIS Flight Computer
- **Subtitle:** Open-source rocket flight computer · Ignitia Rocket Lab · 2025 – Present
- **Tags:** IGNIS · LASC 2026 (amber) · Avionics · Open source
- **Status:** v2.2 flown at LASC 2026 · v5 redesigned for turnkey assembly
- **Intro:** "Custom flight computer for student rocketry: it senses the flight, detects apogee in real time, fires the recovery charges, streams LoRa telemetry and logs every sample. Each revision was driven by findings from the one before it."
- **Role:** Lead hardware designer — architecture, schematics, 4-layer PCB layout in Altium Designer, RF and power design, sourcing, bring-up and lab debugging.
- **Pyro circuit / co-developer:** Javier Aristóteles Prieto Flores

#### Revision Timeline
| Rev | Status |
|---|---|
| v1 | Fabricated; too large for the rocket, redesigned before assembly |
| v2 | First assembled; bring-up found schematic errors |
| v2.2 | Corrected revision; primary flight computer at LASC 2026 |
| v3 | Incremental update; never fabricated |
| v4 | Two units built; halted by part availability and a USB-C net error |
| v5 | Sourcing-first, all-SMD, turnkey; Ø75 mm board (2027) |

#### v2 / v2.2 — Flight hardware
Hardware (from the IGNIS v2 repo):
| Block | Component |
|---|---|
| MCU | ESP32-S3-WROOM-1-N8R8 |
| RF telemetry | RFM95W — 915 MHz LoRa — SMA antenna |
| Barometer | BMP180 |
| IMU | MPU-6050 (6-DOF) |
| GPS | Adafruit Ultimate GPS breakout |
| Storage | MicroSD — SPI |
| Power | Dual AMS1117 · VBAT → 5 V → 3.3 V |
| Pyro | 2-channel MOSFET deployment |
| PCB | 4-layer · Altium Designer · JLCPCB fab · assembled in-house |

v2 → v2.2 changes (from Emilio's notes):
- Removed the SHT40 — humidity wasn't useful for avionics; temperature already comes from the barometer.
- Corrected the barometer configuration on the I²C bus after finding how one of its interface pins had been handled in v2.
- Fixed the footprint of the addressable RGB LEDs, which didn't match the real part.
- Added hardware continuity LEDs to both recovery channels for an immediate visual check on the board.

Build & test: assembled in-house (laser-cut stencil, reflow, rework); bench-tested the pyro channels with the IMU and barometer; command-tested the pyro system.

Flight at LASC 2026 (Brazil): primary flight computer. Flight logs analyzed with Python/pandas:
- 188 ms from apogee to the deployment command, measured on one test flight (74 m apogee, August 2026), not at LASC
- 40.2% telemetry packet loss on the same test flight before LASC, not at LASC; its cause is not confirmed. It led to a dual-antenna ground station

#### Failure analysis (from bench and flight logs)
| Symptom | Root cause | Fix |
|---|---|---|
| Barometer read 497 hPa instead of ~830 hPa | Floating chip-select pin | Fixed in v2.2; v5 defines every strap pin |
| IMU invalid for 12,970 log rows while the barometer on the same I²C bus kept working | Suspected: floating address pin, after impact | Address pin defined in the v5 design |
| False liftoff in testing — hand movement triggered "boost" | 40 ms debounce | 250 ms debounce plus a 30 m minimum-altitude interlock before any deployment |

#### v5 — Designed for manufacturing
Hardware (from the IGNIS v5 repo):
| Block | Component |
|---|---|
| MCU | ESP32-S3-WROOM-1-N16R8 · 16 MB flash / 8 MB PSRAM |
| RF telemetry | RFM95W · 915 MHz LoRa · SMA antenna port |
| GNSS | u-blox SAM-M10Q · integrated patch antenna |
| IMU | LSM6DSV32X · 6-DOF · ±32 g / ±4000 dps |
| Barometer | Infineon DPS368 (BMP280 drop-in compatible) |
| Storage | MicroSD · SPI · card detect |
| Power | Dual AMS1117 · VBAT → 5 V → 3.3 V · battery voltage monitoring |
| USB | USB-C 2.0 · ESD protected · native USB programming |
| Pyro | 2 channels, optically isolated MOSFET deployment with continuity sensing |
| PCB | 4-layer · Ø75 mm circular · JLCPCB fabrication and assembly |

- Redesigned for turnkey SMT assembly at JLCPCB (109 parts, 40 BOM lines) after component-availability problems on v4.
- Stock and lifecycle checked before layout; standardized 0603/0805 passives; alternate parts for the IMU and barometer.
- 37 of 40 BOM lines also stocked by a Mexican distributor for local repair.
- Mounted across the airframe instead of along it, shortening the avionics bay to fit the team's smallest rocket.
- Status (31 Dec 2026, from Emilio): schematic and parts list done, PCB layout in progress. There are no fabrication files yet, so do not call it production-ready.

#### Platform hardware (all revisions)
4-layer stackup with a dedicated ground reference for the RF microstrip · via-fenced RF keepout · via-in-pad MCU thermal pad · opto-isolated MOSFET pyro drivers with continuity sensing · USB-C with ESD protection.

#### Firmware & ground segment
- Firmware requirements defined by Emilio (C++), validated through bench and flight testing: 8-state flight state machine, barometric apogee detection, safety interlocks, LoRa telemetry, SD logging.
- Ground station: Python/PySide6 with live charts, CSV logging and dual-antenna diversity receivers.

#### Key design decisions
| Decision | Reason |
|---|---|
| ESP32-S3 as MCU | Native USB (no USB-UART bridge), dual-core LX7 at 240 MHz, octal PSRAM for flight logging |
| Dual AMS1117 instead of XL4005 buck | XL4005 not available in Mexico; thermal analysis: 0.95 W on the 5 V stage, 0.68 W on 3.3 V — acceptable for a short flight |
| LoRa 915 MHz | Long range, low power, license-free band in Latin America |

#### Tools
Altium Designer · ESP32-S3 · RFM95W LoRa · u-blox GNSS · C/C++ · Python · JLCPCB / LCSC

#### Links
- github.com/IgnitiaRocketLab/IGNIS-v2-FlightComputer
- github.com/Emilio-Guadarrama/IGNIS-v5-FlightComputer
- LASC 2026 — latinamericanspacechallenge.com

---

### 6.3 LASC 2026 CanSat `/projects/satellite`

#### Hero
- **Title:** LASC 2026 CanSat — Satellite Challenge
- **Role:** Mission Leader · Ignitia Rocket Lab · 2026
- **Result:** 9th of 24 entries (PocketQube/CanSat category)
- **Image:** CanSat mission patch
- **Tag:** LASC 2026

#### Overview
- Led the team's CanSat mission, providing technical direction and supervision.
- The avionics are a simplified derivative of IGNIS, with added sensors that measure the vibration environment affecting the rocket's flight, LoRa telemetry and independent parachute recovery.
- Mass ~300 g · budget ~$800 USD
- **Competition:** LASC 2026 — Latin American Space Challenge · Brazil · September 2026
- **Tools:** ESP32 · RFM95W LoRa · Environmental and vibration sensors · Python
- Links: `/projects/ignis` · `/projects/ignitia`

---

### 6.3b MAGNIS v1 Ground Station `/projects/magnis`

Source: github.com/Emilio-Guadarrama/MAGNIS-v1-GroundStation (README, schematic, layout).

- Role: Lead designer, Ignitia Rocket Lab. Ground station for IGNIS and the CanSat.
- Status: finished, not yet fully tested in the field (confirmed by Emilio, 22 Dec 2026). The board photo shows it before assembly.
- Dual antenna: R1 (J1) 10 dBi omni tilted toward apogee; R2 (J3) 13 dBi Yagi-Uda aimed by hand. Same link profile; one copy per sequence number (best RSSI); counts which radio received it.
- Hardware: ESP32-DevKitC V4, 2 x RFM95W 915 MHz, Adafruit Ultimate GPS, microSD, 3 x WS2812B, buzzer, I2C header, 2-layer 100 x 100 mm.
- Media: cleaned board photo, 3D renders, copper layers, schematic (`public/photos/magnis/`).

---

### 6.3c SPECULA-1 FMCW Radar `/projects/radar`

Source: github.com/Emilio-Guadarrama/fmcw-radar-5g8 (README, charter, decisions, requirements, simulation).

- Listed on Home and last in the Projects menu.
- Emilio leads; Sofia Pacheco is credited as a contributor.
- Learning project, in design: no hardware built; every number is a target or a simulation result. Gate 0 pending approval.
- 5.8 GHz FMCW: ADF4159 PLL + VCO, ESP32-S3 capture, Python range processing. Radiated design case 5.730-5.845 GHz.
- Nothing is transmitted; first tests use cables and a dummy load.
- Media (`public/photos/radar/`): two screenshots of the live display (simulated data) and the three Gate 0 simulation plots, re-drawn in the site colors from the same code and seed.

---

### 6.4 Ignitia Rocket Lab `/projects/ignitia`

Divided into clear sections, with jump links under the hero.

#### Hero
- **Title:** Ignitia Rocket Lab
- **Subtitle:** Tecnológico de Monterrey · Campus Guadalajara
- **Tagline:** Pasión con Impacto
- **Emilio's role:** Vice President & Electronics & Avionics Lead — 30-member team; leads the 9-member electronics & avionics area and trains new members on flight-computer design and assembly
- **Image:** IGNIS v2 silkscreen (Ignitia Rocket Lab · Pasión con Impacto)
- **Links:** Website https://ignitia.space · Instagram https://www.instagram.com/ignitia.rocketlab · LinkedIn https://www.linkedin.com/company/ignitia-rocket-lab · GitHub https://github.com/Ignitia-Rocket-Lab (phones: only the website at the top; the other three at the end of the page)

#### LASC 2026 · Brazil
- Rocket Challenge, 1 km category: **9th of 45** (IGNIS 1, IGNIS v2.2 as primary flight computer)
- Satellite Challenge, PocketQube/CanSat category: **9th of 24**
- Main media: the ignition and launch video, then Emilio's final avionics-bay integration photo
- Mission patches: IGNIS-1 (Rocket Challenge) and CanSat (Satellite Challenge)
- Links: IGNIS page · CanSat page · LASC website https://www.lasc.space/

#### ENMICE 2025
- WATI I launch (129 m) · WIRIKUTA 1.1 test bench
- 2nd place project presentation · Honorary Recognition for Team Conduct

#### Test flights and launch days
- WATI I Qualification Mission · Oct 2025 · first successful launch · 124 m apogee
- Launch-day photos, including IGNIS 1 after a test flight with a failed recovery

#### Training the new generation (VEGA v1.3) — added Dec 2026
- Third-generation recruitment challenge (Oct–Dec 2026). Emilio taught flight-computer design to the new electronics members as a series of Altium Designer challenges, until they designed VEGA v1.3, a simplified flight computer, themselves, using the IGNIS schematics as reference and his advice. The design is entirely theirs.
- Rows: Method · Hardware (ESP32-DevKitC-32E, RFM95W 915 MHz, BMP180, MPU-6050, microSD, 2 opto-isolated pyro channels with continuity sensing) · Firmware (7-state flight sequence, remove-before-flight pin as the only arming switch) · Status (assembled, programmed and bench-tested) · Flights (added 11 Dec 2026, from Emilio: four flights on 10 Dec 2026; two of the rockets were lost, so only two flights returned data. The parachute did not deploy on any flight: mechanical failures on the first three, an electronics failure on the fourth (source: VEGA v1.3 README). Recovered logs, `VEGA_0012.csv` and `VEGA_0009.csv`, logged at about 50 Hz and reach 603 m and 372 m AGL; the 603 m log ends near apogee with no pyro firing recorded. Corrected 31 Dec 2026: `VEGA_0009.csv` shows the computer firing a pyro channel at apogee; its 418 m reading is a jump of a few samples just after firing, not altitude. No log shows ignition on all four flights, so the site does not claim it).
- Link: github.com/LuisFLara04/VEGA-V1.3-FlightComputer. The new members are not named (no-roster rule).
- Gallery (carousel, added 11 Dec 2026, files in `public/photos/vega/`, originals in `brand_assets/photos/vega/`): fully assembled in the avionics bay · powered on the bench · bare board top · bare board bottom (cropped so the silkscreen names are not shown) · board in the soldering holder · reflow oven · 8 s lab video with the unit hoisted on a cord (caption is a neutral description; confirm what the test was).

#### Photos added 12 Dec 2026
- Chosen by Emilio. Served from `public/photos/lasc/` and `public/photos/ignitia/`; all are in the home photo strip.
- Home strip: `lasc/integration` removed; added the v2.2 main, v5 power, v5 pyro and MAGNIS v1 schematics.
- IGNIS page, v5 section: all seven v5 schematic sheets plus the MAGNIS v1 ground station sheet (rendered from the `IGNIS-v5-FlightComputer` and `MAGNIS-v1-GroundStation` repos).
- LASC gallery: team at the stand, IGNIS 1 parts on display, holding IGNIS 1, carrying IGNIS 1, signed fin.
- Test flights gallery: launch tower, field preparation. FIL section: WATAKAME IA at the Tec stand. Team history: team with WATAKAME IA and IGNIS 1.

#### Emilio's phone photos and videos, added 14 Dec 2026
- Photo originals in `brand_assets/photos/Ignitia General/Dec 2026 uploads/`; videos re-encoded to H.264 without metadata (the two bench/prep clips have no audio). Not in the home photo strip.
- Ignitia: LASC (team with flag, exhibition hall, remove-before-flight nose, prep-area video), ENMICE 2025 (WATI I on the platform, exhibition, static test video), test flights (tent assembly, field bench, three flight videos, static test on grass), FIL (three more photos; now a carousel).
- IGNIS page, v2 section: five v2.2 boards, v2 held on the bench, v2 powered (video), v2.2 next to v4, ground station antenna.
- Left out: repeated or near-repeated shots, a second shot of the silver rocket on the ground, an altimeter close-up, a second reflow-oven photo, a weak WATI I close-up, an Instagram story screenshot.
- Pending: a 152.78 mm board render and unrouted Altium layout; revision not confirmed.

#### Photos from the team's GitHub, added 14 Dec 2026
- Source: `Ignitia-Rocket-Lab/.github` → `profile/assets/`. Originals copied to `brand_assets/photos/Ignitia General/GitHub org/`. Not in the home photo strip.
- LASC: rocket on the launch rail. ENMICE: team in the field, WIRIKUTA test bench. Test flights: WATI II on the rail. FIL: team members at the stand. Team history: 2022, 2023 and 2024 team photos, captioned by year only (the event of each is not confirmed).

#### FIL Guadalajara 2026 — added Dec 2026
- The whole team presented everything it did to get to LASC 2026 at the Tec de Monterrey stand. Emilio, as Vice President and Electronics & Avionics Lead, presented the electronics and avionics. Two photos of him speaking (`photos/Ignitia General/FIL 2026 talk 1/2.jpg`, served from `public/photos/ignitia/fil-talk-*.jpg`). The slides are not shown.

#### Other activities
- Engineering Expo TEC 2025 — 1st place Physical Prototype
- FIL Guadalajara 2025 — scientific outreach exhibition

#### Team history (timeline)
| Year | Event | Details |
|---|---|---|
| 2022 | AKIRA II Validation Mission | 1,000m apogee · flight stability, recovery, and onboard electronics validation |
| 2023 | Watakame I Launch | Team milestone |
| 2023 | Spaceport America Cup | WATAKAME I · First Mexican team to complete full mission profile · Rank 79 |
| 2023–2024 | ENMICE | WATAKAME IA · 5,000m apogee design · Technical Excellence Award |
| Oct 2025 | WATI I Qualification Mission | First successful launch · 124m apogee · avionics, ignition, recovery validated |
| 2025 | ENMICE 2025 | WATI I launch (129m) · WIRIKUTA 1.1 test bench · 2nd place presentation · Honorary Recognition for Team Conduct |
| 2025 | Engineering Expo TEC | 1st place Physical Prototype |
| 2025 | FIL Guadalajara | Scientific outreach exhibition |
| Sep 2026 | LASC 2026 · Brazil | IGNIS v2.2 flown as primary flight computer · Rocket Challenge 1 km: 9th of 45 · Satellite Challenge CanSat: 9th of 24 |
| Oct–Dec 2026 | Third-generation recruitment challenge | Emilio trained the new electronics members, who designed VEGA v1.3 on their own |
| 10 Dec 2026 | VEGA v1.3 first flights | Four flights; two returned flight data |
| Dec 2026 | FIL Guadalajara 2026 | The whole team presented the road to LASC 2026 at the Tec de Monterrey stand; Emilio presented the electronics and avionics |

> No team roster: other members are not listed on the site.

---

### 6.5 FIRST Robotics `/projects/frc`

#### Hero
- **Title:** FIRST Robotics Competition
- **Team:** Team Daedalus (7102)
- **Period:** Jan 2023 – May 2025
- **Location:** Zapopan, Jalisco

#### Season Timeline
| Season | Game | Role | Highlights |
|---|---|---|---|
| 2023 | Charged Up | Robotics Technician | Drive team, scouting and mechanical maintenance |
| 2024 | Crescendo | Mechanical Lead | Led manufacturing and was on the drive team · Won the Hermosillo Regional · Qualified for the FIRST World Championship in Houston |
| 2025 | Reefscape | Mechanical Lead & Mentor | Led the team's manufacturing and mentored new members through the Monterrey and León Regionals |

#### Key Achievement Callout
- FIRST World Championship Houston 2024 — qualified by winning the Hermosillo Regional

#### Photo gallery
One group per season (see §8).

---

### 6.7 TECHO México `/volunteering/techo`

#### Hero
- **Title:** TECHO México
- **Role progression:** Volunteer → Crew Co-Leader → Crew Leader → Area Monitor
- **Period:** Aug 2024 – Present
- **Location:** Jalisco, Mexico

#### Construction History
| Date | Role | Location |
|---|---|---|
| Aug 2024 | Volunteer | Comunidad Indígena Sergio Barrios, Tlajomulco |
| Sep 2025 | Crew Co-Leader | Comunidad Indígena Sergio Barrios, Tlajomulco |
| Oct 2025 | Crew Leader | Comunidad de Jauja, Tonalá |
| Dec 2025 | Crew Leader | Lomas del Refugio |
| Sep 2026 | Area Monitor — supervised the crews in the area | Lomas del Refugio |

#### Description
"Built emergency housing alongside families in vulnerable communities across Jalisco, first as a volunteer and later leading crews and monitoring the crews of a whole area."

#### Photo gallery
One group per build (see §8).

---

### 6.8 FIFA World Cup 2026™ `/volunteering/fifa-wc`

- **Role:** Pre-Match Ceremony Cast Volunteer
- **Functional area:** Ceremonies
- **Venue:** Guadalajara Stadium (Estadio Akron), Guadalajara
- **Dates:** June 11 – July 19, 2026 — the first 48-team FIFA World Cup™
- **Source:** FIFA Volunteer Certificate and Letter of Recommendation (not published on the site)

---

## 7. Bilingual Content Notes

- Language toggle: EN / ES — persisted in localStorage
- All page content needs EN and ES versions
- Technical terms (ESP32-S3, LoRa, MOSFET, etc.) stay in English in both languages
- Competition names (LASC, ENMICE, FIRST) stay in English in both languages
- Amber-tagged labels (IGNIS, LASC 2026) stay in English in both languages
- Spanish degree name: Ingeniería en Electrónica y Semiconductores

---

## 8. Assets Reference

Originals live in `brand_assets/photos/`. The site serves resized copies from
`public/photos/<section>/` (long edge ≤ 1600 px, EXIF stripped).

| Folder | Used In |
|---|---|
| `photos/hero/photo.png` | Home hero |
| `photos/fc2026/V1/` | IGNIS timeline — v1 |
| `photos/fc2026/V2 and 2V2/` | IGNIS v2 / v2.2 section — board, renders, layers, reflow, bench videos |
| `photos/fc2026/V4/` | IGNIS timeline — v4 |
| `photos/fc2026/WhatsApp … 8.14.03 PM.jpeg` | IGNIS — silkscreen detail |
| `photos/LASC 2026/` | IGNIS flight section, Satellite page, Ignitia gallery |
| `photos/ENMICE 2025/`, `photos/Ignitia General/` | Ignitia gallery |
| `photos/FRC/1`, `2 championship`, `3` | FRC gallery — 2023, 2024, 2025 seasons |
| `photos/volunteering/Techo/*` | TECHO gallery, one group per build |
| `photos/volunteering/FIFA World Cup 2026/` | FIFA page |
| `Emilio_Guadarrama_Electronics_Semiconductor_CV_EN.pdf`, `Emilio_Guadarrama_Electronica_Semiconductores_CV_ES.pdf` | Download CV dropdown (served from `public/brand_assets/`) |

---

## 9. Pending Assets

- [x] Spanish CV with the new degree (the served ES and EN CVs match brand_assets/CV_2027/, updated 25 Dec 2026)
- [x] ATS CVs: the text lives in `scripts/make-ats-cv.mjs`; run `node scripts/make-ats-cv.mjs` to remake both PDFs
- [ ] IGNIS v5 render or photo
- [x] Ignitia Rocket Lab LinkedIn URL (added 14 Dec 2026)
- [x] FIL talk year: 2026, confirmed by Emilio (the 2025 FIL exhibition entry is kept)
- [ ] Engineering Expo (Dec 2026): poster only, no event name, date or result known. Not added to the site yet
- [ ] VEGA first flights (10 Dec 2026): result is on the site (Flights row and Ignitia timeline). Still to add: launch photos
- [ ] Decide whether to name the new members who designed VEGA (currently not named)

---

## 10. Contact Info (reference)

| Channel | Value |
|---|---|
| Email | emilio@emilioguadarrama.com |
| GitHub | https://github.com/Emilio-Guadarrama |
| LinkedIn | https://www.linkedin.com/in/emilioguadarrama/ |
| Location | Monterrey, Nuevo León, Mexico |
| Phone | +52 (477) 873 2813 |
