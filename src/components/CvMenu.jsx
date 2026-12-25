import { useTranslation } from 'react-i18next'

/* ── CV links for the download menus ──────────────────────────────────
 * The designed CV first, then the plain ATS version that job portals can
 * read. Used by the navbar, the mobile menu and the hero button.
 * ─────────────────────────────────────────────────────────────────── */
const EN = '/brand_assets/Emilio_Guadarrama_Electronics_Semiconductor_CV'
const ES = '/brand_assets/Emilio_Guadarrama_Electronica_Semiconductores_CV'

const DESIGNED = [
  { label: 'English', short: 'CV EN', href: `${EN}_EN.pdf` },
  { label: 'Español', short: 'CV ES', href: `${ES}_ES.pdf` },
]
const ATS = [
  { label: 'English ATS', short: 'ATS EN', href: `${EN}_ATS_EN.pdf` },
  { label: 'Español ATS', short: 'ATS ES', href: `${ES}_ATS_ES.pdf` },
]

function CvLink({ href, text, className, onPick }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onPick}>
      {text}<span className="cv-file">PDF ↗</span>
    </a>
  )
}

/* Rows inside a dropdown panel */
export function CvMenuItems({ onPick }) {
  const { t } = useTranslation()
  const row = ({ label, href }) => <CvLink key={href} href={href} text={label} className="cv-item" onPick={onPick} />
  return (
    <>
      {DESIGNED.map(row)}
      <p className="cv-note">{t('nav.cvAts')}</p>
      {ATS.map(row)}
    </>
  )
}

/* Buttons at the bottom of the mobile menu; `children` sits beside the first pair */
export function CvMobileButtons({ children }) {
  const { t } = useTranslation()
  const button = ({ short, href }) => <CvLink key={href} href={href} text={short} className="cv-btn" />
  return (
    <>
      <div className="cv-row">{children}{DESIGNED.map(button)}</div>
      <p className="cv-note">{t('nav.cvAts')}</p>
      <div className="cv-row">{ATS.map(button)}</div>
    </>
  )
}
