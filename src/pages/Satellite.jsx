import Link from '../components/Link'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../components/ui'
import Gallery from '../components/Gallery'
import { photo } from '../components/photo'
import PageEnd from '../components/PageEnd'
import { usePageTitle } from '../hooks/usePageTitle'

const wrap = { maxWidth: 1100, margin: '0 auto', padding: '0 24px' }
const mono = { fontFamily: 'var(--font-mono)' }

export default function Satellite() {
  const { t } = useTranslation()
  usePageTitle(t('titles.satellite'))
  const facts = t('satellite.facts', { returnObjects: true })
  const points = t('satellite.points', { returnObjects: true })

  const photos = [
    { src: '/photos/lasc/launch-team.jpg', caption: t('captions.lasc.launchTeam') },
    { src: '/photos/lasc/integration-check.jpg', caption: t('captions.lasc.integrationCheck') },
    { src: '/photos/lasc/integration.jpg', caption: t('captions.lasc.integration') },
  ]

  return (
    <div style={{ paddingTop: 60 }}>
      {/* ── HERO ── */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid var(--divider)' }}>
        <div style={wrap}>
          <Link to="/#more-projects" className="back-link">{t('satellite.hero.back')}</Link>
          <div className="sat-hero">
          <div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 12 }}>
            {t('satellite.hero.title')}
          </h1>
          <div style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 40 }}>{t('satellite.hero.role')}</div>

          <div className="sat-result">
            <div style={{ ...mono, fontSize: 'clamp(56px, 9vw, 96px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.04em', lineHeight: 0.95 }}>
              9<span style={{ fontSize: '0.45em', letterSpacing: 0 }}>{t('satellite.hero.ordinal')}</span>
            </div>
            <div style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '32ch' }}>{t('satellite.hero.result')}</div>
          </div>
          </div>
          <figure style={{ margin: 0 }}>
            <img {...photo('/photos/lasc/patch-cansat.png', '(max-width: 760px) calc(100vw - 48px), 360px')} fetchPriority="high" alt={t('ignitia.lasc.patchCansat')} className="sat-patch" />
            <figcaption className="gallery-caption" style={{ textAlign: 'center', margin: '12px auto 0' }}>{t('ignitia.lasc.patchCansat')}</figcaption>
          </figure>
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section style={{ padding: '72px 0', borderBottom: '1px solid var(--divider)' }}>
        <div style={wrap}>
          <SectionHeading>{t('satellite.missionTitle')}</SectionHeading>
          <div className="split-2">
            <div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 16 }}>
                {points.map((p, i) => (
                  <li key={i} style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '60ch' }}>{p}</li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
                <Link to="/projects/ignis" className="text-link">{t('satellite.toIgnis')}</Link>
                <Link to="/projects/ignitia" className="text-link">{t('satellite.toIgnitia')}</Link>
                <a href="https://www.lasc.space/past-events/7th-lasc" target="_blank" rel="noopener noreferrer" className="text-link">lasc.space ↗</a>
              </div>
            </div>

            <dl className="hw-table">
              {facts.map((f) => (
                <div key={f.k} className="hw-row">
                  <dt style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', paddingTop: 2 }}>{f.k}</dt>
                  <dd style={{ fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.6 }}>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── PHOTOS ── */}
      <section style={{ padding: '72px 0' }}>
        <div style={wrap}>
          <SectionHeading>{t('satellite.photosTitle')}</SectionHeading>
          <Gallery items={photos} columns={3} />
        </div>
      </section>

      <PageEnd current="satellite" />
    </div>
  )
}
