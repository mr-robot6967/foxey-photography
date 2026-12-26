import { useEffect, useRef } from 'react'

/** The hero photo seen through a camera: corner marks, a blinking REC and a running timecode. */
export default function HeroHud() {
  const time = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = time.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    const pad = (n: number) => String(n).padStart(2, '0')
    let on = true, id = 0
    const tick = () => {
      if (!on) return
      const f = Math.floor((performance.now() - start) / 40) // 25 frames a second
      el.textContent = `${pad(Math.floor(f / 90000))}:${pad(Math.floor(f / 1500) % 60)}:${pad(Math.floor(f / 25) % 60)}:${pad(f % 25)}`
    }
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting })
    io.observe(el)
    id = window.setInterval(tick, 40)
    return () => { clearInterval(id); io.disconnect() }
  }, [])
  return (
    <div className="hud" aria-hidden="true">
      <i /><i /><i /><i />
      <span className="hud-rec">REC</span>
      <span ref={time} className="hud-time">00:00:00:00</span>
    </div>
  )
}
