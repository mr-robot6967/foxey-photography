const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** A camera flash over the whole screen, and a tiny buzz on phones that support it. */
export function flash() {
  if (still()) return
  const el = document.createElement('div')
  el.className = 'flash'
  el.setAttribute('aria-hidden', 'true')
  el.addEventListener('animationend', () => el.remove())
  document.body.append(el)
  // only after a real tap, or the browser refuses and complains
  const nav = navigator as Navigator & { vibrate?: (ms: number) => boolean; userActivation?: { isActive: boolean } }
  if (nav.userActivation?.isActive) nav.vibrate?.(12)
}

/**
 * Photos marked .develop start out of focus and pull sharp as they come into view, like a lens finding focus.
 * The prerendered page shows them sharp; only once this runs (and motion is welcome) do the unseen ones go soft.
 */
export function developPhotos() {
  if (still() || !('IntersectionObserver' in window)) return
  document.documentElement.classList.add('can-develop')
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      const el = e.target as HTMLElement
      // photos that arrive together focus one after another
      const box = el.closest('ul, .slider-track, .film-grid, .grid')
      const n = box ? [...box.querySelectorAll('.develop:not([data-in])')].indexOf(el) : 0
      el.style.setProperty('--d', `${Math.max(0, Math.min(n, 4)) * 110}ms`)
      el.setAttribute('data-in', '')
      io.unobserve(el)
    }
  }, { threshold: 0.2 })
  const watch = (root: ParentNode) => root.querySelectorAll('.develop:not([data-in])').forEach(el => io.observe(el))
  watch(document)
  // films and photos that arrive later (tabs, lazy parts) are caught too
  new MutationObserver(() => watch(document)).observe(document.body, { childList: true, subtree: true })
}

type Transition = { finished: Promise<void>; ready: Promise<void>; updateCallbackDone: Promise<void> }
type Doc = Document & { startViewTransition?: (cb: () => Promise<void>) => Transition }
let running: Transition | null = null

/**
 * The photo you tap grows into its full-screen place (and back), using the browser's view transitions.
 * `change` must update the page synchronously (flushSync); `findTo` then finds the photo in its new place.
 * Returns false where the browser can't, after making the change plainly.
 */
export function morph(from: Element | null | undefined, change: () => void, findTo: () => HTMLImageElement | null | undefined) {
  const doc = document as Doc
  // one at a time: a second request while one runs (a double close, say) just makes its change plainly
  if (!doc.startViewTransition || still() || !(from instanceof HTMLElement) || running) { change(); return false }
  const root = document.documentElement
  let to: HTMLImageElement | null | undefined
  from.style.viewTransitionName = 'photo'
  root.setAttribute('data-vt', '')
  const t = doc.startViewTransition(async () => {
    from.style.viewTransitionName = ''
    change()
    to = findTo()
    if (to) {
      to.style.viewTransitionName = 'photo'
      await Promise.race([to.decode().catch(() => {}), new Promise(r => setTimeout(r, 350))])
    }
  })
  running = t
  // a skipped transition rejects these; that is expected, not an error
  t.ready.catch(() => {}); t.updateCallbackDone.catch(() => {})
  t.finished.catch(() => {}).finally(() => { if (to) to.style.viewTransitionName = ''; root.removeAttribute('data-vt'); running = null })
  return true
}

/** Phones: service cards stack like prints, each sliding over the last, which shrinks and dims behind it. */
export function stackCards(box: HTMLElement | null) {
  if (!box || still() || !window.matchMedia('(max-width: 639px)').matches) return () => {}
  const cards = [...box.children] as HTMLElement[]
  cards.forEach((c, k) => c.style.setProperty('--k', String(k)))
  let raf = 0
  const draw = () => {
    raf = 0
    for (let k = 0; k < cards.length - 1; k++) {
      const r = cards[k].getBoundingClientRect(), n = cards[k + 1].getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (r.bottom - n.top) / r.height))
      cards[k].style.transform = p ? `scale(${1 - p * 0.07})` : ''
      cards[k].style.filter = p ? `brightness(${1 - p * 0.45})` : ''
    }
  }
  const queue = () => { if (!raf) raf = requestAnimationFrame(draw) }
  addEventListener('scroll', queue, { passive: true }); draw()
  return () => { cancelAnimationFrame(raf); removeEventListener('scroll', queue) }
}
