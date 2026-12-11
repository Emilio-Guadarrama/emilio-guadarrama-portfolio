# Emilio Guadarrama — Portfolio

<p align="center">
  <img src="public/og-image.png" alt="Emilio Guadarrama, Electronics and Semiconductor Engineering student, Ignitia Rocket Lab" width="100%">
</p>

Source code for the personal portfolio of **Emilio Guadarrama**, Electronics and Semiconductor Engineering student at Tecnológico de Monterrey, Vice President and Electronics & Avionics Lead of Ignitia Rocket Lab, and lead hardware designer of **IGNIS**, an open-source rocket flight computer flown at LASC 2026. The site covers embedded hardware, PCB design, rocketry, FIRST Robotics and volunteering, in English and Spanish.

**Live site:** https://emilio-guadarrama-portfolio.vercel.app

| | |
|---|---|
| Portfolio (live) | https://emilio-guadarrama-portfolio.vercel.app |
| CV, English (PDF) | https://emilio-guadarrama-portfolio.vercel.app/brand_assets/Resume_English.pdf |
| CV, Español (PDF) | https://emilio-guadarrama-portfolio.vercel.app/brand_assets/Resume_Spanish.pdf |
| GitHub profile | https://github.com/Emilio-Guadarrama |
| LinkedIn | https://www.linkedin.com/in/emilioguadarrama/ |
| Email | emilio.guadarrama@outlook.com |

---

## About this repository

This repository holds the code for the portfolio website. It is separate from my GitHub profile page, which lives in its own repository, [`Emilio-Guadarrama/Emilio-Guadarrama`](https://github.com/Emilio-Guadarrama/Emilio-Guadarrama). That profile README shows my current work and links to the flight-computer repositories. This repository is the portfolio itself: the pages, the translations, and the design system behind the live site.

## Teaching the next generation

From October to December 2026 I taught flight-computer design to the new electronics members of Ignitia Rocket Lab. The lessons were a series of Altium Designer challenges. They used the IGNIS schematics as a reference and my advice, and designed **VEGA v1.3**, a simplified flight computer, on their own. The design is entirely theirs.

VEGA v1.3 uses an ESP32-DevKitC-32E with an RFM95W 915 MHz LoRa radio, a BMP180 barometer, an MPU-6050 IMU, microSD logging, and two opto-isolated pyro channels with continuity sensing. Its firmware runs a 7-state flight sequence, and a remove-before-flight pin is its only arming switch. The unit is assembled, programmed and bench-tested.

<p align="center">
  <img src="public/photos/vega/avionics-bay.jpg" alt="VEGA v1.3 fully assembled in the avionics bay" width="360"><br>
  <sub>VEGA v1.3, fully assembled in the avionics bay</sub>
</p>

Repository: [VEGA-V1.3-FlightComputer](https://github.com/LuisFLara04/VEGA-V1.3-FlightComputer)

## What the portfolio covers

<p align="center">
  <img src="public/photos/ignis/v2-assembled.jpg" alt="IGNIS v2 flight computer, assembled" width="420"><br>
  <sub>IGNIS v2 flight computer, assembled in-house</sub>
</p>

**Home** (`/`), a single scrolling page:
- Hero, about, and experience with Ignitia Rocket Lab and FIRST Robotics Team Daedalus 7102
- Technical skills across hardware and PCB design, embedded systems, lab and test, assembly and manufacturing, and software tools
- Featured projects, achievements, and contact

**Project and volunteering pages:**

| Route | Page |
|---|---|
| `/projects/ignis` | IGNIS Flight Computer: revision history v1 to v5, hardware, failure analysis, and design decisions |
| `/projects/satellite` | LASC 2026 CanSat, Satellite Challenge (9th of 50) |
| `/projects/ignitia` | Ignitia Rocket Lab: team history, launches, and training |
| `/projects/frc` | FIRST Robotics Competition, Team Daedalus 7102 |
| `/projects/wgs` | Water Growth Solutions: smart irrigation system |
| `/volunteering/techo` | TECHO México |
| `/volunteering/fifa-wc` | FIFA World Cup 2026 volunteer |

`/projects/fc-2026` redirects permanently to `/projects/ignis`.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 19 + Vite |
| Routing | React Router |
| Styling | Tailwind CSS (PostCSS) |
| Animation | Framer Motion |
| Internationalization | i18next + react-i18next (EN/ES, language stored in `localStorage`) |
| Icons | lucide-react |
| Hosting | Vercel, auto-deployed from GitHub |

## Local development

Requires a current Node.js LTS release and npm.

```bash
npm install
npm run dev       # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the Vite dev server on port 5173 |
| `npm run build` | Produces the production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint over the project |

## Project structure

```
src/
  components/   Shared UI: Navbar, Footer, Gallery, VideoPlayer, AwardsCarousel, ...
  pages/        One file per route: Home, IGNIS, Ignitia, Satellite, FRC, WGS, TECHO, FIFAWC
  i18n/         en.json and es.json translations, plus the i18next setup
  hooks/        Small shared hooks, such as usePageTitle
public/         Files served as-is: CV PDFs, resized gallery photos, favicon, sitemap, robots.txt
brand_assets/   Source photos, renders, and the design system (colors.md)
vercel.json     Redirects, rewrites for client-side routing, and cache headers
```

## Design system

The visual identity is deliberately plain: a flat near-black background (`#070707`), hard 1px borders, and no gradients, glow, or texture. Amber (`#b89060`) is reserved for competition tags only. JetBrains Mono marks technical labels and Inter is used for body copy. Exact values live in [`brand_assets/colors.md`](brand_assets/colors.md).

## Languages

Every page has English and Spanish versions. The language toggle sits in the navbar and remembers the choice. Technical terms (ESP32-S3, LoRa, MOSFET, UART) and competition names (LASC, ENMICE, FIRST) stay in English in both languages.

## Deployment

The `main` branch deploys to Vercel automatically. Feature branches get preview deployments through pull requests. `vercel.json` handles the old IGNIS URL redirect and client-side routing.

## Related repositories

- [IGNIS v2 flight computer](https://github.com/IgnitiaRocketLab/IGNIS-v2-FlightComputer): the flight hardware flown at LASC 2026
- [IGNIS v5 flight computer](https://github.com/Emilio-Guadarrama/IGNIS-v5-FlightComputer): the redesign for turnkey assembly at JLCPCB
- [VEGA v1.3 flight computer](https://github.com/LuisFLara04/VEGA-V1.3-FlightComputer): a simplified flight computer designed by the new Ignitia electronics members, using the IGNIS schematics as reference
- [GitHub profile](https://github.com/Emilio-Guadarrama/Emilio-Guadarrama): the front page of my GitHub account

## Resumen en español

Código fuente del portafolio personal de **Emilio Guadarrama**, estudiante de Ingeniería en Electrónica y Semiconductores en el Tecnológico de Monterrey, Vicepresidente y Líder de Electrónica y Aviónica de Ignitia Rocket Lab, y diseñador principal de hardware de **IGNIS**, una computadora de vuelo para cohetes de código abierto que voló en LASC 2026. El sitio está en inglés y español, e incluye hardware embebido, diseño de PCB, cohetería, FIRST Robotics y voluntariado.

## Contact

Emilio Guadarrama · emilio.guadarrama@outlook.com · [LinkedIn](https://www.linkedin.com/in/emilioguadarrama/) · [GitHub](https://github.com/Emilio-Guadarrama)

## License

The source code is released under the [MIT License](LICENSE). The MIT grant does not cover the photos, the CV files, or the team's brand assets in `brand_assets/` and `public/`. Ask before reusing those.
