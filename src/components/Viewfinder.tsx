import { useEffect, useRef } from 'react'

/**
 * On computers, a camera's focus brackets follow the cursor over photos and films, with a word saying what a click does.
 * Anything with data-cursor="…" switches it on. Touch screens never see it.
 */
export default function Viewfinder() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const label = el.querySelector('span')!
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, on = false
    const tick = () => {
      x += (tx - x) * (still ? 1 : 0.28); y += (ty - y) * (still ? 1 : 0.28)
      el.style.transform = `translate3d(${x}px,${y}px,0)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      tx = e.clientX; ty = e.clientY
      if (!on) { x = tx; y = ty }
      const target = (e.target as Element).closest<HTMLElement>('[data-cursor]')
      const show = !!target && !(e.target as Element).closest('a, input, [role=tab], .cinema-play')
      if (show) label.textContent = target!.dataset.cursor!
      if (show !== on) { on = show; el.toggleAttribute('data-on', on); document.documentElement.toggleAttribute('data-viewfinder', on) }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const leave = () => { on = false; el.removeAttribute('data-on'); document.documentElement.removeAttribute('data-viewfinder') }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', () => { if (on) { on = false; el.removeAttribute('data-on'); document.documentElement.removeAttribute('data-viewfinder') } }, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave) }
  }, [])
  return <div ref={ref} className="viewfinder" aria-hidden="true"><i /><i /><i /><i /><span /></div>
}
