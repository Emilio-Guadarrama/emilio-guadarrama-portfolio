import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../components/ui'
import Gallery from '../components/Gallery'
import { GitHubIcon } from '../components/icons'
import PageEnd from '../components/PageEnd'
import { usePageTitle } from '../hooks/usePageTitle'

const P = '/photos/radar'
const REPO = 'https://github.com/Emilio-Guadarrama/fmcw-radar-5g8'
const GUIDE = 'https://emilio-guadarrama.github.io/fmcw-radar-5g8/'

const wrap = { maxWidth: 1100, margin: '0 auto', padding: '0 24px' }
const mono = { fontFamily: 'var(--font-mono)' }
const section = { padding: '72px 0', borderBottom: '1px solid var(--divider)' }
const lead = { fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '62ch', marginBottom: 40 }
const h3 = { fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 16 }

function Table({ rows }) {
  return (
    <dl className="hw-table">
      {rows.map((r) => (
        <div key={r.k} className="hw-row">
          <dt style={{ ...mono, fontSize: 12, color: 'var(--text-secondary)', paddingTop: 2 }}>{r.k}</dt>
          <dd style={{ ...mono, fontSize: 12, color: 'var(--text-primary)', lineHeight: 1.6 }}>{r.v}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function Radar() {
  const { t } = useTranslation()
  usePageTitle(t('titles.radar'))
  const list = (k) => t(k, { returnObjects: true })
  // Keep the model name on one line: phones otherwise break it at its hyphen.
  const [titleStart, titleEnd] = t('radar.hero.title').split('SPECULA-1')

  const display = [['display-radar', 'radarView'], ['display-graphs', 'graphsView']].map(([file, key]) => ({
    src: `${P}/${file}.jpg`,
    caption: t(`captions.radar.${key}`),
    label: t(`radar.labels.${key}`),
  }))
  const plots = [['chirp_and_beat', 'chirp'], ['range_fft_30m', 'fft'], ['two_target_resolution', 'twoTargets']].map(([file, key]) => ({
    src: `${P}/${file}.png`,
    caption: t(`captions.radar.${key}`),
    label: t(`radar.labels.${key}`),
  }))

  return (
    <div style={{ paddingTop: 60 }}>
      {/* ── HERO ── */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid var(--divider)' }}>
        <div style={wrap}>
          <Link to="/#more-projects" className="back-link">{t('radar.hero.back')}</Link>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 12 }}>
            {titleStart}<span style={{ whiteSpace: 'nowrap' }}>SPECULA-1</span>{titleEnd}
          </h1>
          <div style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 24 }}>{t('radar.hero.role')}</div>
          <p style={{ fontSize: 17, color: 'var(--text-primary)', lineHeight: 1.7, maxWidth: '62ch', marginBottom: 16 }}>{t('radar.hero.intro')}</p>
          <p style={{ ...mono, fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 40 }}>{t('radar.hero.status')}</p>

          <Gallery items={display} priority variant="carousel" stageAspect="16 / 9" mobileAspect="16 / 9" />
        </div>
      </section>

      {/* ── SIGNAL CHAIN ── */}
      <section style={section}>
        <div style={wrap}>
          <SectionHeading>{t('radar.chain.title')}</SectionHeading>
          <p style={lead}>{t('radar.chain.lead')}</p>
          {list('radar.chain.stages').map((stage) => (
            <div key={stage.name} className="chain-stage">
              <h3 style={{ ...h3, marginBottom: 0 }}>{stage.name}</h3>
              <ol className="chain">
                {stage.blocks.map((b) => (
                  <li key={b.part}>
                    <span style={{ ...mono, fontSize: 12, color: 'var(--text-primary)' }}>{b.part}</span>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{b.does}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* ── SIMULATION ── */}
      <section style={section}>
        <div style={wrap}>
          <SectionHeading>{t('radar.sim.title')}</SectionHeading>
          <p style={lead}>{t('radar.sim.lead')}</p>
          <Gallery items={plots} variant="carousel" stageAspect="3 / 2" mobileAspect="3 / 2" />
        </div>
      </section>

      {/* ── DESIGN TARGETS ── */}
      <section style={section}>
        <div style={wrap}>
          <SectionHeading>{t('radar.targets.title')}</SectionHeading>
          <p style={lead}>{t('radar.targets.lead')}</p>
          <div className="split-2">
            <div>
              <h3 style={h3}>{t('radar.targets.goalsTitle')}</h3>
              <Table rows={list('radar.targets.goals')} />
            </div>
            <div>
              <h3 style={h3}>{t('radar.targets.partsTitle')}</h3>
              <Table rows={list('radar.targets.parts')} />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHERE IT STANDS ── */}
      <section style={{ padding: '72px 0' }}>
        <div style={wrap}>
          <SectionHeading>{t('radar.gates.title')}</SectionHeading>
          <p style={lead}>{t('radar.gates.lead')}</p>
          <ol style={{ listStyle: 'none', borderTop: '1px solid var(--border)', maxWidth: 760, marginBottom: 32 }}>
            {list('radar.gates.items').map((g, i) => (
              <li key={g.name} style={{ display: 'grid', gridTemplateColumns: '40px minmax(0, 1fr) auto', gap: 8, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, padding: '12px 0', borderBottom: '1px solid var(--divider)' }}>
                <span style={{ ...mono, color: 'var(--text-muted)' }}>G{i}</span>
                <span>{g.name}</span>
                {g.state && <span style={{ ...mono, fontSize: 12, color: 'var(--text-primary)', alignSelf: 'center' }}>{g.state}</span>}
              </li>
            ))}
          </ol>
          <p style={{ ...lead, fontSize: 14, marginBottom: 24 }}>{t('radar.gates.transmit')}</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href={REPO} target="_blank" rel="noopener noreferrer" className="ext-link">
              <GitHubIcon /> {t('radar.repo')} ↗
            </a>
            <a href={GUIDE} target="_blank" rel="noopener noreferrer" className="ext-link">
              {t('radar.guide')} ↗
            </a>
          </div>
        </div>
      </section>

      <PageEnd current="radar" />
    </div>
  )
}
