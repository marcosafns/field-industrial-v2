import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { headFor, routes } from './data/seo'

/** Usado só no build (scripts/prerender.mjs): gera o HTML de cada página. */
export function render(path: string) {
  const html = renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  )
  return { html, head: headFor(path) }
}

export { routes }
