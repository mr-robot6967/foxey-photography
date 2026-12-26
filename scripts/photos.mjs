// Makes small, fast copies of every photo in public/img so phones don't download the big ones.
// Run `npm run photos` after adding or changing a photo. Needs cwebp (brew install webp) and macOS.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const WIDTHS = [480, 800, 1200, 1900]
const src = path.resolve('public/img')
const out = path.join(src, 'sizes')
mkdirSync(out, { recursive: true })

const manifest = {}
for (const file of readdirSync(src).filter(f => /\.jpe?g$/i.test(f)).sort()) {
  const from = path.join(src, file)
  const name = file.replace(/\.jpe?g$/i, '')
  const info = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', from], { encoding: 'utf8' })
  const w = Number(/pixelWidth: (\d+)/.exec(info)[1])
  const h = Number(/pixelHeight: (\d+)/.exec(info)[1])
  const widths = [...new Set(WIDTHS.map(x => Math.min(x, w)))]
  for (const width of widths) {
    const to = path.join(out, `${name}-${width}.webp`)
    if (existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs) continue
    execFileSync('cwebp', ['-quiet', '-q', '80', '-m', '6', '-resize', String(width), '0', from, '-o', to])
  }
  manifest[name] = { file, w, h, widths }
}
writeFileSync('src/photos.json', JSON.stringify(manifest, null, 2) + '\n')
console.log(`${Object.keys(manifest).length} photos ready`)
