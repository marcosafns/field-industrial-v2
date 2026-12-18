import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.tsx'
import { resolvePath } from './lib/routing'
import { routeByPath } from './data/seo'

const root = document.getElementById('root')!
const path = resolvePath(location.pathname)
const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
)

if (root.firstElementChild) {
  // Página pré-renderizada no build: o React só assume o HTML existente.
  hydrateRoot(root, app)
} else {
  // Servidor de desenvolvimento: renderiza do zero.
  document.title = routeByPath[path].title
  createRoot(root).render(app)
}
