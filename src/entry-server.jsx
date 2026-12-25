// Renders each page to HTML for scripts/prerender-routes.mjs. Build time only.
import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { text } from 'node:stream/consumers'
import { StaticRouter } from 'react-router-dom'
import { setLanguage } from './i18n/index.js'
import { splitPath } from './seo/routes.js'
import Root from './Root.jsx'

// Waits for the page's own file (pages are lazy), unlike renderToString
export async function renderPage(address) {
  await setLanguage(splitPath(address).lang)
  const errors = []
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={address}>
        <Root />
      </StaticRouter>
    </StrictMode>,
    {
      onError: (error) => { errors.push(error) },
      // Large pages would otherwise arrive as "loading…" plus a script that swaps them in
      progressiveChunkSize: Number.MAX_SAFE_INTEGER,
    },
  )
  const html = await text(prelude)
  if (errors.length) throw errors[0]
  return html
}
