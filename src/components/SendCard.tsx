import { useRef, useState } from 'react'
import { MailIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SocialIcon } from '@/components/SocialIcon'
import { EMAIL_CARDS, TURNSTILE_KEY } from '@/data'
import { cardDate, cleanName, cleanPlace, goodDate, goodEmail, whatsappNumber } from '@/lib/card-rules'
import { useT } from '@/lib/i18n'

/** Empty while emails are off, which hides the email box. The env value is only for local tests. */
const KEY: string = import.meta.env.VITE_TURNSTILE_KEY || (EMAIL_CARDS ? TURNSTILE_KEY : '')
type Turnstile = { render(el: HTMLElement, o: object): string; remove(id: string): void }
const turnstile = () => (window as { turnstile?: Turnstile }).turnstile

/** Cloudflare's "are you human" check. Fetched only when someone asks for the email. */
async function humanToken(box: HTMLElement) {
  if (!turnstile()) await new Promise((ok, no) => {
    const s = Object.assign(document.createElement('script'), { src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit', onload: ok, onerror: no })
    document.head.append(s)
  })
  let id = ''
  try {
    return await new Promise<string>((ok, no) => {
      id = turnstile()!.render(box, { sitekey: KEY, appearance: 'interaction-only', callback: ok, 'error-callback': () => { no(new Error('check')); return true }, 'timeout-callback': () => no(new Error('check')) })
    })
  } finally { if (id) turnstile()!.remove(id) }
}

/** Sends the couple their own card: to their WhatsApp in a tap, and to their email once that is switched on. */
export default function SendCard({ a, b, date, place }: { a: string; b: string; date: string; place: string }) {
  const t = useT()
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState<{ text: string; bad?: boolean }>()
  const [busy, setBusy] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  const card = () => {
    const c = { a: cleanName(a), b: cleanName(b), date: goodDate(date), place: cleanPlace(place) }
    if (!c.a || !c.b || !c.date) setNote({ text: 'First add both names and your wedding date above.', bad: true })
    else if (c.place === null) setNote({ text: 'Please check the city name above.', bad: true })
    else return { ...c, place: c.place }
  }
  const whatsapp = () => {
    const c = card(); if (!c) return
    const to = whatsappNumber(phone)
    if (!to) { setNote({ text: 'Please check the number. Outside India, start with + and your country code.', bad: true }); return }
    const text = `💍 *Save the date*\n\n*${c.a} & ${c.b}*\n${cardDate(c.date)}${c.place ? `\n${c.place}` : ''}\n\nA small gift from Foxey Photography\nhttps://foxeyphotography.com`
    setNote({ text: 'WhatsApp is opening. Press send there to keep it in your chat.' })
    window.open(`https://wa.me/${to}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }
  const mail = async () => {
    const c = card(); if (!c || busy) return
    const to = goodEmail(email)
    if (!to) { setNote({ text: 'Please check your email address.', bad: true }); return }
    setBusy(true); setNote({ text: 'Sending your card…' })
    try {
      const token = await humanToken(box.current!)
      const r = await fetch('/api/save-the-date', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...c, email: to, token }) })
      setNote(r.ok ? { text: 'Sent! Look in your inbox, and in spam just in case.' }
        : r.status === 429 ? { text: 'We’ve just sent one. Please wait a minute and try again.', bad: true }
          : { text: 'The email didn’t go through. Please try again, or use WhatsApp.', bad: true })
    } catch { setNote({ text: 'The email didn’t go through. Please try again, or use WhatsApp.', bad: true }) }
    setBusy(false)
  }
  const btn = 'h-12! rounded-full border-ink/50! bg-transparent! px-5! text-base! font-bold text-ink! hover:bg-white/8!'

  return (
    <div className="order-2 grid gap-3 border-t border-line pt-5 md:order-none">
      <h3 className="text-[24px] leading-tight font-semibold">{t(KEY ? 'Send it to yourself' : 'Send it to your own WhatsApp')}</h3>
      <form noValidate onSubmit={e => { e.preventDefault(); whatsapp() }} className="grid items-end gap-3 sm:grid-cols-[1fr_auto]">
        <label className="grid gap-1.5 text-[15px] font-semibold">{t('Your WhatsApp number')}<Input type="tel" inputMode="tel" size="lg" value={phone} maxLength={20} onChange={e => setPhone((e.target as HTMLInputElement).value)} autoComplete="tel" /></label>
        <Button type="submit" variant="outline" className={btn}><SocialIcon kind="wa" className="size-5" /> {t('Open in WhatsApp')}</Button>
      </form>
      {KEY && <form noValidate onSubmit={e => { e.preventDefault(); void mail() }} className="grid items-end gap-3 sm:grid-cols-[1fr_auto]">
        <label className="grid gap-1.5 text-[15px] font-semibold">{t('Your email')}<Input type="email" size="lg" value={email} maxLength={254} onChange={e => setEmail((e.target as HTMLInputElement).value)} autoComplete="email" /></label>
        <Button type="submit" variant="outline" disabled={busy} className={btn}><MailIcon className="size-5" /> {t('Email it to me')}</Button>
        <div ref={box} className="sm:col-span-2 empty:hidden" />
      </form>}
      <p role="status" className={`text-[15px] ${note?.bad ? 'text-blush' : 'text-soft'}`}>{t(note?.text ?? (KEY ? 'The email comes from our Gmail, which keeps a copy. We won’t add you to any list.' : 'We don’t keep your details or add you to any list.'))}</p>
    </div>
  )
}
