import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Tag, SectionHeading } from '../components/ui'
import Gallery from '../components/Gallery'
import { GitHubIcon } from '../components/icons'
import { usePageTitle } from '../hooks/usePageTitle'

const P = '/photos/magnis'
const REPO = 'https://github.com/Emilio-Guadarrama/MAGNIS-v1-GroundStation'

const wrap = { maxWidth: 1100, margin: '0 auto', padding: '0 24px' }
const mono = { fontFamily: 'var(--font-mono)' }
const section = { padding: '72px 0', borderBottom: '1px solid var(--divider)' }
const lead = { fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '68ch', marginBottom: 40 }
const h3 = { fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 16 }

function Table({ rows }) {
  return (
    <dl className="hw-table">
      {rows.map((r) => (
        <div key={r.k} className="hw-row">
          <dt style={{ ...mono, fontSize: 11, color: 'var(--text-secondary)', paddingTop: 2 }}>{r.k}</dt>
          <dd style={{ ...mono, fontSize: 12, color: 'var(--text-primary)', lineHeight: 1.6 }}>{r.v}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function MAGNIS() {
  const { t } = useTranslation()
  usePageTitle(t('titles.magnis'))
  const list = (k) => t(k, { returnObjects: true })

  const antennas = list('magnis.antennas.items')
  const steps = list('magnis.antennas.steps')

  const boardPhoto = [{ src: `${P}/board.jpg`, caption: t('captions.magnis.board') }]
  const designFiles = [
    ['3d-top', 'top3d'], ['3d-bottom', 'bottom3d'],
    ['layer-top', 'layerTop'], ['layer-bottom', 'layerBottom'],
    ['schematic', 'schematic'],
  ].map(([file, key]) => ({
    src: `${P}/${file}.jpg`,
    caption: t(`captions.magnis.${key}`),
    label: t(`magnis.design.labels.${key}`),
  }))

  return (
    <div style={{ paddingTop: 60 }}>
      {/* ── HERO ── */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid var(--divider)' }}>
        <div style={wrap}>
          <Link to="/" className="back-link">{t('magnis.hero.back')}</Link>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            <Tag>Ignitia Rocket Lab</Tag>
            <Tag>915 MHz LoRa</Tag>
          </div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 12 }}>
            {t('magnis.hero.title')}
          </h1>
          <div style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 24 }}>{t('magnis.hero.role')}</div>
          <p style={{ fontSize: 17, color: 'var(--text-primary)', lineHeight: 1.7, maxWidth: '62ch', marginBottom: 16 }}>{t('magnis.hero.intro')}</p>
          <p style={{ ...mono, fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 40 }}>{t('magnis.hero.status')}</p>

          <Gallery items={boardPhoto} variant="carousel" stageAspect="2000 / 1040" mobileAspect="2000 / 1040" />
        </div>
      </section>

      {/* ── DUAL ANTENNA ── */}
      <section style={section}>
        <div style={wrap}>
          <SectionHeading>{t('magnis.antennas.title')}</SectionHeading>
          <p style={lead}>{t('magnis.antennas.lead')}</p>

          <div className="split-2" style={{ gap: 8, alignItems: 'stretch', marginBottom: 48 }}>
            {antennas.map((a) => (
              <article key={a.name} style={{ border: '1px solid var(--border)', background: 'var(--card)', borderRadius: 'var(--radius-sm)', padding: 24 }}>
                <div style={{ ...mono, fontSize: 11, color: 'var(--text-secondary)', marginBottom: 10 }}>{a.port}</div>
                <h3 style={{ ...h3, fontSize: 18, marginBottom: 12 }}>{a.name}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 12 }}>{a.does}</p>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>{a.cost}</p>
              </article>
            ))}
          </div>

          <h3 style={h3}>{t('magnis.antennas.stepsTitle')}</h3>
          <ol style={{ listStyle: 'none', borderTop: '1px solid var(--border)', maxWidth: 760 }}>
            {steps.map((s, i) => (
              <li key={i} style={{ display: 'grid', gridTemplateColumns: '32px 1fr', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, padding: '12px 0', borderBottom: '1px solid var(--divider)' }}>
                <span aria-hidden="true" style={{ ...mono, color: 'var(--text-muted)' }}>{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── DESIGN ── */}
      <section style={section}>
        <div style={wrap}>
          <SectionHeading>{t('magnis.design.title')}</SectionHeading>
          <p style={lead}>{t('magnis.design.lead')}</p>
          <Gallery items={designFiles} variant="carousel" stageAspect="16 / 10" mobileAspect="1 / 1" />
          <a href={REPO} target="_blank" rel="noopener noreferrer" className="ext-link" style={{ marginTop: 24 }}>
            <GitHubIcon /> {t('magnis.design.repo')} ↗
          </a>
        </div>
      </section>

      {/* ── HARDWARE ── */}
      <section style={{ padding: '72px 0' }}>
        <div style={wrap}>
          <SectionHeading>{t('magnis.hardware.title')}</SectionHeading>
          <div className="split-2" style={{ marginBottom: 32 }}>
            <Table rows={list('magnis.hardware.rows')} />
            <div>
              <h3 style={h3}>{t('magnis.hardware.decisionsTitle')}</h3>
              <ul style={{ listStyle: 'none', borderTop: '1px solid var(--border)' }}>
                {list('magnis.hardware.decisions').map((d, i) => (
                  <li key={i} style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, padding: '12px 0', borderBottom: '1px solid var(--divider)' }}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/projects/ignis" className="text-link">{t('magnis.toIgnis')}</Link>
            <Link to="/projects/ignitia" className="text-link">{t('magnis.toIgnitia')}</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
