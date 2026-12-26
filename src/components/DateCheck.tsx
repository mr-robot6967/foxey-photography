import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SocialIcon } from '@/components/SocialIcon'
import { pickDate } from '@/lib/shoot'
import { WHATSAPP } from '@/data'
import { useT } from '@/lib/i18n'

const localDay = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)

/** Pick a date, and WhatsApp opens with the question already written. */
export default function DateCheck() {
  const t = useT()
  const [date, setDate] = useState('')
  const [today, setToday] = useState<string>()
  const [err, setErr] = useState('')
  const box = useRef<HTMLFormElement>(null)
  useEffect(() => setToday(localDay(new Date())), [])

  const long = date && new Date(`${date}T00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const href = `${WHATSAPP}?text=${encodeURIComponent(`Hi Foxey Photography, are you free on ${long}?`)}`
  const missing = !date ? 'Please choose a date first.' : today && date < today ? 'That date has already passed.' : ''

  return (
    <section aria-labelledby="date-title" className="border-t border-line bg-panel">
      <form ref={box} noValidate onSubmit={e => e.preventDefault()} className="wrap grid items-center gap-x-10 gap-y-4 py-[clamp(28px,4vw,44px)] md:grid-cols-[1fr_auto]">
        <div>
          <h2 id="date-title" className="text-[clamp(30px,3.4vw,42px)] leading-none font-semibold">{t('Is your date free?')}</h2>
          <p className="mt-2 text-base text-soft">{long && !missing ? long : t('Choose your day and ask us on WhatsApp.')}</p>
        </div>
        <div className="date-check flex flex-wrap items-start gap-3">
          <label className="min-w-[190px] flex-1">
            <span className="sr-only">{t('Your date')}</span>
            <Input type="date" size="lg" min={today} value={date} aria-invalid={!!err || undefined} aria-describedby={err ? 'date-err' : undefined}
              onChange={e => { const v = (e.target as HTMLInputElement).value; setDate(v); setErr(''); if (v) pickDate(v) }} />
          </label>
          <Button render={<a href={missing ? '#date-title' : href} target={missing ? undefined : '_blank'} rel="noopener"
            onClick={e => { if (missing) { e.preventDefault(); setErr(missing); box.current?.querySelector('input')?.focus() } }} />}
            className="h-12! grow rounded-full border-ember! bg-ember! px-6! text-base! font-bold text-[#1a1012]! hover:bg-[#e6c07a]! sm:grow-0">
            <SocialIcon kind="wa" className="size-5" /> {t('Ask if we’re free')}
          </Button>
          {err && <p id="date-err" role="alert" className="w-full text-[15px] text-blush">{t(err)}</p>}
        </div>
      </form>
    </section>
  )
}
