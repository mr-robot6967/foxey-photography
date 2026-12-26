// Runs after `vite build`: writes the page's text into dist/index.html, so it shows before the JavaScript loads
// and search engines and WhatsApp previews can read it.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import('../.ssr/entry-server.js')
const file = 'dist/index.html'
const page = readFileSync(file, 'utf8')
const slot = '<div id="root"></div>'
if (!page.includes(slot)) throw new Error('dist/index.html has no empty #root to fill')
const html = await render()
if (!html.includes('<h1')) throw new Error('The rendered page has no headline')
writeFileSync(file, page.replace(slot, () => `<div id="root">${html}</div>`))
rmSync('.ssr', { recursive: true, force: true })
console.log(`dist/index.html filled in (${Math.round(html.length / 1024)} KB of page)`)
process.exit(0)
