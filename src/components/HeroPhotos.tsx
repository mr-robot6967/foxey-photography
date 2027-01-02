import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { PauseIcon, PlayIcon } from 'lucide-react'
import { HERO_PHOTOS } from '@/data'
import { photo } from '@/lib/photo'
import { shuffle } from '@/lib/shuffle'

const EVERY = 6000 // milliseconds each photo stays
type Layer = { id: number; i: number }

/** After the opening photo, others fade in one by one in a random order, and never stop until paused. */
export default function HeroPhotos() {
  const [layers, setLayers] = useState<Layer[]>([]) // the photo before, and the one fading in over it
  const [paused, setPaused] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const queue = useRef<number[]>([])
  const now = useRef(0) // the opening photo is the first in the list
  const count = useRef(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true)
  }, [])

  useEffect(() => {
    if (paused || !box.current) return
    let gone = false, seen = true, timer = 0
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting })
    io.observe(box.current)
    const wait = () => { timer = window.setTimeout(next, EVERY) }
    const next = async () => {
      if (!seen || document.hidden) return wait()
      // every photo gets a turn before any comes back, and never the same one twice in a row
      if (!queue.current.length) queue.current = shuffle(HERO_PHOTOS.map((_, i) => i).filter(i => i !== now.current))
      const i = queue.current.shift()!
      const { src, srcSet } = photo(HERO_PHOTOS[i].img)
      const im = new Image()
      im.sizes = SIZES
      if (srcSet) im.srcset = srcSet
      im.src = src
      // only fade to a photo that has fully arrived; on a bad connection the present one stays
      const ok = await im.decode().then(() => true, () => false)
      if (gone) return
      if (ok) { now.current = i; setLayers(l => [...l.slice(-1), { id: ++count.current, i }]) }
      wait()
    }
    wait()
    return () => { gone = true; clearTimeout(timer); io.disconnect() }
  }, [paused])

  return (
    <div ref={box} className="hero-more">
      {layers.map(({ id, i }, n) => {
        const p = HERO_PHOTOS[i]
        const { src, srcSet } = photo(p.img)
        return <img key={id} sizes={SIZES} srcSet={srcSet} src={src} alt={n === layers.length - 1 ? p.alt : ''}
          style={{ '--at': p.at, '--at-wide': p.wide } as CSSProperties} />
      })}
      <button type="button" className="hero-pause" onClick={() => setPaused(p => !p)} aria-label={paused ? 'Start changing photos' : 'Stop changing photos'}>
        {paused ? <PlayIcon className="size-4 fill-current" /> : <PauseIcon className="size-4 fill-current" />}
      </button>
    </div>
  )
}
const SIZES = '(max-width: 767px) min(192vw, 84vh), max(100vw, 150vh)' // the photos are cropped, so wider than the screen
