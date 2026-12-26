import { useEffect, useRef, useState } from 'react'

const HOST = 'https://www.youtube-nocookie.com'

/** Say whether the cursor has rested on something long enough to mean it. Touch screens never trigger it. */
export function useRest(ms = 300) {
  const [resting, setResting] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  return {
    resting,
    stop: () => { clearTimeout(timer.current); setResting(false) },
    handlers: {
      onPointerEnter: (e: { pointerType: string }) => {
        if (e.pointerType !== 'mouse' || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return
        clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setResting(true), ms)
      },
      onPointerLeave: () => { clearTimeout(timer.current); setResting(false) },
    },
  }
}

/**
 * True while an element is on screen or about to be, so its film can start by itself. It stays false for
 * people who asked for less motion or are saving data: they keep the photo and can still press play.
 */
export function useNear<E extends Element>() {
  const ref = useRef<E>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '100% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return { ref, near }
}

/** A silent YouTube preview. It fades in only once the film is really playing, so the photo stays until then. */
export default function FilmPreview({ id, loop, settle = 0 }: { id: string; loop?: boolean; settle?: number }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  // YouTube shows its own buttons for the first few seconds; `settle` keeps the photo up until they have gone
  useEffect(() => {
    if (!started) return
    const timer = setTimeout(() => setPlaying(true), settle)
    return () => clearTimeout(timer)
  }, [started, settle])
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== HOST || e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return
      try {
        const d = JSON.parse(e.data)
        if (d.info === 1 || d.info?.playerState === 1) setStarted(true)
      } catch { /* not a player message */ }
    }
    window.addEventListener('message', on)
    return () => window.removeEventListener('message', on)
  }, [])
  const q = new URLSearchParams({ autoplay: '1', mute: '1', controls: '0', playsinline: '1', rel: '0', start: '10', disablekb: '1', fs: '0', enablejsapi: '1', origin: location.origin, ...(loop && { loop: '1', playlist: id }) })
  return (
    <span className="film-preview" data-playing={playing || undefined} aria-hidden="true">
      <iframe ref={frame} src={`${HOST}/embed/${id}?${q}`} title="" tabIndex={-1} allow="autoplay; encrypted-media" referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id, channel: 'widget' }), HOST)} />
    </span>
  )
}
