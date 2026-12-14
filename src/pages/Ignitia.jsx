import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Award } from 'lucide-react'
import Gallery from '../components/Gallery'
import { usePageTitle } from '../hooks/usePageTitle'

const P = '/photos'
const wrap = { maxWidth: 1100, margin: '0 auto', padding: '0 24px' }
const mono = { fontFamily: 'var(--font-mono)' }
const section = { padding: '80px 0', borderBottom: '1px solid var(--divider)' }
const h2 = { fontSize: 'clamp(26px, 3.5vw, 36px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: 16 }
const lead = { fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '62ch', marginBottom: 40 }

const LINKS = {
  website: 'https://ignitia.space',
  instagram: 'https://www.instagram.com/ignitia.rocketlab',
  linkedin: 'https://www.linkedin.com/company/ignitia-rocket-lab',
  github: 'https://github.com/Ignitia-Rocket-Lab',
  lasc: 'https://www.lasc.space/',
  vega: 'https://github.com/LuisFLara04/VEGA-V1.3-FlightComputer',
}

// Shown beside the website on desktop, and at the end of the page on phones
function SocialLinks() {
  return (
    <>
      <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="ext-link">Instagram @ignitia.rocketlab ↗</a>
      <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="ext-link">LinkedIn ↗</a>
      <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="ext-link">GitHub ↗</a>
    </>
  )
}

function ResultBoxes({ items }) {
  return (
    <div className="cgrid result-grid" style={{ marginBottom: 48 }}>
      {items.map((r) => (
        <div key={r.label} style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
          <div style={{ ...mono, fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 10 }}>
            {r.value === '★' ? <Award size="1em" strokeWidth={1.75} role="img" aria-label={r.label} /> : r.value}
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r.label}</div>
        </div>
      ))}
    </div>
  )
}

export default function Ignitia() {
  const { t } = useTranslation()
  usePageTitle(t('titles.ignitia'))
  const list = (k) => t(k, { returnObjects: true })
  const c = (k) => t(`captions.${k}`)

  const lascPhotos = [
    { video: `${P}/lasc/ignition-launch-upright.mp4`, poster: `${P}/lasc/ignition-launch-poster.jpg`, caption: c('lasc.ignition') },
    { src: `${P}/lasc/avionics-bay.jpg`, caption: c('lasc.avionicsBay') },
    { src: `${P}/lasc/ignis1-on-rail.jpg`, caption: c('lasc.onRail') },
    { src: `${P}/lasc/launch-rail.jpg`, caption: c('lasc.launchRail') },
    { src: `${P}/lasc/rbf-nose.jpg`, caption: c('lasc.rbfNose') },
    { video: `${P}/lasc/prep-area.mp4`, poster: `${P}/lasc/prep-area-poster.jpg`, caption: c('lasc.prepArea') },
    { video: `${P}/lasc/remove-before-flight.mp4`, poster: `${P}/lasc/remove-before-flight-poster.jpg`, caption: c('lasc.rbf') },
    { video: `${P}/lasc/ignis1-rail.mp4`, poster: `${P}/lasc/ignis1-rail-poster.jpg`, caption: c('lasc.railVideo') },
    { src: `${P}/lasc/launch-control.jpg`, caption: c('lasc.launchControl') },
    { src: `${P}/lasc/recovery.jpg`, caption: c('lasc.recovery') },
    { src: `${P}/lasc/launch-team.jpg`, caption: c('lasc.launchTeam') },
    { src: `${P}/lasc/rail-team.jpg`, caption: c('lasc.railTeam') },
    { src: `${P}/lasc/integration.jpg`, caption: c('lasc.integration') },
    { src: `${P}/lasc/integration-check.jpg`, caption: c('lasc.integrationCheck') },
    { src: `${P}/lasc/booth-team.jpg`, caption: c('lasc.boothTeam') },
    { src: `${P}/lasc/booth-hardware.jpg`, caption: c('lasc.boothHardware'), focus: 'center 85%' },
    { src: `${P}/lasc/booth-hall.jpg`, caption: c('lasc.boothHall') },
    { src: `${P}/lasc/flag-team.jpg`, caption: c('lasc.flagTeam') },
    { src: `${P}/lasc/ignis1-handheld.jpg`, caption: c('lasc.handheld'), focus: 'center 52%' },
    { src: `${P}/lasc/ignis1-handling.jpg`, caption: c('lasc.handling') },
    { src: `${P}/lasc/fin-signatures.jpg`, caption: c('lasc.finSignatures'), focus: 'center 42%' },
  ]
  const enmicePhotos = [
    { src: `${P}/ignitia/enmice-team.jpg`, caption: c('ignitia.enmiceTeam') },
    { src: `${P}/ignitia/enmice-field.jpg`, caption: c('ignitia.enmiceField') },
    { src: `${P}/ignitia/enmice-booth.jpg`, caption: c('ignitia.enmiceBooth') },
    { src: `${P}/ignitia/enmice-shirt.jpg`, caption: c('ignitia.enmiceShirt') },
    { src: `${P}/ignitia/enmice-thumbs-up.jpg`, caption: c('ignitia.enmiceThumbsUp') },
    { src: `${P}/ignitia/wirikuta-bench.jpg`, caption: c('ignitia.wirikutaBench') },
    { src: `${P}/ignitia/enmice-electronics.jpg`, caption: c('ignitia.enmiceElectronics') },
    { src: `${P}/ignitia/enmice-launch-rail.jpg`, caption: c('ignitia.enmiceRail') },
    { src: `${P}/ignitia/enmice-platform.jpg`, caption: c('ignitia.enmicePlatform') },
    { video: `${P}/ignitia/enmice-static-test.mp4`, poster: `${P}/ignitia/enmice-static-test-poster.jpg`, caption: c('ignitia.enmiceStatic') },
    { src: `${P}/ignitia/enmice-wati.jpg`, caption: c('ignitia.enmiceWati') },
  ]
  const flightPhotos = [
    { src: `${P}/ignitia/launch-day-team.jpg`, caption: c('ignitia.launchDayTeam') },
    { src: `${P}/ignitia/launch-day-integration.jpg`, caption: c('ignitia.launchDayIntegration') },
    { src: `${P}/ignitia/launch-day-electronics.jpg`, caption: c('ignitia.launchDayElectronics') },
    { src: `${P}/ignitia/wati-ii.jpg`, caption: c('ignitia.watiII') },
    { src: `${P}/ignitia/wati-ii-rail.jpg`, caption: c('ignitia.watiIIRail') },
    { src: `${P}/ignitia/tent-assembly.jpg`, caption: c('ignitia.tentAssembly') },
    { src: `${P}/ignitia/field-bench.jpg`, caption: c('ignitia.fieldBench') },
    { video: `${P}/ignitia/liftoff-follow.mp4`, poster: `${P}/ignitia/liftoff-follow-poster.jpg`, caption: c('ignitia.liftoffFollow') },
    { video: `${P}/ignitia/parachute-descent.mp4`, poster: `${P}/ignitia/parachute-descent-poster.jpg`, caption: c('ignitia.parachute') },
    { video: `${P}/ignitia/liftoff-far.mp4`, poster: `${P}/ignitia/liftoff-far-poster.jpg`, caption: c('ignitia.liftoffFar') },
    { video: `${P}/ignitia/static-test-grass.mp4`, poster: `${P}/ignitia/static-test-grass-poster.jpg`, caption: c('ignitia.staticGrass') },
    { src: `${P}/ignitia/ignis1-after-test-flight.jpg`, caption: c('ignitia.ignis1Test') },
    { src: `${P}/ignitia/launch-day-tower.jpg`, caption: c('ignitia.launchDayTower'), focus: 'center 65%' },
    { src: `${P}/ignitia/launch-day-prep.jpg`, caption: c('ignitia.launchDayPrep'), focus: 'center 60%' },
  ]
  const vegaPhotos = [
    { src: `${P}/vega/avionics-bay.jpg`, caption: c('vega.bay') },
    { src: `${P}/vega/bench-powered.jpg`, caption: c('vega.bench') },
    { src: `${P}/vega/bare-top.jpg`, caption: c('vega.bareTop') },
    { src: `${P}/vega/bare-bottom.jpg`, caption: c('vega.bareBottom') },
    { src: `${P}/vega/holder.jpg`, caption: c('vega.holder') },
    { src: `${P}/vega/reflow.jpg`, caption: c('vega.reflow') },
    { video: `${P}/vega/lab-test.mp4`, poster: `${P}/vega/lab-test-poster.jpg`, caption: c('vega.labTest') },
  ]
  const filPhotos = [
    { src: `${P}/ignitia/fil-team.jpg`, caption: c('ignitia.filTeam'), focus: 'center 70%' },
    { src: `${P}/ignitia/fil-stand.jpg`, caption: c('ignitia.filStand'), focus: 'center 60%' },
    { src: `${P}/ignitia/fil-talk-1.jpg`, caption: c('ignitia.filTalk1'), focus: 'center 55%' },
    { src: `${P}/ignitia/fil-talk-2.jpg`, caption: c('ignitia.filTalk2'), focus: 'center 45%' },
    { src: `${P}/ignitia/fil-talk-wati.jpg`, caption: c('ignitia.filTalkWati') },
    { src: `${P}/ignitia/fil-stage.jpg`, caption: c('ignitia.filStage') },
    { src: `${P}/ignitia/fil-panel.jpg`, caption: c('ignitia.filPanel') },
  ]
  const historyPhotos = ['2022', '2023', '2024'].map((y) => ({ src: `${P}/ignitia/history-${y}.jpg`, caption: c(`ignitia.history${y}`) }))
  const patches = [
    { src: `${P}/lasc/patch-rocket-challenge.png`, caption: t('ignitia.lasc.patchRocket') },
    { src: `${P}/lasc/patch-cansat.png`, caption: t('ignitia.lasc.patchCansat') },
  ]
  const timeline = list('ignitia.timeline.items')

  return (
    <div style={{ paddingTop: 60 }}>
      {/* ── HERO ── */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid var(--divider)' }}>
        <div style={wrap}>
          <Link to="/" className="back-link">{t('ignitia.hero.back')}</Link>
          <div className="techo-hero">
          <div>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 60px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.035em', lineHeight: 1.02, marginBottom: 12 }}>
            {t('ignitia.hero.title')}
          </h1>
          <div style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 6 }}>{t('ignitia.hero.subtitle')}</div>
          <div style={{ ...mono, fontSize: 13, color: 'var(--amber)', marginBottom: 32 }}>{t('ignitia.hero.tagline')}</div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 18, maxWidth: 760, marginBottom: 28 }}>
            <div style={{ ...mono, fontSize: 11, color: 'var(--text-secondary)', marginBottom: 6 }}>{t('ignitia.roleLabel')}</div>
            <div style={{ fontSize: 15, color: 'var(--text-primary)', lineHeight: 1.6 }}>{t('ignitia.role')}</div>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href={LINKS.website} target="_blank" rel="noopener noreferrer" className="ext-link">ignitia.space ↗</a>
            <div className="ign-social-top"><SocialLinks /></div>
          </div>
          </div>
          <Gallery items={[{ src: `${P}/ignis/v2-silkscreen.jpg`, caption: c('ignis.silkscreen') }]} columns={1} aspect="1 / 1" />
          </div>
        </div>
      </section>

      {/* ── JUMP LINKS ── */}
      <nav aria-label={t('ignitia.sectionsLabel')} style={{ borderBottom: '1px solid var(--divider)' }}>
        <div style={{ ...wrap, display: 'flex', gap: 24, flexWrap: 'wrap', padding: '18px 24px' }}>
          {['lasc', 'enmice', 'flights', 'newgen', 'fil', 'other', 'history'].map((id) => (
            <a key={id} href={`#${id}`} className="text-link">{t(`ignitia.${id}.title`)}</a>
          ))}
        </div>
      </nav>

      {/* ── LASC 2026 ── */}
      <section id="lasc" style={section}>
        <div style={wrap}>
          <h2 style={h2}>{t('ignitia.lasc.title')}</h2>
          <p style={lead}>{t('ignitia.lasc.lead')}</p>
          <ResultBoxes items={list('ignitia.lasc.results')} />

          <div style={{ marginBottom: 56 }}>
            <Gallery items={lascPhotos} variant="carousel" />
          </div>

          <h3 className="subheading" style={{ marginBottom: 16 }}>{t('ignitia.lasc.patchesTitle')}</h3>
          <div className="patch-row">
            {patches.map((p) => (
              <figure key={p.src} style={{ margin: 0 }}>
                <img src={p.src} alt={p.caption} loading="lazy" className="patch-img" />
                <figcaption className="gallery-caption" style={{ textAlign: 'center', margin: '12px auto 0' }}>{p.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 48 }}>
            <Link to="/projects/ignis" className="ext-link">{t('ignitia.lasc.toIgnis')}</Link>
            <Link to="/projects/satellite" className="ext-link">{t('ignitia.lasc.toCansat')}</Link>
            <a href={LINKS.lasc} target="_blank" rel="noopener noreferrer" className="ext-link">lasc.space ↗</a>
          </div>
        </div>
      </section>

      {/* ── ENMICE 2025 ── */}
      <section id="enmice" style={section}>
        <div style={wrap}>
          <h2 style={h2}>{t('ignitia.enmice.title')}</h2>
          <p style={lead}>{t('ignitia.enmice.lead')}</p>
          <ResultBoxes items={list('ignitia.enmice.results')} />
          <Gallery items={enmicePhotos} variant="carousel" />
        </div>
      </section>

      {/* ── TEST FLIGHTS ── */}
      <section id="flights" style={section}>
        <div style={wrap}>
          <h2 style={h2}>{t('ignitia.flights.title')}</h2>
          <p style={lead}>{t('ignitia.flights.lead')}</p>
          <ul style={{ listStyle: 'none', borderTop: '1px solid var(--border)', marginBottom: 48, maxWidth: 760 }}>
            {list('ignitia.flights.items').map((it) => (
              <li key={it.event} className="timeline-row" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, padding: '18px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ ...mono, fontSize: 12, color: 'var(--text-secondary)', paddingTop: 2 }}>{it.year}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{it.event}</div>
                  <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{it.detail}</div>
                </div>
              </li>
            ))}
          </ul>
          <Gallery items={flightPhotos} variant="carousel" />
        </div>
      </section>

      {/* ── TRAINING THE NEW GENERATION (VEGA) ── */}
      <section id="newgen" style={section}>
        <div style={wrap}>
          <h2 style={h2}>{t('ignitia.newgen.title')}</h2>
          <p style={lead}>{t('ignitia.newgen.lead')}</p>
          <ul style={{ listStyle: 'none', borderTop: '1px solid var(--border)', marginBottom: 32, maxWidth: 760 }}>
            {list('ignitia.newgen.items').map((it) => (
              <li key={it.label} className="timeline-row" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, padding: '18px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ ...mono, fontSize: 12, color: 'var(--text-secondary)', paddingTop: 2 }}>{it.label}</div>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{it.text}</div>
              </li>
            ))}
          </ul>
          <div style={{ marginBottom: 40 }}>
            <Gallery items={vegaPhotos} variant="carousel" />
          </div>
          <a href={LINKS.vega} target="_blank" rel="noopener noreferrer" className="ext-link">{t('ignitia.newgen.repo')} ↗</a>
        </div>
      </section>

      {/* ── FIL GUADALAJARA 2026 ── */}
      <section id="fil" style={section}>
        <div style={wrap}>
          <h2 style={h2}>{t('ignitia.fil.title')}</h2>
          <p style={lead}>{t('ignitia.fil.lead')}</p>
          <Gallery items={filPhotos} variant="carousel" />
        </div>
      </section>

      {/* ── OTHER ACTIVITIES ── */}
      <section id="other" style={section}>
        <div style={wrap}>
          <h2 style={h2}>{t('ignitia.other.title')}</h2>
          <ul style={{ listStyle: 'none', borderTop: '1px solid var(--border)', maxWidth: 760 }}>
            {list('ignitia.other.items').map((it) => (
              <li key={it.title} className="timeline-row" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, padding: '18px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ ...mono, fontSize: 12, color: 'var(--text-secondary)', paddingTop: 2 }}>{it.year}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{it.title}</div>
                  <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{it.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── TEAM HISTORY ── */}
      <section id="history" style={{ ...section, borderBottom: 'none' }}>
        <div style={wrap}>
          <h2 style={h2}>{t('ignitia.history.title')}</h2>
          <p style={lead}>{t('ignitia.history.lead')}</p>
          <div style={{ maxWidth: 360, marginBottom: 40 }}>
            <Gallery items={[{ src: `${P}/ignitia/team-atrium.jpg`, caption: c('ignitia.teamAtrium') }]} columns={1} aspect="3 / 4" />
          </div>
          <ol style={{ listStyle: 'none', borderTop: '1px solid var(--border)' }}>
            {timeline.map((item, i) => (
              <li key={i} className="timeline-row" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, padding: '18px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ ...mono, fontSize: 12, color: item.highlight ? 'var(--amber)' : 'var(--text-secondary)', paddingTop: 2 }}>{item.year}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{item.event}</div>
                  <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.detail}</div>
                </div>
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 40 }}>
            <Gallery items={historyPhotos} columns={3} aspect="4 / 3" />
          </div>
        </div>
      </section>

      {/* ── FOLLOW THE TEAM (phones only) ── */}
      <div className="ign-social-end">
        <SocialLinks />
      </div>
    </div>
  )
}
