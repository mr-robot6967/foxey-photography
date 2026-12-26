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

/** A silent YouTube preview. It fades in only once the film is really playing, so the photo stays until then. */
export default function FilmPreview({ id }: { id: string }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== HOST || e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return
      try {
        const d = JSON.parse(e.data)
        if (d.info === 1 || d.info?.playerState === 1) setPlaying(true)
      } catch { /* not a player message */ }
    }
    window.addEventListener('message', on)
    return () => window.removeEventListener('message', on)
  }, [])
  const q = new URLSearchParams({ autoplay: '1', mute: '1', controls: '0', playsinline: '1', rel: '0', start: '10', disablekb: '1', fs: '0', enablejsapi: '1', origin: location.origin })
  return (
    <span className="film-preview" data-playing={playing || undefined} aria-hidden="true">
      <iframe ref={frame} src={`${HOST}/embed/${id}?${q}`} title="" tabIndex={-1} allow="autoplay; encrypted-media" referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id, channel: 'widget' }), HOST)} />
    </span>
  )
}
