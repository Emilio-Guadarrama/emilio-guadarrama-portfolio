import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AnimatePresence } from 'framer-motion'
import * as m from 'framer-motion/m'
import Link from './Link'
import { focusTarget } from '../utils/focusTarget'
import { writeStored } from '../utils/storage'
import { setLanguage } from '../i18n'
import { pathIn, splitPath } from '../seo/routes'
import {
  Cpu, Radio, Rocket, Bot, Home, Trophy,
  ChevronDown, SatelliteDish, Radar,
} from 'lucide-react'

const scrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

/* ── Project links with icons ──────────────────────────────────────── */
const projectLinks = [
  {
    name: 'IGNIS Flight Computer',
    descKey: 'nav.desc.ignis',
    link: '/projects/ignis',
    amber: true,
    Icon: Cpu,
  },
  {
    name: 'MAGNIS Ground Station',
    descKey: 'nav.desc.magnis',
    link: '/projects/magnis',
    amber: false,
    Icon: SatelliteDish,
  },
  {
    name: 'LASC 2026 CanSat',
    descKey: 'nav.desc.satellite',
    link: '/projects/satellite',
    amber: true,
    Icon: Radio,
  },
  {
    name: 'Ignitia Rocket Lab',
    descKey: 'nav.desc.ignitia',
    link: '/projects/ignitia',
    amber: true,
    Icon: Rocket,
  },
  {
    name: 'FIRST Robotics, Team Daedalus',
    descKey: 'nav.desc.frc',
    link: '/projects/frc',
    amber: false,
    Icon: Bot,
  },
  {
    name: 'SPECULA-1 FMCW Radar',
    descKey: 'nav.desc.radar',
    link: '/projects/radar',
    amber: false,
    Icon: Radar,
  },
]

/* ── Volunteering links ────────────────────────────────────────────── */
const volunteeringLinks = [
  {
    name: 'TECHO México',
    descKey: 'nav.desc.techo',
    link: '/volunteering/techo',
    amber: false,
    Icon: Home,
  },
  {
    nameKey: 'fifawc.hero.title',
    descKey: 'nav.desc.fifa',
    link: '/volunteering/fifa-wc',
    amber: false,
    Icon: Trophy,
  },
]

/* ── Scroll detection ──────────────────────────────────────────────── */
function useScrolled(threshold = 10) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

/* ── Animated hamburger ────────────────────────────────────────────── */
function MenuToggleIcon({ open, duration = 300 }) {
  const d = `${duration}ms`
  return (
    <svg
      width="20" height="20"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transition: `transform ${d} ease`,
        transform: open ? 'rotate(-45deg)' : 'rotate(0deg)',
      }}
    >
      <path
        style={{
          transition: `stroke-dasharray ${d} ease, stroke-dashoffset ${d} ease`,
          strokeDasharray: open ? '20 300' : '12 63',
          strokeDashoffset: open ? '-32.42px' : '0',
        }}
        d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
      />
      <path d="M7 16 27 16" />
    </svg>
  )
}

/* ── Project card (dropdown & mobile) ─────────────────────────────── */
function ProjectCard({ proj, onClick }) {
  const { t } = useTranslation()
  const [hovered, setHovered] = useState(false)
  const accent = proj.amber ? '#b89060' : '#d8d8d8'
  const iconBg  = proj.amber ? '#120e06' : '#111111'
  const iconBorder = proj.amber ? '#28200e' : '#242424'

  return (
    <Link
      to={proj.link}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        padding: '12px 14px',
        textDecoration: 'none',
        background: hovered ? '#141414' : 'transparent',
        transition: 'background 0.12s ease',
      }}
    >
      {/* Icon box */}
      <div style={{
        width: 38, height: 38, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: iconBg,
        border: `1px solid ${iconBorder}`,
        marginTop: 1,
        borderRadius: 'var(--radius-sm)',
      }}>
        <proj.Icon size={17} color={accent} strokeWidth={1.75} />
      </div>

      {/* Text */}
      <div>
        <div style={{
          fontSize: 13, fontWeight: 500, lineHeight: 1.4,
          color: proj.amber ? '#b89060' : '#d8d8d8',
          marginBottom: 3,
        }}>
          {proj.nameKey ? t(proj.nameKey) : proj.name}
        </div>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12, color: '#8a8a8a', lineHeight: 1.5,
        }}>
          {t(proj.descKey)}
        </div>
      </div>
    </Link>
  )
}

/* ── Portal mobile menu ────────────────────────────────────────────── */
function MobileMenu({ open, menuRef, label, children }) {
  if (typeof window === 'undefined') return null
  return createPortal(
    <AnimatePresence>
      {open && (
        <m.nav
          ref={menuRef}
          id="mobile-menu"
          aria-label={label}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed',
            top: 60, left: 0, right: 0, bottom: 0,
            zIndex: 99,
            background: '#070707',
            borderTop: '1px solid #242424',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {children}
        </m.nav>
      )}
    </AnimatePresence>,
    document.body,
  )
}

/* ── Main Navbar ───────────────────────────────────────────────────── */
export default function Navbar() {
  const { t, i18n } = useTranslation()
  const location     = useLocation()
  const navigate     = useNavigate()
  const scrolled     = useScrolled(10)
  const [menuOpen,           setMenuOpen]           = useState(false)
  const [dropOpen,           setDropOpen]           = useState(false)
  const [volDropOpen,        setVolDropOpen]        = useState(false)
  const [cvDropOpen,         setCvDropOpen]         = useState(false)
  const [mobileProjects,     setMobileProjects]     = useState(false)
  const [mobileVolunteering, setMobileVolunteering] = useState(false)
  const dropTimer    = useRef(null)
  const volDropTimer = useRef(null)
  const cvDropTimer  = useRef(null)
  const menuRef      = useRef(null)
  const toggleRef    = useRef(null)

  const { path } = splitPath(location.pathname) // the page, whatever its language
  const isHome = path === '/'

  // The home hero has its own Download CV button, so the header one stays
  // hidden while that button is on screen.
  const [heroCvVisible, setHeroCvVisible] = useState(true)
  useEffect(() => {
    const el = isHome && document.getElementById('hero-cv')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setHeroCvVisible(e.isIntersecting), { rootMargin: '-60px 0px 0px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [isHome])

  // While the mobile menu is open: lock scrolling, make the page behind it
  // inert (the header stays usable), start focus on the first item and close
  // on Escape. On close, focus returns to the menu button.
  useEffect(() => {
    if (!menuOpen) return
    const menu = menuRef.current
    const toggle = toggleRef.current
    const behind = document.querySelectorAll('#root main, #root footer')
    const desktop = window.matchMedia('(min-width: 769px)')
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    const onResize = () => { if (desktop.matches) setMenuOpen(false) }

    document.body.style.overflow = 'hidden'
    behind.forEach((el) => { el.inert = true })
    menu?.querySelector('button, a')?.focus()
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)

    return () => {
      document.body.style.overflow = ''
      behind.forEach((el) => { el.inert = false })
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
      const active = document.activeElement
      if (active === document.body || menu?.contains(active)) toggle?.focus({ preventScroll: true })
    }
  }, [menuOpen])

  // Close everything on route change (reset during render, as React recommends
  // for state derived from a changing value, instead of in an effect)
  const [lastPath, setLastPath] = useState(path)
  if (lastPath !== path) {
    setLastPath(path)
    setMenuOpen(false)
    setDropOpen(false)
    setVolDropOpen(false)
    setMobileProjects(false)
    setMobileVolunteering(false)
  }

  // The language button is a link to this page in the other language. Clicked, it
  // changes the texts in place; `replace` keeps Back going to the previous page.
  const nextLang = i18n.language === 'en' ? 'es' : 'en'
  const otherPage = pathIn(nextLang, path)
  const switchLang = async (e) => {
    writeStored('localStorage', 'lang', nextLang)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return // opens in a new tab
    e.preventDefault()
    const target = otherPage + window.location.search + window.location.hash
    try {
      await setLanguage(nextLang)
      navigate(target, { replace: true })
    } catch {
      // The texts did not download, usually because the site was updated while this
      // tab was open. Loading the page gets the new version.
      window.location.assign(target)
    }
  }
  // The middle button opens a new tab without a click event; store the choice there too
  const storeLang = (e) => { if (e.button === 1) writeStored('localStorage', 'lang', nextLang) }
  const langLink = { to: otherPage, hrefLang: nextLang, 'aria-label': t('nav.switchLang'), onClick: switchLang, onAuxClick: storeLang }

  // A menu entry that goes to a section of the home page. It is a real link, so it can
  // be opened in a new tab; on the home page itself it scrolls there.
  const sectionLink = (id) => ({
    to: `/#${id}`,
    onClick: (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      setMenuOpen(false)
      if (!isHome) return
      e.preventDefault()
      const section = document.getElementById(id)
      section?.scrollIntoView({ behavior: scrollBehavior() })
      focusTarget(section)
    },
  })

  const openDrop     = () => { clearTimeout(dropTimer.current);    setDropOpen(true) }
  const closeDrop    = () => { dropTimer.current    = setTimeout(() => setDropOpen(false), 140) }
  const openVolDrop  = () => { clearTimeout(volDropTimer.current); setVolDropOpen(true) }
  const closeVolDrop = () => { volDropTimer.current = setTimeout(() => setVolDropOpen(false), 140) }
  const openCvDrop   = () => { clearTimeout(cvDropTimer.current);  setCvDropOpen(true) }
  const closeCvDrop  = () => { cvDropTimer.current  = setTimeout(() => setCvDropOpen(false), 140) }

  // Keyboard support for the hover menus: focusing the trigger opens the
  // menu, Tab walks into its links, and leaving the group or Escape closes it
  // data-esc-closed: focus returned by Escape must not reopen the menu
  const kbdMenu = (setOpen) => ({
    onFocus: (e) => { if (!e.currentTarget.dataset.escClosed) setOpen(true) },
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        delete e.currentTarget.dataset.escClosed
        setOpen(false)
      }
    },
    onKeyDown: (e) => {
      if (e.key === 'Escape') {
        e.currentTarget.dataset.escClosed = '1'
        setOpen(false)
        e.currentTarget.querySelector('[aria-expanded]')?.focus()
      }
    },
  })

  const simpleLinks = [
    { label: t('nav.about'),      id: 'about'      },
    { label: t('nav.experience'), id: 'experience' },
    { label: t('nav.contact'),    id: 'contact'    },
  ]

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        height: 60,
        borderBottom: `1px solid ${scrolled ? '#242424' : 'transparent'}`,
        background: scrolled ? '#0a0a0a' : 'transparent',
        transition: 'border-color 0.2s ease, background 0.25s ease',
      }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto', padding: '0 24px',
          height: '100%', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 32,
        }}>

          {/* ── Logo */}
          <Link
            to="/"
            className="nav-logo"
            aria-label={t('nav.home')}
            onClick={(e) => {
              if (isHome) {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: scrollBehavior() })
                if (window.location.hash) window.history.replaceState(null, '', pathIn(i18n.language, '/'))
              }
            }}
          >
            <img src="/logo.png" alt="" width={32} height={32} />
          </Link>

          {/* ── Desktop nav */}
          <nav
            className="navbar-desktop"
            style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}
          >
            {simpleLinks.map((lnk) => (
              <NavPill key={lnk.id} {...sectionLink(lnk.id)}>
                {lnk.label}
              </NavPill>
            ))}

            {/* Projects dropdown */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={openDrop}
              onMouseLeave={closeDrop}
              {...kbdMenu(setDropOpen)}
            >
              <NavPill
                active={dropOpen}
                aria-haspopup="true"
                aria-expanded={dropOpen}
                trailingIcon={
                  <ChevronDown
                    size={13}
                    style={{
                      transition: 'transform 0.18s ease',
                      transform: dropOpen ? 'rotate(180deg)' : 'none',
                      opacity: 0.5,
                    }}
                  />
                }
                {...sectionLink('projects')}
              >
                {t('nav.projects')}
              </NavPill>

              <AnimatePresence>
                {dropOpen && (
                  <m.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={openDrop}
                    onMouseLeave={closeDrop}
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 12px)',
                      left: '50%',
                      x: '-50%', // not `transform`: Motion writes that itself
                      width: 560,
                      background: '#0d0d0d',
                      border: '1px solid #242424',
                      padding: 6,
                      zIndex: 200,
                      borderRadius: 'var(--radius-md)',
                    }}
                  >

                    {/* 2-column grid */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 1,
                    }}>
                      {projectLinks.map((proj) => (
                        <ProjectCard
                          key={proj.link}
                          proj={proj}
                          onClick={() => setDropOpen(false)}
                        />
                      ))}
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            {/* Volunteering dropdown */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={openVolDrop}
              onMouseLeave={closeVolDrop}
              {...kbdMenu(setVolDropOpen)}
            >
              <NavPill
                active={volDropOpen}
                aria-haspopup="true"
                aria-expanded={volDropOpen}
                trailingIcon={
                  <ChevronDown
                    size={13}
                    style={{
                      transition: 'transform 0.18s ease',
                      transform: volDropOpen ? 'rotate(180deg)' : 'none',
                      opacity: 0.5,
                    }}
                  />
                }
                onClick={openVolDrop}
              >
                {t('nav.volunteering')}
              </NavPill>

              <AnimatePresence>
                {volDropOpen && (
                  <m.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={openVolDrop}
                    onMouseLeave={closeVolDrop}
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 12px)',
                      left: '50%',
                      x: '-50%', // not `transform`: Motion writes that itself
                      width: 360,
                      background: '#0d0d0d',
                      border: '1px solid #242424',
                      padding: 6,
                      zIndex: 200,
                      borderRadius: 'var(--radius-md)',
                    }}
                  >

                    {/* Single-column list */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {volunteeringLinks.map((proj) => (
                        <ProjectCard
                          key={proj.link}
                          proj={proj}
                          onClick={() => setVolDropOpen(false)}
                        />
                      ))}
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* ── Right actions (desktop) */}
          <div
            className="navbar-desktop"
            style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}
          >
            {/* CV dropdown */}
            <div
              style={{ position: 'relative', visibility: isHome && heroCvVisible ? 'hidden' : 'visible' }}
              onMouseEnter={openCvDrop}
              onMouseLeave={closeCvDrop}
              {...kbdMenu(setCvDropOpen)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={cvDropOpen}
                onClick={openCvDrop}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  border: '1px solid #d8d8d8',
                  padding: '6px 16px',
                  background: 'none',
                  fontSize: 13, fontWeight: 500, color: cvDropOpen ? '#f0f0f0' : '#d8d8d8',
                  cursor: 'pointer',
                  letterSpacing: '0.01em',
                  transition: 'border-color 0.15s ease, color 0.15s ease',
                  borderColor: cvDropOpen ? '#f0f0f0' : '#d8d8d8',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                {t('nav.downloadCV')}
                <ChevronDown
                  size={12}
                  style={{
                    transition: 'transform 0.18s ease',
                    transform: cvDropOpen ? 'rotate(180deg)' : 'none',
                    opacity: 0.6,
                  }}
                />
              </button>

              <AnimatePresence>
                {cvDropOpen && (
                  <m.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={openCvDrop}
                    onMouseLeave={closeCvDrop}
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 10px)',
                      right: 0,
                      width: 180,
                      background: '#0d0d0d',
                      border: '1px solid #242424',
                      zIndex: 200,
                      overflow: 'hidden',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    {[
                      { label: 'English', file: 'Emilio_Guadarrama_Electronics_Semiconductor_CV_EN.pdf' },
                      { label: 'Español', file: 'Emilio_Guadarrama_Electronica_Semiconductores_CV_ES.pdf' },
                    ].map(({ label, file }, i) => (
                      <a
                        key={file}
                        href={`/brand_assets/${file}`}
                        target="_blank" rel="noopener noreferrer"
                        onClick={() => setCvDropOpen(false)}
                        style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          padding: '11px 14px',
                          borderBottom: i === 0 ? '1px solid #1a1a1a' : 'none',
                          textDecoration: 'none',
                          fontSize: 13, color: '#c8c8c8',
                          fontFamily: 'Inter, sans-serif',
                          transition: 'background 0.1s ease, color 0.1s ease',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#141414'; e.currentTarget.style.color = '#f0f0f0' }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#c8c8c8' }}
                      >
                        {label}
                        <span style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 12, color: '#8a8a8a', letterSpacing: '0.06em',
                        }}>
                          PDF ↗
                        </span>
                      </a>
                    ))}
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <RouterLink
              {...langLink}
              style={{
                background: 'none',
                border: '1px solid #242424',
                padding: '5px 10px',
                fontFamily: "'JetBrains Mono', monospace",
                lineHeight: 'normal',
                fontSize: 12, fontWeight: 500, letterSpacing: '0.08em',
                color: '#8a8a8a', cursor: 'pointer',
                transition: 'border-color 0.15s ease, color 0.15s ease',
                borderRadius: 'var(--radius-sm)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#3a3a3a'; e.currentTarget.style.color = '#c8c8c8' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#242424'; e.currentTarget.style.color = '#8a8a8a' }}
            >
              {i18n.language === 'en' ? 'EN' : 'ES'}
            </RouterLink>
          </div>

          {/* ── Mobile hamburger */}
          <button
            ref={toggleRef}
            type="button"
            className="navbar-mobile-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? 'mobile-menu' : undefined}
            style={{
              display: 'none',
              background: 'none',
              border: '1px solid #242424',
              padding: '7px',
              color: '#c8c8c8',
              cursor: 'pointer',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'border-color 0.15s ease',
              borderRadius: 'var(--radius-sm)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#3a3a3a')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#242424')}
          >
            <MenuToggleIcon open={menuOpen} duration={280} />
          </button>
        </div>

      </header>

      {/* ── Portal mobile menu */}
      <MobileMenu open={menuOpen} menuRef={menuRef} label={t('nav.menu')}>
        <div style={{ padding: '16px 24px', flex: 1 }}>

          {/* Simple links */}
          <div style={{ marginBottom: 8 }}>
            {simpleLinks.map((lnk) => (
              <Link
                key={lnk.id}
                {...sectionLink(lnk.id)}
                style={{
                  display: 'block', lineHeight: 'normal', textDecoration: 'none',
                  borderBottom: '1px solid #1a1a1a',
                  padding: '15px 0',
                  fontSize: 16, color: '#c8c8c8',
                  cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f0f0f0')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#c8c8c8')}
              >
                {lnk.label}
              </Link>
            ))}
          </div>

          {/* Projects accordion */}
          <MobileAccordion
            id="mobile-projects"
            label={t('nav.projects')}
            open={mobileProjects}
            onToggle={() => setMobileProjects(!mobileProjects)}
          >
            {projectLinks.map((proj) => (
              <ProjectCard key={proj.link} proj={proj} onClick={() => setMenuOpen(false)} />
            ))}
          </MobileAccordion>

          {/* Volunteering accordion */}
          <MobileAccordion
            id="mobile-volunteering"
            label={t('nav.volunteering')}
            open={mobileVolunteering}
            onToggle={() => setMobileVolunteering(!mobileVolunteering)}
          >
            {volunteeringLinks.map((proj) => (
              <ProjectCard key={proj.link} proj={proj} onClick={() => setMenuOpen(false)} />
            ))}
          </MobileAccordion>
        </div>

        {/* Bottom actions */}
        <div style={{
          padding: '16px 24px 32px',
          borderTop: '1px solid #1a1a1a',
          display: 'flex',
          gap: 12,
        }}>
          <RouterLink
            {...langLink}
            style={{
              background: 'none',
              border: '1px solid #242424',
              padding: '9px 16px',
              fontFamily: "'JetBrains Mono', monospace",
              lineHeight: 'normal',
              display: 'flex', alignItems: 'center',
              fontSize: 12, letterSpacing: '0.08em',
              color: '#8a8a8a', cursor: 'pointer',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            {i18n.language === 'en' ? 'EN' : 'ES'}
          </RouterLink>
          <a
            href="/brand_assets/Emilio_Guadarrama_Electronics_Semiconductor_CV_EN.pdf"
            target="_blank" rel="noopener noreferrer"
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              border: '1px solid #d8d8d8',
              padding: '9px 12px',
              fontSize: 13, fontWeight: 500, color: '#d8d8d8',
              textDecoration: 'none', textAlign: 'center',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            CV EN <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#8a8a8a' }}>PDF ↗</span>
          </a>
          <a
            href="/brand_assets/Emilio_Guadarrama_Electronica_Semiconductores_CV_ES.pdf"
            target="_blank" rel="noopener noreferrer"
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              border: '1px solid #d8d8d8',
              padding: '9px 12px',
              fontSize: 13, fontWeight: 500, color: '#d8d8d8',
              textDecoration: 'none', textAlign: 'center',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            CV ES <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#8a8a8a' }}>PDF ↗</span>
          </a>
        </div>
      </MobileMenu>
    </>
  )
}

/* ── Mobile accordion section ─────────────────────────────────────── */
function MobileAccordion({ id, label, open, onToggle, children }) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        style={{
          display: 'flex', width: '100%',
          alignItems: 'center', justifyContent: 'space-between',
          background: 'none', border: 'none',
          borderBottom: '1px solid #1a1a1a',
          padding: '15px 0',
          fontSize: 16, color: '#c8c8c8',
          cursor: 'pointer',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {label}
        <ChevronDown
          size={14}
          style={{
            transition: 'transform 0.18s ease',
            transform: open ? 'rotate(180deg)' : 'none',
            opacity: 0.5,
            color: '#c8c8c8',
          }}
        />
      </button>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <m.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ paddingTop: 4, paddingBottom: 4, borderBottom: '1px solid #1a1a1a' }}>
                {children}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ── Nav pill: a link when it has `to`, else a button ────────────────────────────────────────── */
function NavPill({ children, to, onClick, active, trailingIcon, ...aria }) {
  const [hovered, setHovered] = useState(false)
  const lit = active || hovered
  const Tag = to ? Link : 'button'
  return (
    <Tag
      {...(to ? { to } : { type: 'button' })}
      {...aria}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        background: lit ? '#141414' : 'none',
        border: '1px solid',
        borderColor: lit ? '#2a2a2a' : 'transparent',
        padding: '6px 12px',
        fontSize: 14, lineHeight: 'normal', color: lit ? '#f0f0f0' : '#c8c8c8',
        textDecoration: 'none',
        cursor: 'pointer',
        fontFamily: 'Inter, sans-serif',
        transition: 'background 0.12s ease, border-color 0.12s ease, color 0.12s ease',
        whiteSpace: 'nowrap',
        borderRadius: 'var(--radius-sm)',
      }}
    >
      {children}
      {trailingIcon}
    </Tag>
  )
}
