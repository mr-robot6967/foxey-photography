import { useCallback, useEffect, useRef, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon, XIcon } from 'lucide-react'
import { photo } from '@/lib/photo'
import { shuffle } from '@/lib/shuffle'
import { SocialIcon } from '@/components/SocialIcon'
import { flushSync } from 'react-dom'
import { flash, morph } from '@/lib/camera'

const share = (title: string) => `https://wa.me/?text=${encodeURIComponent(`${title}, photographed by Foxey Photography: https://foxeyphotography.com/#portfolio`)}`

type Photo = { img: string; title: string; alt: string }
const SPEED = 55 // pixels a second
const COPIES = [0, 1, 2] // the middle one is home, so there is always a full set to swipe to on both sides

/** Photos slide by on their own, stop under the cursor, can be swiped or scrolled, and open large. */
export default function PhotoSlider({ photos: all }: { photos: Photo[] }) {
  const [photos, setPhotos] = useState(all)
  const box = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const hold = useRef({ hover: false, focus: false, until: 0, open: false, off: false })
  const [paused, setPaused] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  hold.current.open = open !== null
  hold.current.off = paused

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true)
  }, [])

  useEffect(() => {
    const el = box.current, tr = track.current
    if (!el || !tr) return
    let raf = 0, last = 0, x = 0, speed = 0, visible = false, driving = false
    const set = () => tr.scrollWidth / COPIES.length
    const home = () => { const w = set(); if (w > 0) { x = w + (((el.scrollLeft % w) + w) % w); el.scrollLeft = x } }
    const tick = (now: number) => {
      raf = visible ? requestAnimationFrame(tick) : 0
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      const h = hold.current
      const stop = h.hover || h.focus || h.open || h.off || now < h.until
      // glide to a stop and back up to speed instead of jerking
      speed += ((stop ? 0 : SPEED) - speed) * (1 - Math.exp(-dt * (stop ? 14 : 3)))
      if (speed < 0.5 && stop) { speed = 0; if (driving) { driving = false; tr.style.transform = '' } return }
      if (!driving) { driving = true; home() }
      x += speed * dt
      if (x >= set() * 2) x -= set()
      const whole = Math.floor(x)
      el.scrollLeft = whole
      tr.style.transform = `translate3d(${whole - x}px,0,0)` // the part of a pixel that scrolling can't show
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      // a new random order whenever the strip is out of sight, so each look starts differently
      if (!visible && !hold.current.open && !el.contains(document.activeElement)) setPhotos(shuffle)
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(tick) }
    })
    io.observe(el)
    home()
    const touched = () => { hold.current.until = performance.now() + 2500 }
    const wheel = (e: WheelEvent) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) touched() }
    const down = () => { hold.current.until = Infinity }
    el.addEventListener('touchstart', down, { passive: true })
    el.addEventListener('touchend', touched, { passive: true })
    el.addEventListener('touchcancel', touched, { passive: true })
    el.addEventListener('wheel', wheel, { passive: true })
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      el.removeEventListener('touchstart', down); el.removeEventListener('touchend', touched)
      el.removeEventListener('touchcancel', touched); el.removeEventListener('wheel', wheel)
    }
  }, [])

  return (
    <div>
      <div ref={box} className="slider" role="group" aria-label="Portfolio photos">
        <div ref={track} className="slider-track">
          {COPIES.map(c => photos.map((p, i) => {
            const real = c === 1
            const { width = 1, height = 1, ...img } = photo(p.img)
            return (
              <button key={`${c}-${p.img}`} type="button" className="slide" data-cursor="View" data-i={i} tabIndex={real ? 0 : -1} aria-hidden={real ? undefined : true}
                style={{ aspectRatio: `${width} / ${height}` }} onClick={e => {
                  if (!morph(e.currentTarget.querySelector('img'), () => flushSync(() => setOpen(i)), () => document.querySelector<HTMLImageElement>(`.viewer-strip > div:nth-child(${i + 1}) img`))) flash()
                }}
                onPointerEnter={e => { if (e.pointerType === 'mouse') hold.current.hover = true }}
                onPointerLeave={() => { hold.current.hover = false }}
                onFocus={e => { if (e.currentTarget.matches(':focus-visible')) hold.current.focus = true }}
                onBlur={() => { hold.current.focus = false }}>
                <img {...img} className="develop" width={width} height={height} alt={real ? p.alt : ''} loading="lazy" decoding="async" draggable={false}
                  sizes={`calc(clamp(300px, 60vh, 580px) * ${(width / height).toFixed(3)})`} />
                <span className="slide-name">{p.title}</span>
              </button>
            )
          }))}
        </div>
      </div>
      <div className="wrap mt-4">
        <button type="button" onClick={() => setPaused(p => !p)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-base text-soft hover:text-ink">
          {paused ? <PlayIcon className="size-4 fill-current" /> : <PauseIcon className="size-4 fill-current" />} {paused ? 'Start sliding' : 'Stop sliding'}
        </button>
      </div>
      <Viewer photos={photos} at={open} onClose={n => open !== null && morph(document.querySelector(`.viewer-strip > div:nth-child(${n + 1}) img`), () => flushSync(() => setOpen(null)),
        // back to whichever copy of that photo is on screen now
        () => [...document.querySelectorAll<HTMLImageElement>(`.slide[data-i="${n}"] img`)].find(im => { const r = im.getBoundingClientRect(); return r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight }))} />
    </div>
  )
}

/** Full-screen photos: swipe on phones, arrows on computers. */
function Viewer({ photos, at, onClose }: { photos: Photo[]; at: number | null; onClose: (now: number) => void }) {
  const strip = useRef<HTMLDivElement | null>(null)
  const [now, setNow] = useState(0)
  const start = useCallback((el: HTMLDivElement | null) => {
    strip.current = el
    if (el && at !== null) { el.scrollTo({ left: at * el.clientWidth, behavior: 'instant' }); setNow(at) }
  }, [at])
  const go = (d: number) => {
    const el = strip.current
    if (el) el.scrollTo({ left: ((now + d + photos.length) % photos.length) * el.clientWidth, behavior: 'smooth' })
  }
  const round = 'grid size-12 cursor-pointer place-items-center rounded-full bg-black/60 text-white hover:bg-ember hover:text-[#1a1012]'
  return (
    <Dialog.Root open={at !== null} onOpenChange={o => !o && onClose(now)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="viewer-back" />
        <Dialog.Popup className="viewer" aria-label="Portfolio photo" onKeyDown={e => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
        }}>
          <div ref={start} className="viewer-strip" onScroll={e => setNow(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            onClick={e => { if (!(e.target as HTMLElement).closest('img')) onClose(now) }}>
            {photos.map((p, i) => <div key={p.img}><img {...photo(p.img)} sizes="100vw" alt={p.alt} loading={Math.abs(i - (at ?? 0)) < 2 ? 'eager' : 'lazy'} draggable={false} /></div>)}
          </div>
          <div className="viewer-name">
            <p aria-live="polite">{photos[now]?.title} <span className="ms-2 opacity-70">{now + 1} of {photos.length}</span></p>
            <a href={share(photos[now]?.title ?? 'A photo')} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-4 text-[15px] font-bold text-white no-underline hover:bg-white/10">
              <SocialIcon kind="wa" className="size-5" /> Send to family
            </a>
          </div>
          <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={`${round} absolute top-1/2 left-4 -mt-6 max-md:hidden!`}><ChevronLeftIcon /></button>
          <button type="button" aria-label="Next photo" onClick={() => go(1)} className={`${round} absolute top-1/2 right-4 -mt-6 max-md:hidden!`}><ChevronRightIcon /></button>
          <Dialog.Close aria-label="Close" className={`${round} absolute top-[max(12px,env(safe-area-inset-top))] right-[max(12px,env(safe-area-inset-right))]`}><XIcon /></Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
