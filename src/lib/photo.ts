import manifest from '@/photos.json'

type Entry = { file: string; w: number; h: number; widths: number[] }
const all = manifest as Record<string, Entry>

/** Everything an <img> needs for a photo in public/img: phones get a small copy, big screens a sharp one. */
export function photo(name: string) {
  const p = all[name]
  // a photo that `npm run photos` hasn't seen yet still shows, just at full size
  if (!p) return { src: `/img/${name}.jpg` }
  return {
    src: `/img/${p.file}`,
    srcSet: p.widths.map(w => `/img/sizes/${name}-${w}.webp ${w}w`).join(', '),
    width: p.w,
    height: p.h,
  }
}
