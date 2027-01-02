// Runs after `vite build`: writes the service pages and guides (scripts/content.mjs) into dist,
// lists the guides on the blog page and adds everything to the sitemap.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { GUIDES, SERVICES } from './content.mjs'

const SITE = 'https://foxeyphotography.com'
const WA = 'https://wa.me/918142720212'
const photos = JSON.parse(readFileSync('src/photos.json', 'utf8'))
const blog = readFileSync('dist/blog/index.html', 'utf8')
// the header and footer come from the blog page, so they only need changing in one place
const part = tag => {
  const found = blog.match(new RegExp(`<${tag}>[\\s\\S]*?</${tag}>`))
  if (!found) throw new Error(`dist/blog/index.html has no <${tag}>`)
  return found[0]
}
const header = part('header').replace(' aria-current="page"', '')
const footer = part('footer')

const esc = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const pretty = d => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function img(name, alt, attrs = '') {
  const p = photos[name]
  if (!p) throw new Error(`No photo called ${name} in src/photos.json`)
  return `<img src="/img/${p.file}" srcset="${p.widths.map(w => `/img/hd/${name}-${w}.webp ${w}w`).join(', ')}" sizes="(min-width: 760px) 724px, 92vw" width="${p.w}" height="${p.h}" alt="${esc(alt)}"${attrs}>`
}
const block = b => {
  if (typeof b === 'string') return `<p>${b}</p>`
  const [kind, a, alt, caption] = b
  if (kind === 'h') return `<h2>${a}</h2>`
  if (kind === 'list') return `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`
  if (kind === 'img') return `<figure>${img(a, alt, ' loading="lazy"')}<figcaption>${caption}</figcaption></figure>`
  if (kind === 'films') return `<div class="films">${a.map(([id, t]) => `<a href="https://youtu.be/${id}" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" width="1280" height="720" loading="lazy"><span>▶ ${t}</span></a>`).join('')}</div>`
  throw new Error(`Unknown block: ${kind}`)
}
const coverOf = p => (p.cover
  ? { html: img(...p.cover, ' class="cover" fetchpriority="high"'), url: `${SITE}/img/${photos[p.cover[0]].file}` }
  : { html: '', url: `https://i.ytimg.com/vi/${p.poster}/maxresdefault.jpg` })
const card = (href, p, meta, text) => `<a class="card" href="${href}">${p.cover ? img(...p.cover, ' loading="lazy"') : ''}<div><span class="meta">${meta}</span><h2>${p.title}</h2><p>${text}</p></div></a>`

function page({ path, p, meta, lead, data, crumbs, after }) {
  const cover = coverOf(p)
  const url = SITE + path
  const trail = { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + to })) }
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': [{ ...data, url, image: cover.url, description: p.description }, trail] }).replaceAll('<', '\\u003c')
  const ask = `${WA}?text=${encodeURIComponent(p.ask ?? 'Hi Foxey Photography! I read your guide and would like to ask about a shoot. Date and place:')}`
  const html = `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)} | Foxey Photography</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96">
<link rel="manifest" href="/site.webmanifest">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#120c0e">
<meta property="og:type" content="${p.date ? 'article' : 'website'}">
<meta property="og:site_name" content="Foxey Photography">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${cover.url}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${ld}</script>
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/css/blog.css">
</head>
<body>
${header}
<main class="wrap narrow">
  <article>
    <div class="intro">
      <span class="meta">${meta}</span>
      <h1>${p.title}</h1>
      ${lead ? `<p>${lead}</p>` : ''}
    </div>
    ${cover.html}
    ${p.body.map(block).join('\n    ')}
    <div class="cta">
      <h3>Is your date free?</h3>
      <p>Send us the date and place on WhatsApp and we’ll reply with a quote.</p>
      <div class="cta-row"><a class="btn fill" href="${ask}" target="_blank" rel="noopener">Ask on WhatsApp</a><a class="btn" href="/#contact">Use the quote form</a></div>
    </div>
  </article>
  ${after}
</main>
${footer}
</body>
</html>
`
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}index.html`, html)
}

const studio = { '@type': 'ProfessionalService', name: 'Foxey Photography', url: `${SITE}/`, telephone: '+918142720212', address: { '@type': 'PostalAddress', addressLocality: 'Visakhapatnam', addressRegion: 'Andhra Pradesh', addressCountry: 'IN' } }
const links = (title, items) => `<nav class="more" aria-label="${title}"><h2>${title}</h2><ul>${items.map(([to, name]) => `<li><a href="${to}">${name}</a></li>`).join('')}</ul></nav>`
const paths = []

for (const s of SERVICES) {
  const path = `/${s.slug}/`
  paths.push(path)
  const guides = GUIDES.filter(g => g.service === s.slug).map(g => [`/blog/${g.slug}/`, g.title])
  page({
    path, p: s, meta: 'Services', lead: s.intro, crumbs: [['Home', '/'], [s.name, path]],
    data: { '@type': 'Service', name: s.name, provider: studio, areaServed: 'Visakhapatnam' },
    after: links('See also', [...guides, ...SERVICES.filter(o => o !== s).map(o => [`/${o.slug}/`, o.name])]),
  })
}
for (const g of GUIDES) {
  const path = `/blog/${g.slug}/`
  paths.push(path)
  const s = SERVICES.find(x => x.slug === g.service)
  page({
    path, p: g, meta: `${pretty(g.date)} · ${g.topic}`, crumbs: [['Home', '/'], ['Blog', '/blog/'], [g.title, path]],
    data: { '@type': 'BlogPosting', headline: g.title, datePublished: g.date, author: studio, publisher: studio },
    after: links('Read next', [...GUIDES.filter(o => o !== g).map(o => [`/blog/${o.slug}/`, o.title]), [`/${s.slug}/`, s.name]]),
  })
}

const empty = /<p class="empty">[\s\S]*?<\/p>/
if (!empty.test(blog)) throw new Error('The blog page has no "empty" line to replace with the guides')
writeFileSync('dist/blog/index.html', blog.replace(empty, () => GUIDES.map(g => card(`/blog/${g.slug}/`, g, `${pretty(g.date)} · ${g.topic}`, g.description)).join('\n    ')))

const map = readFileSync('dist/sitemap.xml', 'utf8')
writeFileSync('dist/sitemap.xml', map.replace('</urlset>', () => `${paths.map(p => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>`))
console.log(`${paths.length} extra pages written`)
