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
 * For a film that starts by itself. `near`: it is on screen or within three screens. `ready`: the page has finished loading
 * (or the film is already near), so the player can be fetched ahead of time; YouTube often needs 8 seconds.
 * Both stay false for people who asked for less motion or are saving data: they keep the photo and can press play.
 */
export function useNear<E extends Element>() {
  const ref = useRef<E>(null)
  const [near, setNear] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return
    const io = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (e.isIntersecting) setReady(true) }, { rootMargin: '300% 0px' })
    io.observe(ref.current)
    let timer = 0
    const soon = () => { timer = window.setTimeout(() => setReady(true), 100) }
    if (document.readyState === 'complete') soon()
    else window.addEventListener('load', soon, { once: true })
    return () => { io.disconnect(); clearTimeout(timer); window.removeEventListener('load', soon) }
  }, [])
  return { ref, near, ready }
}

/** A silent YouTube preview. It fades in only once the film is really playing, so the photo stays until then. */
export default function FilmPreview({ id, loop, settle = 0, play = true }: { id: string; loop?: boolean; settle?: number; play?: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  // YouTube shows its own buttons for a few seconds each time it starts or resumes; `settle` keeps the photo up until they have gone
  useEffect(() => {
    if (!started || !play) { setPlaying(false); return }
    const timer = setTimeout(() => setPlaying(true), settle)
    return () => clearTimeout(timer)
  }, [started, settle, play])
  // fetched early, it waits paused until it is wanted
  useEffect(() => {
    if (started) frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: play ? 'playVideo' : 'pauseVideo', args: [] }), HOST)
  }, [started, play])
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
