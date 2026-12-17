// Runs after `vite build`: writes the rendered page inside dist/index.html, so
// search engines, link previews and visitors without JavaScript get the content.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { build } from 'vite'

const ROOT = '<div id="root"></div>'
const page = new URL('../dist/index.html', import.meta.url)
const serverDir = new URL('../dist-ssr/', import.meta.url)

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: 'dist-ssr', copyPublicDir: false },
})

const { render } = await import(new URL('entry-server.js', serverDir).href)
const html = await readFile(page, 'utf8')
if (!html.includes(ROOT)) throw new Error(`No se encontró ${ROOT} en dist/index.html`)

await writeFile(page, html.replace(ROOT, () => `<div id="root">${render()}</div>`))
await rm(serverDir, { recursive: true, force: true })
console.log('✓ HTML pre-renderizado en dist/index.html')
