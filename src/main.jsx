import { StrictMode, startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import i18n from './i18n/index.js'
import './index.css'
import Root from './Root.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <Root extras={(
        <>
          {/* Page views in Vercel Web Analytics; sends nothing from the dev server */}
          <Analytics />
          {/* Load times from real visits, in Vercel Speed Insights */}
          <SpeedInsights />
        </>
      )} />
    </BrowserRouter>
  </StrictMode>
)

// The build writes each page into its HTML (scripts/prerender-routes.mjs) and marks
// it with its language: attach to that markup. On unknown addresses, and on the
// dev server, render from scratch.
if (container.dataset.prerendered === i18n.language) {
  // As a transition, so React works in short slices and the page keeps responding
  startTransition(() => { hydrateRoot(container, app) })
} else {
  createRoot(container).render(app)
}
