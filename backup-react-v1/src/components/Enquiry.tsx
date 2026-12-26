import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from '@/components/ui/select'
import { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput } from '@/components/ui/number-field'
import {
  DECIDED_DECOR, DECIDED_OUTFITS, GUESTS, OUTFIT_CHANGES, PP_LOC, PP_WANTS, SHOOT_TYPES,
  S_PHOTO, S_VIDEO, WHATSAPP, W_CREW, W_EVENTS, W_EXTRAS,
} from '@/data'

/** Ask the form to preselect a kind of shoot (used by "Ask for a quote" links). */
export const pickShoot = (type: string) => window.dispatchEvent(new CustomEvent('foxey:shoot', { detail: type }))

type Step = { key: string; for: 'all' | 'wed' | 'pp' | 'wp' }
const STEPS: Step[] = [
  { key: 'you', for: 'all' }, { key: 'events', for: 'wed' }, { key: 'crew', for: 'wed' }, { key: 'pp', for: 'pp' },
  { key: 'style', for: 'wp' }, { key: 'imagine', for: 'wp' }, { key: 'decor', for: 'wp' }, { key: 'extras', for: 'wed' }, { key: 'msg', for: 'all' },
]

function Picks({ list, value, onChange }: { list: string[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {list.map(item => {
        const on = value.includes(item)
        return (
          <label key={item} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors ${on ? 'border-[#7a1733] bg-[#7a1733] text-white' : 'border-[#cdbfb2] bg-[#fffaf3] text-[#1a1314] hover:border-[#7a1733]/60'}`}>
            <Checkbox checked={on} onCheckedChange={c => onChange(c ? [...value, item] : value.filter(v => v !== item))} />
            {item}
          </label>
        )
      })}
    </div>
  )
}

function Choose({ label, list, value, onChange }: { label: string; list: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid gap-1.5">
      <span className="text-sm font-bold text-[#3a2f2e]">{label}</span>
      <Select value={value || null} onValueChange={v => onChange((v as string) ?? '')}>
        <SelectTrigger className="min-h-11"><SelectValue placeholder="Choose" /></SelectTrigger>
        <SelectPopup>{list.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectPopup>
      </Select>
    </div>
  )
}

function Text({ label, value, onChange, area, placeholder, ...rest }: { label: ReactNode; value: string; onChange: (v: string) => void; area?: boolean; placeholder?: string; type?: string; autoComplete?: string; inputMode?: 'tel' }) {
  return (
    <label className="grid gap-1.5 text-sm font-bold text-[#3a2f2e]">
      {label}
      {area
        ? <Textarea value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)} className="min-h-24" />
        : <Input value={value} placeholder={placeholder} onChange={e => onChange((e.target as HTMLInputElement).value)} size="lg" {...rest} />}
    </label>
  )
}

const Hint = ({ children }: { children: ReactNode }) => <p className="text-sm font-bold text-[#3a2f2e]">{children}</p>

export default function Enquiry() {
  const [f, setF] = useState({
    name: '', phone: '', type: SHOOT_TYPES[0], date: '', place: '', wdates: '', outfits: '',
    imagine: '', focus: '', moments: '', dress: '', decor: '', ideas: '', guests: '', msg: '',
  })
  const [lists, setLists] = useState<Record<string, string[]>>({ events: [], extras: [], wants: [], loc: [], photo: [], video: [] })
  const [crew, setCrew] = useState<Record<string, number>>({})
  const [at, setAt] = useState(0)
  const [dir, setDir] = useState(1)
  const [err, setErr] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  const set = (k: keyof typeof f) => (v: string) => setF(s => ({ ...s, [k]: v }))
  const setList = (k: string) => (v: string[]) => setLists(s => ({ ...s, [k]: v }))

  const isWed = f.type.startsWith('Wedding')
  const isPP = /^(Pre|Post)-wedding/.test(f.type)
  const steps = STEPS.filter(s => s.for === 'all' || (s.for === 'wed' && isWed) || (s.for === 'pp' && isPP) || (s.for === 'wp' && (isWed || isPP)))
  const cur = Math.min(at, steps.length - 1)
  const step = steps[cur]

  useEffect(() => {
    const on = (e: Event) => { setF(s => ({ ...s, type: (e as CustomEvent<string>).detail })); setAt(0); setErr('') }
    window.addEventListener('foxey:shoot', on)
    return () => window.removeEventListener('foxey:shoot', on)
  }, [])

  const href = useMemo(() => {
    const r: [string, string][] = [['Name', f.name], ['Phone', f.phone], ['Shoot', f.type], ['Date', f.date], ['Place', f.place]]
    if (isWed) r.push(['Events', lists.events.join(', ')], ['Dates and timings', f.wdates],
      ['Team', W_CREW.filter(([id]) => crew[id]).map(([id, n]) => `${n} x ${crew[id]}`).join(', ')])
    if (isPP) r.push(['Wants', lists.wants.join(', ')], ['Locations', lists.loc.join(', ')], ['Outfit changes', f.outfits])
    if (isWed || isPP) r.push(['Photo style', lists.photo.join(', ')], ['Video style', lists.video.join(', ')],
      ['How we imagine it', f.imagine], ['Cover most', f.focus], ['Precious moments', f.moments],
      ['Outfits decided', f.dress], ['Decor decided', f.decor], ['Ideas', f.ideas])
    if (isWed) r.push(['Extras', lists.extras.join(', ')], ['Guests', f.guests])
    r.push(['Message', f.msg])
    const lines = ['Hi Foxey Photography, I’d like a quote.', ...r.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`)]
    return `${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`
  }, [f, lists, crew, isWed, isPP])

  const go = (d: number) => {
    if (d > 0 && cur === 0 && !f.name.trim() && !f.phone.trim()) { setErr('Please add your name or phone number so we can reach you.'); return }
    setErr(''); setDir(d); setAt(cur + d)
    const top = box.current?.getBoundingClientRect().top ?? 0
    if (top < 0) box.current?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
  }

  const legend = (t: ReactNode) => <h3 className="font-heading text-2xl text-[#4a0f22]">{t}</h3>

  const body: Record<string, ReactNode> = {
    you: <>
      {legend('Let’s start with you')}
      <Text label="Your name" value={f.name} onChange={set('name')} autoComplete="name" />
      <Text label="Phone or WhatsApp number" value={f.phone} onChange={set('phone')} type="tel" autoComplete="tel" inputMode="tel" />
      <Choose label="Kind of shoot" list={SHOOT_TYPES} value={f.type} onChange={v => v && set('type')(v)} />
      <Text label="Main event date" value={f.date} onChange={set('date')} type="date" />
      <Text label="City or venue" value={f.place} onChange={set('place')} />
    </>,
    events: <>
      {legend('Which events would you like us to cover?')}
      <Hint>Tick only the ones you want covered.</Hint>
      <Picks list={W_EVENTS} value={lists.events} onChange={setList('events')} />
      <Text area label="Dates and timings for each event" value={f.wdates} onChange={set('wdates')} placeholder="For example: haldi 12 Feb morning, sangeet 12 Feb night, wedding 14 Feb 6 AM muhurtham" />
    </>,
    crew: <>
      {legend('Who should we bring, and how many?')}
      <div className="grid divide-y divide-[#eadbc9]">
        {W_CREW.map(([id, n, d]) => (
          <div key={id} className="flex items-center justify-between gap-3 py-2.5">
            <div><b className="text-[15px]">{n}</b><small className="block text-[13px] text-[#6a4048]">{d}</small></div>
            <NumberField value={crew[id] ?? 0} min={0} max={9} onValueChange={v => setCrew(c => ({ ...c, [id]: v ?? 0 }))} aria-label={`${n}, how many`}>
              <NumberFieldGroup className="w-32">
                <NumberFieldDecrement aria-label={`One fewer, ${n}`} />
                <NumberFieldInput className="text-center" />
                <NumberFieldIncrement aria-label={`One more, ${n}`} />
              </NumberFieldGroup>
            </NumberField>
          </div>
        ))}
      </div>
    </>,
    pp: <>
      {legend('What would you like from the shoot?')}
      <Picks list={PP_WANTS} value={lists.wants} onChange={setList('wants')} />
      <Hint>Where would you like to shoot?</Hint>
      <Picks list={PP_LOC} value={lists.loc} onChange={setList('loc')} />
      <Choose label="Outfit changes" list={OUTFIT_CHANGES} value={f.outfits} onChange={set('outfits')} />
    </>,
    style: <>
      {legend('What kind of photos and videos do you want?')}
      <Hint>Photo style</Hint>
      <Picks list={S_PHOTO} value={lists.photo} onChange={setList('photo')} />
      <Hint>Video style</Hint>
      <Picks list={S_VIDEO} value={lists.video} onChange={setList('video')} />
    </>,
    imagine: <>
      {legend('Tell us how you’re imagining it')}
      <Text area label={isPP ? 'How are you imagining your shoot?' : 'How are you imagining your wedding?'} value={f.imagine} onChange={set('imagine')} placeholder="The feel, the mood, the story you want to remember" />
      <Text area label="What do you want covered most, and what should we shoot more of?" value={f.focus} onChange={set('focus')} placeholder="For example: more family candids, the bride’s getting ready, the baraat dance" />
      <Text area label="Which precious moments should we never miss?" value={f.moments} onChange={set('moments')} placeholder="For example: grandmother’s blessing, the first look, the talambralu" />
    </>,
    decor: <>
      {legend('Your outfits and decor')}
      <Choose label="Are your outfits decided?" list={DECIDED_OUTFITS} value={f.dress} onChange={set('dress')} />
      <Choose label="Is your decor decided?" list={DECIDED_DECOR} value={f.decor} onChange={set('decor')} />
      <p className="rounded-xl border-l-4 border-[#c9893a] bg-[#fbeee0] px-4 py-3 text-[15px] text-[#4a3d3b]">A tip from us: before you finalise, try your outfits on and see which colours suit you and light up your face, so you never look dull in photos. Then plan your decor around those colours, so you and your backdrop look good together.</p>
      <Text area label="Your ideas, theme or reference links" value={f.ideas} onChange={set('ideas')} placeholder="A concept, colours, songs you like, or links to photos and reels you love" />
    </>,
    extras: <>
      {legend('Anything extra?')}
      <Picks list={W_EXTRAS} value={lists.extras} onChange={setList('extras')} />
      <Choose label="Number of guests" list={GUESTS} value={f.guests} onChange={set('guests')} />
    </>,
    msg: <>
      {legend('Anything else we should know?')}
      <Text area label="Your message" value={f.msg} onChange={set('msg')} placeholder="Number of days, budget, or any question you have" />
      <div className="flex flex-wrap items-center gap-3">
        <Button size="xl" className="rounded-full !border-[#7a1733] !bg-[#7a1733] px-6 !text-white" render={<a href={href} target="_blank" rel="noopener" />}>Send on WhatsApp</Button>
        <span className="text-[13px] text-[#5d4f4c]">Nothing is sent until you press send in WhatsApp.</span>
      </div>
    </>,
  }

  return (
    <div ref={box} className="light-scope grid scroll-mt-24 content-start gap-4">
      <p className="text-sm font-bold text-[#7a1733]" aria-live="polite">Step {cur + 1} of {steps.length}</p>
      <Progress value={((cur + 1) / steps.length) * 100} className="[&_[data-slot=progress-indicator]]:bg-[#7a1733] [&_[data-slot=progress-track]]:bg-[#eadbc9]" aria-label="Form progress" />
      <div className="relative overflow-hidden rounded-2xl border border-[#e0cfbf] p-4 sm:p-5">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={step.key}
            custom={dir}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 40, filter: 'blur(6px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -40, filter: 'blur(6px)' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4"
          >
            {body[step.key]}
          </motion.div>
        </AnimatePresence>
      </div>
      {err && <p role="alert" className="text-sm text-[#b3261e]">{err}</p>}
      <div className="flex justify-between gap-3">
        {cur > 0 ? <Button variant="outline" size="lg" className="min-w-28 rounded-full" onClick={() => go(-1)}>Back</Button> : <span />}
        {cur < steps.length - 1 && <Button size="lg" className="min-w-28 rounded-full !border-[#e8553d] !bg-[#e8553d] !text-white" onClick={() => go(1)}>Next</Button>}
      </div>
    </div>
  )
}
