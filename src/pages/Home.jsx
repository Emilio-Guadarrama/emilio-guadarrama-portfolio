import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '../hooks/usePageTitle'
import Link from '../components/Link'
import { AnimatePresence } from 'framer-motion'
import * as m from 'framer-motion/m'
import { Reveal, Stagger } from '../components/Reveal'
import { staggerItem } from '../components/variants'
import { SectionHeading } from '../components/ui'
import { GitHubIcon, LinkedInIcon, EmailIcon } from '../components/icons'
import ContactForm from '../components/ContactForm'
import PhotoStrip from '../components/PhotoStrip'
import Experience from '../components/Experience'
import MobileCollapse from '../components/MobileCollapse'
import { photo, thumb } from '../components/photo'
import { ChevronDown } from 'lucide-react'

// A 1 px transparent image, for screens where a photo is hidden
const EMPTY = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

// A <source> takes sizes and srcset, but no src
const pick = ({ sizes, srcSet }) => ({ sizes, srcSet })

/* ── Hero entrance variants ─────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

// The first screen is in the HTML and must be readable at once, so the hero
// only fades in when Home is opened again from another page
let firstVisit = true

export default function Home() {
  const [enter] = useState(() => (firstVisit ? false : 'hidden'))
  useEffect(() => { firstVisit = false }, [])

  const { t, i18n } = useTranslation()
  usePageTitle(t('titles.home'))
  const stats        = t('stats',              { returnObjects: true })
  const skillGroups  = t('skills.groups',      { returnObjects: true })
  const expItems     = t('experience.items',   { returnObjects: true })
  const projects     = t('projects.items',     { returnObjects: true })
  const otherProjects = Array.isArray(projects) ? projects.filter((p) => p.key !== 'ignis') : []
  const volunteering = t('volunteering.items',  { returnObjects: true })
  const featuredFacts = t('featured.facts',     { returnObjects: true })
  const failures     = t('ignis.failures.items', { returnObjects: true })
  const failure      = Array.isArray(failures) ? failures.find((f) => f.key === 'imu') : null
  const achievements = t('achievements.items', { returnObjects: true })
  const languages    = t('about.languages',    { returnObjects: true })

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section id="about" className="hero-section" style={{ paddingTop: 'calc(60px + 80px)', paddingBottom: 80, borderBottom: '1px solid #1a1a1a' }}>
        <div
          style={{
            maxWidth: 1100, margin: '0 auto', padding: '0 24px',
            display: 'grid', gridTemplateColumns: '1fr auto', gap: 64, alignItems: 'center',
          }}
          className="hero-grid"
        >
          <div>
            {/* Phones: small photo next to the name (the photo column is hidden below 768px) */}
            <div className="hero-id">
            <img src="/photos/hero-studio-thumb.webp" alt="Emilio Guadarrama" className="hero-avatar" width={72} height={72} />
            <m.h1 initial={enter} animate="visible" variants={fadeUp} custom={0} className="hero-name"
              style={{ fontSize: 'clamp(42px, 6.4vw, 76px)', fontWeight: 700, color: '#f0f0f0',
                letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 20 }}>
              Emilio Guadarrama
            </m.h1>
            </div>

            <m.p initial={enter} animate="visible" variants={fadeUp} custom={1} className="hero-headline">
              {t('hero.headline')}
            </m.p>

            <m.p initial={enter} animate="visible" variants={fadeUp} custom={2} className="hero-who">
              {t('hero.who')}
            </m.p>

            <m.p initial={enter} animate="visible" variants={fadeUp} custom={3} className="hero-desc">
              {t('hero.description')}
            </m.p>

            <m.p initial={enter} animate="visible" variants={fadeUp} custom={4} className="hero-open">
              {t('hero.openTo')}
            </m.p>

            <m.div initial={enter} animate="visible" variants={fadeUp} custom={5} className="hero-actions">
              <CVDropdown label={t('hero.downloadCV')} />
              <Link to="/projects/ignis" className="hero-btn hero-btn-secondary">
                <span className="hero-label-long">{t('hero.ignis')}</span>
                <span className="hero-label-short">{t('hero.ignisShort')}</span>
              </Link>
            </m.div>

            <m.ul initial={enter} animate="visible" variants={fadeUp} custom={6} className="hero-links">
              <li>
                <a href="mailto:emilio@emilioguadarrama.com" className="hero-link">
                  <EmailIcon /> {t('hero.email')}
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/emilioguadarrama/" target="_blank" rel="noopener noreferrer" className="hero-link">
                  <LinkedInIcon /> LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/Emilio-Guadarrama" target="_blank" rel="noopener noreferrer" className="hero-link">
                  <GitHubIcon /> GitHub
                </a>
              </li>
            </m.ul>

            {/* Phones: Emilio at work on real hardware, on the first screen. Phones get a small file,
                tablets the full one, and wider screens only the empty placeholder. */}
            <picture className="hero-shot">
              <source media="(max-width: 500px)" srcSet="/photos/lasc/avionics-bay-phone-800.webp" width={800} height={600} />
              <source media="(max-width: 768px)" {...pick(photo('/photos/lasc/avionics-bay.jpg', 'calc(100vw - 48px)'))} width={1280} height={853} />
              <img src={EMPTY}
                alt={t('hero.shotAlt')} width={1280} height={853} fetchPriority="high" />
            </picture>
          </div>

          <m.div initial={enter && { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hero-photo-wrap" style={{ flexShrink: 0 }}>
            <div style={{ width: 240, height: 300, border: '1px solid #242424', overflow: 'hidden', borderRadius: 'var(--radius-md)' }}>
              {/* Phones hide this column, so they get only the empty placeholder */}
              <picture>
                <source media="(min-width: 769px)" srcSet="/photos/hero-studio-800.webp" />
                <img src={EMPTY} alt="Emilio Guadarrama" width={240} height={300} fetchPriority="high"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
              </picture>
            </div>
          </m.div>
        </div>

      </section>

      {/* ── STATS BAR ────────────────────────────────────────────────── */}
      <section style={{ borderBottom: '1px solid #1a1a1a' }}>
        <Stagger
          style={{
            maxWidth: 1100, margin: '0 auto', padding: '0 24px',
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          }}
          className="stats-grid"
          stagger={0.09}
          delayChildren={0.1}
        >
          {Array.isArray(stats) && stats.map((stat, i) => (
            <m.div key={i} variants={staggerItem} className="stat"
              style={{
                borderRight: i < stats.length - 1 ? '1px solid #1a1a1a' : 'none',
                paddingLeft: i > 0 ? 24 : 0,
              }}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </m.div>
          ))}
        </Stagger>
      </section>

      {/* ── FEATURED PROJECT: IGNIS ──────────────────────────────────── */}
      <section id="projects" className="feature-section">
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <Reveal>
            <h2 className="feature-title">{t('featured.title')}</h2>
            <p className="feature-lead">{t('featured.lead')}</p>
          </Reveal>

          <Reveal>
            <Link to="/projects/ignis" className="feature-media" aria-label={t('hero.ignis')}>
              <img {...photo('/photos/ignis/v2-bench.jpg', '(max-width: 1100px) 65vw, 700px')} alt={t('featured.benchAlt')} loading="lazy" decoding="async"
                width={1600} height={1200} className="feature-img feature-img-main" />
              <img {...photo('/photos/lasc/ignis1-on-rail.jpg', '(max-width: 1100px) 40vw, 350px')} alt={t('featured.railAlt')} loading="lazy" decoding="async"
                className="feature-img feature-img-side" />
            </Link>
          </Reveal>

          <Reveal>
            <dl className="feature-facts">
              {Array.isArray(featuredFacts) && featuredFacts.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {failure && (
            <Reveal>
              <div className="feature-failure">
                <h3 className="subheading">{t('featured.failureLabel')}</h3>
                <p className="failure-title">{failure.title}</p>
                <dl className="failure-table">
                  <div><dt>{t('ignis.failures.symptom')}</dt><dd>{failure.symptom}</dd></div>
                  <div><dt>{t('ignis.failures.cause')}</dt><dd>{failure.cause}</dd></div>
                  <div><dt>{t('ignis.failures.fix')}</dt><dd>{failure.fix}</dd></div>
                </dl>
              </div>
            </Reveal>
          )}

          <Link to="/projects/ignis" className="hero-btn hero-btn-primary">
            {t('hero.ignis')}
          </Link>
        </div>
      </section>

      {/* ── TECHNICAL SKILLS ─────────────────────────────────────────── */}
      <section id="skills" style={{ padding: '48px 0', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <SectionHeading animate>{t('skills.title')}</SectionHeading>
          <Reveal>
            <dl className="skills-list">
              {Array.isArray(skillGroups) && skillGroups.map((group) => (
                <div key={group.name} className="skills-row">
                  <dt className="skills-name">{group.name}</dt>
                  <dd className="skills-items">
                    {group.items.join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── MORE PROJECTS ────────────────────────────────────────────── */}
      <section id="more-projects" style={{ padding: '72px 0', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <SectionHeading animate>{t('projects.moreTitle')}</SectionHeading>
          <Stagger stagger={0.07}>
            {otherProjects.filter((p) => p.key === 'magnis').map((project) => (
              <ProjectEntry key={project.key} project={project} cta={t('projects.viewProject')} feature />
            ))}
          </Stagger>
          <Stagger className="entry-media-grid" stagger={0.07}>
            {otherProjects.filter((p) => p.key !== 'magnis' && p.image).map((project) => (
              <ProjectEntry key={project.key} project={project} cta={t('projects.viewProject')} media />
            ))}
          </Stagger>
          <Stagger stagger={0.07}>
            {otherProjects.filter((p) => !p.image).map((project) => (
              <ProjectEntry key={project.key} project={project} cta={t('projects.viewProject')} row />
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────────────── */}
      <section id="experience" style={{ padding: '80px 0', borderBottom: '1px solid #1a1a1a' }}>
        <div className="exp-wrap">
          <div className="exp-panel">
            <SectionHeading animate mb={24}>{t('experience.title')}</SectionHeading>
            <Experience items={expItems} />
            <div className="exp-foot">
              <a href={i18n.language === 'es' ? '/brand_assets/Emilio_Guadarrama_Electronica_Semiconductores_CV_ES.pdf' : '/brand_assets/Emilio_Guadarrama_Electronics_Semiconductor_CV_EN.pdf'}
                target="_blank" rel="noopener noreferrer" className="text-link">
                {t('experience.cvLink')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PHOTO STRIP: moving row of photos, drag it or click one to open ── */}
      <PhotoStrip />

      {/* ── AWARDS AND CERTIFICATIONS ──────────────────────────────────
          One static grid, grouped so every row is full: four competition
          results (2 × 2), then three certifications and academics (3 across). */}
      <section id="achievements" className="band" style={{ padding: '80px 0', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <SectionHeading animate>{t('achievements.title')}</SectionHeading>
          {['competition', 'academic'].map((group) => {
            const grid = (
              <Stagger className={`ach-grid ach-grid-${group}`} stagger={0.06}>
                {Array.isArray(achievements) && achievements.filter((a) => a.group === group).map((ach) => (
                  <m.div key={ach.title} variants={staggerItem} className="ach-card">
                    <div style={{ minWidth: 0 }}>
                      <h4 style={{ fontSize: 16, fontWeight: 600, color: '#f0f0f0', marginBottom: 6, lineHeight: 1.35 }}>
                        {ach.to ? <Link to={ach.to} className="ach-link">{ach.title}</Link> : ach.title}
                      </h4>
                      <p style={{ fontSize: 14, color: '#c8c8c8', lineHeight: 1.6 }}>{ach.desc}</p>
                    </div>
                    {ach.logo && (
                      <img src={`/logos/${ach.logo}.png`} alt={ach.org} loading="lazy" className="ach-logo" />
                    )}
                  </m.div>
                ))}
              </Stagger>
            )
            const title = t(`achievements.groups.${group}`)
            return (
              <div key={group} className="ach-group">
                {/* Certifications are secondary, so phones start with them closed */}
                {group === 'academic' ? (
                  <MobileCollapse className="ach-collapse" summary={<span role="heading" aria-level={3} className="subheading">{title}</span>}>
                    {grid}
                  </MobileCollapse>
                ) : (
                  <>
                    <h3 className="subheading">{title}</h3>
                    {grid}
                  </>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* ── EDUCATION AND LANGUAGES ───────────────────────────────────── */}
      <section id="education" style={{ padding: '72px 0', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <SectionHeading animate>{t('about.eduLangTitle')}</SectionHeading>
          <Reveal>
            <div className="edu-grid">
                <div className="edu-col">
                  <h3 className="subheading">{t('about.educationLabel')}</h3>
                  <div className="edu-card">
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600, color: '#f0f0f0', marginBottom: 6, lineHeight: 1.35 }}>{t('about.degree')}</div>
                      <div style={{ fontSize: 14, color: '#c8c8c8' }}>{t('about.institution')}</div>
                    </div>
                    <div className="edu-period">{t('about.period')}</div>
                  </div>
                </div>
                <div className="edu-col">
                  <h3 className="subheading">{t('about.languagesLabel')}</h3>

                  {/* Language bars */}
                  <div className="lang-list">
                    {Array.isArray(languages) && languages.map((lang, i) => (
                      <div key={i} className="lang-row">
                        {/* Row: code+name | level */}
                        <div className="lang-head" style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          marginBottom: 10,
                        }}>
                          <span lang={lang.code.toLowerCase()} style={{ fontSize: 14, fontWeight: 500, color: '#f0f0f0' }}>
                            {lang.name}
                          </span>
                          <span style={{ fontSize: 13, color: '#8a8a8a' }}>
                            {lang.level}
                          </span>
                        </div>

                        {/* Progress bar (not on phones) */}
                        <div className="lang-bar" style={{
                          height: 2,
                          background: '#1a1a1a',
                          position: 'relative',
                          overflow: 'hidden',
                        }}>
                          <m.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${lang.percent}%` }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                              position: 'absolute', top: 0, left: 0, bottom: 0,
                              background: 'var(--amber)',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── VOLUNTEERING ─────────────────────────────────────────────── */}
      <section id="volunteering" style={{ padding: '48px 0', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <SectionHeading animate mb={16}>{t('volunteering.title')}</SectionHeading>
          <Stagger className="entry-grid" stagger={0.07}>
            {Array.isArray(volunteering) && volunteering.map((item) => <ProjectEntry key={item.key} project={item} cta={t('volunteering.cta')} compact />)}
          </Stagger>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────── */}
      <ContactForm />
    </>
  )
}

/* ── Project / volunteering entry ──────────────────────────────────
   `feature` gives the photo its own column, large enough to read a board
   render. `media` puts a wide photo above the text, `compact` a small
   thumbnail before it. `row` is a text row under a rule, for no photo. */
function ProjectEntry({ project, cta, feature, media, row, compact }) {
  return (
    <m.div variants={staggerItem}>
      <Link to={project.link} className={`entry${feature ? ' entry-feature' : ''}${media ? ' entry-media' : ''}${row ? ' entry-row' : ''}${compact ? ' entry-compact' : ''}`}>
        <div className="entry-text">
          <h3>{project.name}</h3>
          <p>{project.desc}</p>
          <span className="card-cta">{cta}</span>
        </div>
        {project.image && (
          <img {...(feature || media ? photo(project.image, feature ? '(max-width: 760px) 88px, 380px' : '(max-width: 760px) 88px, 250px') : { src: thumb(project.image) })}
            alt="" loading="lazy" decoding="async"
            width={feature ? 1216 : 480} height={feature ? 1320 : 360}
            className={`entry-img${project.imageFit === 'contain' ? ' is-contain' : ''}`} />
        )}
      </Link>
    </m.div>
  )
}

/* ── CV download dropdown ──────────────────────────────────────────────
   Opens on click (or Enter/Space), closes on Escape, a click outside, or
   focus leaving the menu. Hover no longer opens it, so a click never fights
   a hover-open and shuts the menu again. ─────────────────────────────── */
function CVDropdown({ label }) {
  const [open, setOpen] = useState(false)
  const wrapRef   = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false) }
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); buttonRef.current?.focus() }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      id="hero-cv"
      ref={wrapRef}
      style={{ position: 'relative', display: 'inline-flex' }}
      onBlur={(e) => { if (!wrapRef.current?.contains(e.relatedTarget)) setOpen(false) }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className="hero-btn hero-btn-primary"
      >
        {label}
        <ChevronDown
          size={14}
          aria-hidden="true"
          style={{
            transition: 'transform 0.18s ease',
            transform: open ? 'rotate(180deg)' : 'none',
            opacity: 0.7,
          }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              left: 0,
              minWidth: '100%',
              background: '#0d0d0d',
              border: '1px solid #242424',
              zIndex: 50,
              overflow: 'hidden',
              borderRadius: 'var(--radius-md)',
            }}
          >
            {[
              { label: 'English', file: 'Emilio_Guadarrama_Electronics_Semiconductor_CV_EN.pdf' },
              { label: 'Español', file: 'Emilio_Guadarrama_Electronica_Semiconductores_CV_ES.pdf' },
            ].map(({ label: lang, file }, i) => (
              <a
                key={file}
                href={`/brand_assets/${file}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '11px 16px',
                  borderBottom: i === 0 ? '1px solid #1a1a1a' : 'none',
                  textDecoration: 'none',
                  fontSize: 13, color: '#c8c8c8',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'background 0.1s ease, color 0.1s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#141414'; e.currentTarget.style.color = '#f0f0f0' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#c8c8c8' }}
              >
                {lang}
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12, color: '#8a8a8a', letterSpacing: '0.04em',
                }}>
                  PDF ↗
                </span>
              </a>
            ))}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
