import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Global styles first, so each component's CSS Module can override them.
import './styles/global.css'
import App from './App'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('No se encontró el elemento #root en index.html')
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build already has the HTML (scripts/prerender.js): React only
// takes it over. In development the root is empty, so it renders from scratch.
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
