// Renders the home page to HTML for scripts/prerender-routes.mjs. Build time only.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import i18n from './i18n/index.js'
import Root from './Root.jsx'

export function renderHome(lang) {
  i18n.changeLanguage(lang)
  return renderToString(
    <StrictMode>
      <StaticRouter location="/">
        <Root />
      </StaticRouter>
    </StrictMode>,
  )
}
