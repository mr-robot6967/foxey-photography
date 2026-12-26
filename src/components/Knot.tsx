import { useEffect, useRef } from 'react'

/* Two threads, one from each side, that travel in and tie as you scroll: the knot in Fairy Knots. */
const THREAD = 'M-60 70 C120 0 300 130 440 84 C480 71 505 71 530 70 C580 68 610 40 640 40 C668 40 682 58 682 80 C682 102 668 120 640 120 C610 120 580 92 530 90 C500 89 478 104 452 138'
// where the gold thread passes over the maroon one, as a fraction of its length; it goes under at the others
const OVER = [0.5574, 0.7296, 0.8402]
const HALF = 0.014

export default function Knot() {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const draw = () => {
      raf = 0
      const { top, height } = svg.getBoundingClientRect()
      // starts as the threads come into view, tied by the time they reach the middle of the screen
      const p = (window.innerHeight * 0.98 - top) / (window.innerHeight * 0.5 + height * 0.5)
      svg.style.setProperty('--p', String(Math.min(1, Math.max(0, p))))
      svg.querySelectorAll<SVGElement>('[data-at]').forEach(el => { el.style.opacity = p >= Number(el.dataset.at) ? '1' : '0' })
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(draw) }
    draw()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue) }
  }, [])
  return (
    <svg ref={ref} className="knot" viewBox="0 0 1200 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g transform="translate(1200 0) scale(-1 1)"><path d={THREAD} pathLength={1} className="thread" stroke="#7a1733" /></g>
      <path d={THREAD} pathLength={1} className="thread" stroke="#d9971c" />
      {/* the maroon thread again, on top, only where it passes over */}
      <g transform="translate(1200 0) scale(-1 1)">
        {OVER.map(t => (
          <g key={t} data-at={t + HALF}>
            <path d={THREAD} pathLength={1} fill="none" stroke="#f6eee4" strokeWidth={12} strokeDasharray={`0 ${t - HALF * 0.8} ${HALF * 1.6} 2`} />
            <path d={THREAD} pathLength={1} fill="none" stroke="#7a1733" strokeWidth={5} strokeDasharray={`0 ${t - HALF} ${HALF * 2} 2`} />
          </g>
        ))}
      </g>
    </svg>
  )
}
