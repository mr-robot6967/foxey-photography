import { useRef, useState } from 'react'
import { photo } from '@/lib/photo'

export type Edit = { before: string; after: string; title: string; alt: string }

/**
 * Drag across a photo to compare the camera original with the finished edit.
 * Works by touch, mouse and keyboard (the hidden range input carries focus and arrow keys).
 */
export function Compare({ edit }: { edit: Edit }) {
  const [x, setX] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect()
    if (r) setX(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }
  const after = photo(edit.after), before = photo(edit.before)
  return (
    <figure className="grid gap-3">
      <div ref={box} className="compare" style={{ '--x': `${x}%` } as React.CSSProperties}
        onPointerDown={e => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX) }}
        onPointerMove={e => { if (dragging.current) move(e.clientX) }}
        onPointerUp={() => { dragging.current = false }} onPointerCancel={() => { dragging.current = false }}>
        <img {...after} sizes="(min-width: 768px) 640px, 100vw" alt={`${edit.alt}, edited`} loading="lazy" decoding="async" draggable={false} />
        <img {...before} sizes="(min-width: 768px) 640px, 100vw" alt={`${edit.alt}, straight from the camera`} loading="lazy" decoding="async" draggable={false} className="compare-before" />
        <span className="compare-tag left-3">Camera</span><span className="compare-tag right-3">Edited</span>
        <span className="compare-handle" aria-hidden="true" />
        <input type="range" min={0} max={100} value={Math.round(x)} onChange={e => setX(Number(e.target.value))}
          aria-label={`Compare the camera original with the edit: ${edit.title}`} className="compare-range" />
      </div>
      <figcaption className="text-[15px] text-soft">{edit.title}</figcaption>
    </figure>
  )
}

/** The section only appears once real before-and-after pairs are added to EDITS in src/data.ts. */
export default function BeforeAfter({ edits }: { edits: Edit[] }) {
  if (!edits.length) return null
  return (
    <section id="edits" className="wrap band border-t border-line">
      <div className="mb-[clamp(24px,4vw,44px)] grid gap-3">
        <h2 className="text-[clamp(38px,5.4vw,64px)] leading-[1.02] font-semibold">From camera to keepsake</h2>
        <p className="max-w-[36em] text-[17px] text-soft">Drag across each photo to see what our editing adds: colour, skin tones and light, kept true to the day.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">{edits.map(e => <Compare key={e.after} edit={e} />)}</div>
    </section>
  )
}
