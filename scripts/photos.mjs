// Makes the website copies of every photo in photos/ (the large originals, which are not uploaded).
// Quality stays high at every size; visitors just don't download more pixels than their screen can show.
// Run `npm run photos` after adding a photo. Replacing one? Give it a new name: browsers keep the old for 7 days.
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const WIDTHS = [480, 800, 1200, 1600, 2048, 2560]
const src = path.resolve('photos')
const out = path.resolve('public/img/hd')
mkdirSync(out, { recursive: true })

const manifest = {}
for (const file of readdirSync(src).filter(f => /\.jpe?g$/i.test(f)).sort()) {
  const from = path.join(src, file)
  const name = file.replace(/\.jpe?g$/i, '')
  const { width: w, height: h } = await sharp(from).metadata()
  const widths = [...new Set(WIDTHS.map(x => Math.min(x, w)))]
  const fresh = to => existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs
  await Promise.all([
    ...widths.map(width => {
      const to = path.join(out, `${name}-${width}.webp`)
      return fresh(to) || sharp(from).resize({ width, kernel: 'lanczos3' }).webp({ quality: 90, smartSubsample: true, effort: 5 }).toFile(to)
    }),
    // for old browsers and link previews
    fresh(path.join(out, `${name}.jpg`)) || sharp(from).resize({ width: Math.min(w, 1920) }).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(out, `${name}.jpg`)),
  ])
  manifest[name] = { file: `hd/${name}.jpg`, w, h, widths }
}
writeFileSync('src/photos.json', JSON.stringify(manifest, null, 2) + '\n')
console.log(`${Object.keys(manifest).length} photos ready`)
