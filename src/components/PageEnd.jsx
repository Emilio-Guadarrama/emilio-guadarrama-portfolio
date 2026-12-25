import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'

/* ── End of a project or volunteering page ────────────────────────────
 * Points to the next page in the list, then to the contact form and the CV,
 * so a visitor who read to the end does not have to scroll back up.
 * Names and descriptions are the ones on the home page.
 * ─────────────────────────────────────────────────────────────────── */

// In the order of the home page; each list starts again after its last page
const PROJECTS = ['ignis', 'magnis', 'satellite', 'ignitia', 'frc', 'radar']
const VOLUNTEERING = ['techo', 'fifa']

const CV = {
  en: '/brand_assets/Emilio_Guadarrama_Electronics_Semiconductor_CV_EN.pdf',
  es: '/brand_assets/Emilio_Guadarrama_Electronica_Semiconductores_CV_ES.pdf',
}

export default function PageEnd({ current }) {
  const { t, i18n } = useTranslation()
  const isProject = PROJECTS.includes(current)
  const order = isProject ? PROJECTS : VOLUNTEERING
  const key = order[(order.indexOf(current) + 1) % order.length]
  const next = t(isProject ? 'projects.items' : 'volunteering.items', { returnObjects: true }).find((p) => p.key === key)

  return (
    <nav className="page-end" aria-label={t('pageEnd.label')}>
      <div className="page-end-inner">
        <Link to={next.link} className="page-end-next">
          <span className="subheading">{t(isProject ? 'pageEnd.project' : 'pageEnd.volunteering')}</span>
          <h2 className="page-end-name">{next.name}<ArrowRight size={22} aria-hidden="true" /></h2>
          <p>{next.desc}</p>
        </Link>
        <div className="page-end-actions">
          <Link to="/#contact" className="hero-btn hero-btn-primary">{t('contact.getInTouch')}</Link>
          <a href={CV[i18n.language] ?? CV.en} target="_blank" rel="noopener noreferrer" className="hero-btn hero-btn-secondary">{t('pageEnd.cv')}</a>
        </div>
      </div>
    </nav>
  )
}
