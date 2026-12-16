import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

/** Renders the whole page to HTML. Used only at build time by scripts/prerender.js. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
