import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import './i18n/index.js'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* reducedMotion="user": visitors who ask for less motion get no slides or scale, only fades */}
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
      {/* Page views in Vercel Web Analytics; sends nothing from the dev server */}
      <Analytics />
      {/* Load times from real visits, in Vercel Speed Insights */}
      <SpeedInsights />
    </BrowserRouter>
  </StrictMode>,
)
