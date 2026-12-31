// Makes the two plain CVs for applicant tracking systems (EN and ES) from the text below:
// `node scripts/make-ats-cv.mjs`. It writes them to brand_assets/ and public/brand_assets/.
// The designed CVs are made in Canva, not here.
//
// Single column, standard headings and real text, so the systems can read them.
// It stops with an error if a CV does not fit on one page.
//
// It uses the installed Chrome; set CHROME_PATH to use another one.
import { copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const repo = (path) => `<a href="https://github.com/${path}">github.com/${path}</a>`
const contact = (city) => `${city} | +52 477 873 2813 | <a href="mailto:emilio@emilioguadarrama.com">emilio@emilioguadarrama.com</a><br>
  <a href="https://emilioguadarrama.com">emilioguadarrama.com</a> | <a href="https://www.linkedin.com/in/emilioguadarrama/">linkedin.com/in/emilioguadarrama</a> | <a href="https://github.com/Emilio-Guadarrama">github.com/Emilio-Guadarrama</a>`

const CVS = [
  {
    lang: 'en',
    file: 'Emilio_Guadarrama_Electronics_Semiconductor_CV_ATS_EN.pdf',
    title: 'Emilio Guadarrama - Electronics and Semiconductor Engineering CV',
    role: 'Electronics and Semiconductor Engineering Student | Expected graduation: June 2029',
    contact: contact('Monterrey, Nuevo León, Mexico'),
    summary: 'Seeking an internship in embedded hardware or PCB design. Lead designer of IGNIS, an open-source rocket flight computer flown at LASC 2026, from schematics and 4-layer layout to bring-up, flight-data analysis and design for manufacturing.',
    sections: [
      ['Education', [
        { head: 'B.S. in Electronics and Semiconductor Engineering', tail: 'Aug 2025 - Jun 2029 (expected)' },
        { line: 'Tecnológico de Monterrey, Campus Guadalajara (Campus Monterrey from Feb 2027)' },
      ]],
      ['Experience', [
        { head: 'Vice President & Avionics/Electronics Lead, Ignitia Rocket Lab', tail: 'Jan 2026 - Feb 2027' },
        { head: 'Electronics & Avionics Division Member, Ignitia Rocket Lab', tail: 'Aug 2025 - Dec 2025' },
        { bullets: [
          'Designed IGNIS v2.2, the primary flight computer of a rocket that placed 9th of 45 at LASC 2026 in Brazil (1 km category): ESP32-S3, LoRa telemetry, GPS, IMU, barometer and two pyro channels on a 4-layer PCB in Altium Designer.',
          'Traced a barometer reading 497 hPa instead of ~830 hPa to a floating chip-select pin; fixed it in v2.2 and defined every strap pin in v5.',
          'Traced false liftoff detection in testing to a 40 ms debounce; the fix was a 250 ms debounce plus a 30 m altitude interlock.',
          'Redesigned IGNIS v5 for turnkey SMT assembly (109 parts, 40 BOM lines, 37 also stocked in Mexico) after part shortages stopped v4; schematic and parts list done, PCB layout in progress.',
          'Defined the firmware requirements and validated each change on the bench and in flight: 8-state flight logic, apogee detection, safety interlocks, LoRa telemetry and SD logging.',
          'Lead the 9-member avionics area of a 30-member team. Taught new members PCB design; they designed VEGA v1.3, which flew four times in December 2026.',
          'Presented the electronics and avionics at the Tecnológico de Monterrey stand at FIL Guadalajara 2026.',
        ] },
        { head: 'Mechanical Lead & Mentor, FIRST Robotics Competition, Team Daedalus', tail: 'Jan 2023 - May 2025' },
        { bullets: ['Led manufacturing for two seasons; won the 2024 Hermosillo Regional and qualified for the World Championship.'] },
      ]],
      ['Projects', [
        { head: 'MAGNIS v1 LoRa Ground Station, Lead Designer' },
        { bullets: ['Designed a 2-layer PCB with an ESP32, two 915 MHz receivers (omni and Yagi antennas), 50 Ω RF lines, GPS and microSD, after measuring 40.2% telemetry packet loss on a test flight. Finished; full field testing is pending.'] },
        { head: 'LASC 2026 CanSat, Mission Leader', tail: '2026' },
        { bullets: ['Led the technical direction of an ESP32 CanSat that placed 9th of 24: vibration sensing, LoRa telemetry and parachute recovery.'] },
        { head: 'SPECULA-1 5.8 GHz FMCW Radar, Project Lead', tail: 'In design' },
        { bullets: ['Built the simulation, range processing and live display in Python; the hardware (PLL chirp generator, ESP32-S3) is not built yet.'] },
        { line: `Open source: ${repo('Emilio-Guadarrama/IGNIS-v5-FlightComputer')} | ${repo('IgnitiaRocketLab/IGNIS-v2-FlightComputer')} | ${repo('Emilio-Guadarrama/MAGNIS-v1-GroundStation')} | ${repo('Emilio-Guadarrama/fmcw-radar-5g8')}` },
      ]],
      ['Technical Skills', [
        { label: 'Hardware & PCB', line: 'Altium Designer, KiCad, schematic capture, 4-layer PCB layout, RF layout, power distribution, BOM management' },
        { label: 'Lab & Test', line: 'oscilloscope, signal generator, bench power supply, multimeter, board bring-up, failure analysis' },
        { label: 'Embedded', line: 'ESP32-S3, C/C++, Arduino, SPI, I2C, UART, USB, LoRa (RFM95W/SX1276), GNSS, sensor integration' },
        { label: 'Manufacturing', line: 'DFM for SMT assembly (JLCPCB/LCSC), stencil printing, reflow, soldering, hot-air rework' },
        { label: 'Software', line: 'Python (pandas, PySide6), Git, GitHub' },
      ]],
      ['Awards, Languages and Volunteering', [
        { label: 'Awards', line: 'ENMICE 2025, 2nd place, project presentation; Tec Engineering Expo 2025, 1st place, Physical Prototype' },
        { label: 'Languages', line: 'English (C1, TOEFL iBT 99), Spanish (native), German (elementary)' },
        { label: 'Volunteering', line: 'TECHO México, Area Monitor for emergency housing builds (Aug 2024 - Present); FIFA World Cup 2026, Ceremony Volunteer' },
      ]],
    ],
  },
  {
    lang: 'es',
    file: 'Emilio_Guadarrama_Electronica_Semiconductores_CV_ATS_ES.pdf',
    title: 'Emilio Guadarrama - CV Ingeniería en Electrónica y Semiconductores',
    role: 'Estudiante de Ingeniería en Electrónica y Semiconductores | Graduación esperada: junio de 2029',
    contact: contact('Monterrey, Nuevo León, México'),
    summary: 'Busco prácticas profesionales en hardware embebido o diseño de PCB. Diseñador principal de IGNIS, una computadora de vuelo de código abierto que voló en LASC 2026: esquemáticos, layout de 4 capas, bring-up, análisis de datos de vuelo y manufactura.',
    sections: [
      ['Educación', [
        { head: 'Ingeniería en Electrónica y Semiconductores', tail: 'Ago 2025 - Jun 2029 (esperado)' },
        { line: 'Tecnológico de Monterrey, Campus Guadalajara (Campus Monterrey desde feb 2027)' },
      ]],
      ['Experiencia', [
        { head: 'Vicepresidente y Líder de Aviónica / Electrónica, Ignitia Rocket Lab', tail: 'Ene 2026 - Feb 2027' },
        { head: 'Integrante de la División de Electrónica y Aviónica, Ignitia Rocket Lab', tail: 'Ago 2025 - Dic 2025' },
        { bullets: [
          'Diseñé IGNIS v2.2, computadora de vuelo principal del cohete que logró el 9.º lugar de 45 en LASC 2026, Brasil (1 km): ESP32-S3, LoRa, GPS, IMU, barómetro y dos canales pirotécnicos en una PCB de 4 capas (Altium Designer).',
          'Rastreé una lectura de 497 hPa en lugar de ~830 hPa hasta un pin chip-select flotante; lo corregí en v2.2 y definí todos los pines de configuración en v5.',
          'Rastreé falsos despegues en pruebas hasta un debounce de 40 ms; se corrigió con 250 ms y un bloqueo por altitud de 30 m.',
          'Rediseñé IGNIS v5 para ensamble SMT llave en mano (109 componentes, 40 líneas de BOM, 37 también disponibles en México); layout de PCB en proceso.',
          'Definí los requisitos del firmware y validé cada cambio en banco y en vuelo: lógica de 8 estados, detección de apogeo, bloqueos de seguridad, telemetría LoRa y registro en SD.',
          'Lidero el área de aviónica (9 de 30 integrantes). Enseñé diseño de PCB a los nuevos; diseñaron VEGA v1.3, que voló cuatro veces en dic 2026.',
          'Presenté la electrónica y la aviónica en el stand del Tec de Monterrey en la FIL Guadalajara 2026.',
        ] },
        { head: 'Líder de Mecánica y Mentor, FIRST Robotics Competition, Team Daedalus', tail: 'Ene 2023 - May 2025' },
        { bullets: ['Dirigí la manufactura dos temporadas; ganamos el regional de Hermosillo 2024 y clasificamos al campeonato mundial.'] },
      ]],
      ['Proyectos', [
        { head: 'Estación terrena LoRa MAGNIS v1, Diseñador Principal' },
        { bullets: ['Diseñé una PCB de 2 capas con ESP32, dos receptores de 915 MHz (antenas omni y Yagi), líneas de RF de 50 Ω, GPS y microSD, tras medir 40.2% de pérdida de paquetes en un vuelo de prueba. Terminada; faltan pruebas completas en campo.'] },
        { head: 'CanSat LASC 2026, Líder de Misión', tail: '2026' },
        { bullets: ['Dirigí técnicamente un CanSat con ESP32 que logró el 9.º lugar de 24: vibración, telemetría LoRa y paracaídas.'] },
        { head: 'Radar FMCW de 5.8 GHz SPECULA-1, Líder del Proyecto', tail: 'En diseño' },
        { bullets: ['Simulación, procesamiento de distancia y pantalla en vivo en Python; el hardware (PLL, ESP32-S3) aún no se construye.'] },
        { line: `Código abierto: ${repo('Emilio-Guadarrama/IGNIS-v5-FlightComputer')} | ${repo('IgnitiaRocketLab/IGNIS-v2-FlightComputer')} | ${repo('Emilio-Guadarrama/MAGNIS-v1-GroundStation')} | ${repo('Emilio-Guadarrama/fmcw-radar-5g8')}` },
      ]],
      ['Habilidades Técnicas', [
        { label: 'Hardware y PCB', line: 'Altium Designer, KiCad, esquemáticos, PCB de 4 capas, layout de RF, distribución de potencia, gestión de BOM' },
        { label: 'Laboratorio', line: 'osciloscopio, generador de señales, fuente de poder, multímetro, bring-up de tarjetas, análisis de fallas' },
        { label: 'Embebidos', line: 'ESP32-S3, C/C++, Arduino, SPI, I2C, UART, USB, LoRa (RFM95W/SX1276), GNSS, integración de sensores' },
        { label: 'Manufactura', line: 'DFM para ensamble SMT (JLCPCB/LCSC), stencil, horno de reflow, soldadura, retrabajo con aire caliente' },
        { label: 'Software', line: 'Python (pandas, PySide6), Git, GitHub' },
      ]],
      ['Reconocimientos, Idiomas y Voluntariado', [
        { label: 'Reconocimientos', line: 'ENMICE 2025, 2.º lugar, presentación de proyecto; Tec Engineering Expo 2025, 1.er lugar, Prototipo Físico' },
        { label: 'Idiomas', line: 'inglés (C1, TOEFL iBT 99), español (nativo), alemán (básico)' },
        { label: 'Voluntariado', line: 'TECHO México, Monitor de Zona (Ago 2024 - Presente); Copa Mundial de la FIFA 2026, Voluntario de ceremonias' },
      ]],
    ],
  },
]

const item = ({ head, tail, line, label, bullets }) => {
  if (bullets) return `<ul>${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
  if (head) return `<h3>${head.replace(/&/g, '&amp;')}${tail ? ` <span>| ${tail}</span>` : ''}</h3>`
  return `<p>${label ? `<b>${label.replace(/&/g, '&amp;')}:</b> ` : ''}${line}</p>`
}

const html = (cv) => `<!doctype html><html lang="${cv.lang}"><meta charset="utf-8"><title>${cv.title}</title><style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font: 10pt/1.17 Arial, Helvetica, sans-serif; color: #000; font-variant-ligatures: none; }
  a { color: inherit; text-decoration: none; white-space: nowrap; }
  header { text-align: center; }
  h1 { font-size: 17pt; line-height: 1.1; }
  h2 { font-size: 10.5pt; text-transform: uppercase; border-bottom: .75pt solid #000; margin: 5pt 0 2pt; }
  h3 { font-size: 10pt; }
  h3 span { font-weight: normal; }
  ul + h3 { margin-top: 2pt; }
  ul { padding-left: 11pt; }
  .summary { margin-top: 4pt; }
</style><header><h1>EMILIO GUADARRAMA</h1><p>${cv.role}</p><p>${cv.contact}</p></header>
<p class="summary">${cv.summary}</p>
${cv.sections.map(([name, items]) => `<h2>${name}</h2>${items.map(item).join('')}`).join('')}</html>`

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
})
try {
  for (const cv of CVS) {
    const page = await browser.newPage()
    await page.setContent(html(cv))
    const out = join(root, 'brand_assets', cv.file)
    const pdf = Buffer.from(await page.pdf({
      path: out,
      format: 'letter',
      margin: { top: '0.45in', bottom: '0.4in', left: '0.55in', right: '0.55in' },
    }))
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g).length
    if (pages !== 1) throw new Error(`${cv.file} has ${pages} pages; shorten the text so it fits on one`)
    copyFileSync(out, join(root, 'public/brand_assets', cv.file))
    console.log(`wrote ${cv.file}`)
  }
} finally {
  await browser.close()
}
