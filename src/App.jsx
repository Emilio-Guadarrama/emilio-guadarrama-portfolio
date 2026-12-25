import { lazy, Suspense, useEffect, useRef } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BootScreen from './components/BootScreen'
import Cursor from './components/Cursor'
import ScrollManager from './components/ScrollManager'
import SkipLink from './components/SkipLink'
import RouteMeta from './components/RouteMeta'
import RouteErrorBoundary from './components/RouteErrorBoundary'
import PageLoading from './components/PageLoading'
import Home from './pages/Home'
// Subpages load on demand so the first visit only downloads Home
const IGNIS     = lazy(() => import('./pages/IGNIS'))
const MAGNIS    = lazy(() => import('./pages/MAGNIS'))
const Satellite = lazy(() => import('./pages/Satellite'))
const Ignitia   = lazy(() => import('./pages/Ignitia'))
const FRC       = lazy(() => import('./pages/FRC'))
const Radar     = lazy(() => import('./pages/Radar'))
const TECHO     = lazy(() => import('./pages/TECHO'))
const FIFAWC    = lazy(() => import('./pages/FIFAWC'))
const NotFound  = lazy(() => import('./pages/NotFound'))
import { setLanguage } from './i18n'
import { pathIn, splitPath } from './seo/routes'
import { readStored } from './utils/storage'
import './App.css'

export default function App() {
  const location = useLocation()
  const { lang, path } = splitPath(location.pathname)

  const navigate = useNavigate()

  // Back and Forward can lead to a page in the other language. A visitor who chose
  // Spanish gets the Spanish one, like when opening an English address (the script in
  // scripts/prerender-routes.mjs). If the texts do not download, the page stays in the
  // language it is in.
  useEffect(() => {
    if (lang === 'en' && readStored('localStorage', 'lang') === 'es') {
      const { pathname, search, hash } = window.location
      navigate(pathIn('es', splitPath(pathname).path) + search + hash, { replace: true })
      return
    }
    setLanguage(lang).catch(() => {})
  }, [lang, navigate])

  // Back or Forward pressed before React had started changed the address without the
  // router hearing it. Tell it, or the old page would stay under the new address.
  const startedAt = useRef(location.pathname)
  useEffect(() => {
    if (window.location.pathname === startedAt.current) return
    window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }))
  }, [])

  return (
    <>
      <SkipLink />
      <ScrollManager />
      <RouteMeta />
      <Cursor />
      <BootScreen />

      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main id="main-content" tabIndex={-1} style={{ flex: 1 }}>
          {/* Keyed by path so a failed page clears when the visitor goes elsewhere */}
          <RouteErrorBoundary key={path}>
          <Suspense fallback={<PageLoading />}>
          {/* Both languages use the same routes, so changing language only changes the
              texts: the page stays mounted and the visitor stays where they were */}
          <Routes location={{ ...location, pathname: path }}>
            <Route path="/"                    element={<Home />} />
            <Route path="/projects/ignis"      element={<IGNIS />} />
            <Route path="/projects/fc-2026"    element={<Navigate to={pathIn(lang, '/projects/ignis')} replace />} />
            <Route path="/projects/magnis"     element={<MAGNIS />} />
            <Route path="/projects/satellite"  element={<Satellite />} />
            <Route path="/projects/ignitia"    element={<Ignitia />} />
            <Route path="/projects/frc"        element={<FRC />} />
            <Route path="/projects/radar"       element={<Radar />} />
            <Route path="/volunteering/techo"    element={<TECHO />} />
            <Route path="/volunteering/fifa-wc"  element={<FIFAWC />} />
            <Route path="*"                      element={<NotFound />} />
          </Routes>
          </Suspense>
          </RouteErrorBoundary>
        </main>
        <Footer />
      </div>
    </>
  )
}
