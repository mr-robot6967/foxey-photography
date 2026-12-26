import { useEffect, useRef, useState } from 'react'
import { DownloadIcon, Share2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import SendCard from '@/components/SendCard'
import { SocialIcon } from '@/components/SocialIcon'
import { pickDate } from '@/lib/shoot'
import { useT } from '@/lib/i18n'

/** The same thread as the knot on the page, so the card carries the studio's mark. */
const THREAD = 'M-60 70 C120 0 300 130 440 84 C480 71 505 71 530 70 C580 68 610 40 640 40 C668 40 682 58 682 80 C682 102 668 120 640 120 C610 120 580 92 530 90 C500 89 478 104 452 138'
const W = 1080, H = 1350 // Instagram portrait, and a good size for WhatsApp
const GOLD = '#e2b25a', IVORY = '#f6eee4'

const longDate = (d: string) => new Date(`${d}T00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

/** Write text at the largest size up to `size` that still fits `max` pixels wide. */
function fit(c: CanvasRenderingContext2D, text: string, font: (px: number) => string, size: number, max: number, y: number) {
  let px = size
  do { c.font = font(px); px -= 4 } while (c.measureText(text).width > max && px > 24)
  c.fillText(text, W / 2, y)
}

function draw(c: CanvasRenderingContext2D, a: string, b: string, date: string, place: string) {
  // deep maroon, lighter in the middle
  const bg = c.createRadialGradient(W / 2, H * 0.42, 80, W / 2, H / 2, H * 0.75)
  bg.addColorStop(0, '#6d1530'); bg.addColorStop(1, '#2a0812')
  c.fillStyle = bg; c.fillRect(0, 0, W, H)
  // a double gold frame
  c.strokeStyle = GOLD; c.globalAlpha = 0.9; c.lineWidth = 3; c.strokeRect(54, 54, W - 108, H - 108)
  c.globalAlpha = 0.45; c.lineWidth = 1.5; c.strokeRect(72, 72, W - 144, H - 144); c.globalAlpha = 1
  // small diamonds at the frame corners
  for (const [x, y] of [[54, 54], [W - 54, 54], [54, H - 54], [W - 54, H - 54]]) {
    c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillStyle = GOLD; c.fillRect(-9, -9, 18, 18); c.restore()
  }
  c.textAlign = 'center'; c.textBaseline = 'alphabetic'
  c.fillStyle = GOLD
  c.font = '120px "Pinyon Script"'
  c.fillText('Save the date', W / 2, 300)

  // the two threads, tied, kept inside the frame
  c.save(); c.beginPath(); c.rect(74, 74, W - 148, H - 148); c.clip()
  c.save(); c.translate(W / 2 - 621 * 0.86, 360); c.scale(0.86, 0.86)
  const path = new Path2D(THREAD)
  c.lineCap = 'round'; c.lineWidth = 6
  c.save(); c.translate(1200, 0); c.scale(-1, 1); c.strokeStyle = IVORY; c.globalAlpha = 0.85; c.stroke(path); c.restore()
  c.strokeStyle = GOLD; c.globalAlpha = 1; c.stroke(path)
  c.restore(); c.restore()

  c.fillStyle = IVORY
  const serif = (px: number) => `500 ${px}px "Bodoni Moda"`
  fit(c, a || 'Your name', serif, 132, W - 220, 690)
  c.fillStyle = GOLD; c.font = 'italic 400 80px "Bodoni Moda"'; c.fillText('&', W / 2, 790)
  c.fillStyle = IVORY
  fit(c, b || 'Their name', serif, 132, W - 220, 920)

  c.fillStyle = GOLD
  const caps = (px: number) => `600 ${px}px Jost`
  c.letterSpacing = '6px'
  fit(c, (date ? longDate(date) : 'Choose your date').toUpperCase(), caps, 38, W - 240, 1040)
  if (place) { c.fillStyle = IVORY; fit(c, place.toUpperCase(), caps, 30, W - 240, 1096) }
  c.letterSpacing = '2px'
  c.fillStyle = IVORY; c.globalAlpha = 0.6; c.font = '400 24px Jost'
  c.fillText('Card by Fairy Knots by Foxey  ·  foxeyphotography.com', W / 2, H - 112)
  c.globalAlpha = 1; c.letterSpacing = '0px'
}

/** Couples make a save-the-date card here and send it to the family, with the studio's name on it. */
export default function SaveTheDate() {
  const t = useT()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [date, setDate] = useState('')
  const [place, setPlace] = useState('')
  const [ready, setReady] = useState(false)
  const [canShare, setCanShare] = useState(false)

  // the card is drawn with the site's own fonts, so wait for them
  useEffect(() => {
    Promise.all(['120px "Pinyon Script"', '500 100px "Bodoni Moda"', 'italic 400 80px "Bodoni Moda"', '600 30px Jost', '400 24px Jost']
      .map(f => document.fonts.load(f))).catch(() => {}).finally(() => setReady(true))
    try { setCanShare(!!navigator.canShare?.({ files: [new File([''], 'x.png', { type: 'image/png' })] })) } catch { /* no sharing here */ }
  }, [])
  useEffect(() => {
    const c = canvas.current?.getContext('2d')
    if (c && ready) draw(c, a.trim(), b.trim(), date, place.trim())
  }, [a, b, date, place, ready])

  const name = `save-the-date-${(a || 'us').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`
  const blob = () => new Promise<Blob | null>(r => canvas.current?.toBlob(r, 'image/png'))
  const download = async () => {
    const bl = await blob(); if (!bl) return
    const url = URL.createObjectURL(bl)
    const link = Object.assign(document.createElement('a'), { href: url, download: name })
    link.click(); setTimeout(() => URL.revokeObjectURL(url), 4000)
  }
  const share = async () => {
    const bl = await blob(); if (!bl) return
    try { await navigator.share({ files: [new File([bl], name, { type: 'image/png' })], text: 'Save the date!' }) } catch { /* closed */ }
  }
  const text = `Save the date! ${a && b ? `${a.trim()} & ${b.trim()}` : 'We'} are getting married${date ? ` on ${longDate(date)}` : ''}${place ? `, ${place.trim()}` : ''}.`
  const btn = 'h-12! rounded-full px-6! text-base! font-bold'

  return (
    <section id="save-the-date" aria-labelledby="std-title" className="band border-t border-line">
      <div className="wrap grid items-center gap-5 md:grid-cols-[1fr_minmax(0,440px)] md:gap-[clamp(28px,5vw,72px)]">
        {/* on phones: heading, then the card, then the form; on computers the card sits beside */}
        <div className="contents md:grid md:content-start md:gap-5">
          <div>
            <p className="ps-1.5 font-script text-[34px] leading-none text-gold">{t('A small gift for you')}</p>
            <h2 id="std-title" className="mt-2 text-[clamp(38px,5.4vw,64px)] leading-[1.02] font-semibold">{t('Make your save-the-date')}</h2>
            <p className="mt-3 max-w-[32em] text-[17px] text-soft">{t('Type your names and day. Your card is ready in seconds to send to the family group or post on Instagram. It’s free.')}</p>
          </div>
          <form onSubmit={e => e.preventDefault()} className="order-2 grid gap-3 sm:grid-cols-2 md:order-none">
            <label className="grid gap-1.5 text-[15px] font-semibold">{t('Your name')}<Input size="lg" value={a} maxLength={24} onChange={e => setA((e.target as HTMLInputElement).value)} autoComplete="given-name" /></label>
            <label className="grid gap-1.5 text-[15px] font-semibold">{t('Your partner’s name')}<Input size="lg" value={b} maxLength={24} onChange={e => setB((e.target as HTMLInputElement).value)} autoComplete="off" /></label>
            <label className="grid gap-1.5 text-[15px] font-semibold">{t('Wedding date')}<Input type="date" size="lg" value={date} onChange={e => { const v = (e.target as HTMLInputElement).value; setDate(v); if (v) pickDate(v) }} /></label>
            <label className="grid gap-1.5 text-[15px] font-semibold">{t('City')} <span className="sr-only">(optional)</span><Input size="lg" value={place} maxLength={30} placeholder="Optional" onChange={e => setPlace((e.target as HTMLInputElement).value)} /></label>
          </form>
          <div className="order-2 flex flex-wrap gap-3 md:order-none">
            {canShare
              ? <Button onClick={share} className={`${btn} border-ember! bg-ember! text-[#1a1012]! hover:bg-[#e6c07a]!`}><Share2Icon className="size-5" /> {t('Share card')}</Button>
              : <Button render={<a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener" />} className={`${btn} border-ember! bg-ember! text-[#1a1012]! hover:bg-[#e6c07a]!`}><SocialIcon kind="wa" className="size-5" /> {t('Send on WhatsApp')}</Button>}
            <Button variant="outline" onClick={download} className={`${btn} border-ink/50! bg-transparent! text-ink! hover:bg-white/8!`}><DownloadIcon className="size-5" /> {t('Download card')}</Button>
          </div>
          <SendCard a={a} b={b} date={date} place={place} />
          {date && <p className="order-2 text-[15px] text-soft md:order-none">{t('Need a photographer for {d}?', { d: longDate(date) })} <a href="#contact" className="font-bold text-ink underline underline-offset-4">{t('Ask if we’re free')}</a></p>}
        </div>
        <canvas ref={canvas} width={W} height={H} role="img" aria-label={`Save-the-date card preview: ${text}`}
          onPointerMove={e => {
            if (e.pointerType !== 'mouse') return
            const r = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style
            s.setProperty('--rx', `${((r.top + r.height / 2 - e.clientY) / r.height) * 12}deg`); s.setProperty('--ry', `${((e.clientX - r.left - r.width / 2) / r.width) * 14}deg`)
          }}
          onPointerLeave={e => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }}
          className="std-card order-1 mx-auto my-2 w-full max-w-[min(440px,78vw)] rounded-md md:my-0" />
      </div>
    </section>
  )
}
