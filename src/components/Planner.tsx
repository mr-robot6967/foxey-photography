import { useState } from 'react'
import { ArrowRightIcon, CheckIcon, ChurchIcon, FlameIcon, FlowerIcon, PlaneIcon, PlusIcon, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { pickEvents, pickShoot } from '@/lib/shoot'
import { WHATSAPP_HELLO, W_EVENTS } from '@/data'
import { useT } from '@/lib/i18n'

const WEDDING = 'Wedding (Fairy Knots by Foxey)'

/** The wedding in four stages, in the order the days run. Every name is one of W_EVENTS. */
const STAGES: [title: string, events: string[]][] = [
  ['Before the wedding', ['Engagement (Nischitartham)', 'Pre-wedding shoot', 'Bride-to-be party', 'Groom-to-be party', 'Bachelor party']],
  ['The celebrations', ['Haldi / Mangala snanam', 'Haldi after-party', 'Pellikuthuru (bride ceremony)', 'Pellikoduku (groom ceremony)', 'Mehendi', 'Mehendi after-party', 'Sangeet', 'Sangeet after-party', 'Cocktail party', 'Rata & Pradhanam']],
  ['The wedding day', ['Bride and groom getting ready', 'Baraat / groom entry', 'Wedding / Muhurtham', 'Church, civil or other ceremony', 'First dance', 'Reception']],
  ['After the wedding', ['Satyanarayana vratham', 'Welcome home / Gruhapravesam', 'Post-wedding shoot']],
]

/** One-tap starting points; couples then add or remove what they like. */
const PRESETS: [label: string, events: string[], icon: LucideIcon][] = [
  ['Telugu wedding', ['Engagement (Nischitartham)', 'Pre-wedding shoot', 'Haldi / Mangala snanam', 'Pellikuthuru (bride ceremony)', 'Pellikoduku (groom ceremony)', 'Bride and groom getting ready', 'Wedding / Muhurtham', 'Reception', 'Satyanarayana vratham'], FlameIcon],
  ['North Indian wedding', ['Engagement (Nischitartham)', 'Haldi / Mangala snanam', 'Mehendi', 'Sangeet', 'Bride and groom getting ready', 'Baraat / groom entry', 'Wedding / Muhurtham', 'Reception'], FlowerIcon],
  ['Church or civil wedding', ['Engagement (Nischitartham)', 'Bride and groom getting ready', 'Church, civil or other ceremony', 'First dance', 'Reception'], ChurchIcon],
  ['Destination weekend', ['Pre-wedding shoot', 'Mehendi', 'Sangeet', 'Cocktail party', 'Bride and groom getting ready', 'Wedding / Muhurtham', 'Reception', 'Post-wedding shoot'], PlaneIcon],
]

/**
 * One easy question first: which wedding is closest to yours? A tap gives a ready-made list to keep or adjust,
 * and everything else stays out of sight until someone asks for it. The list carries into the enquiry form.
 */
export default function Planner() {
  const t = useT()
  const [name, setName] = useState('')           // the starting point chosen, or 'own'
  const [on, setOn] = useState<string[]>([])     // what is ticked
  const [base, setBase] = useState<string[]>([]) // what is listed, so an unticked moment can be put back
  const [all, setAll] = useState(false)
  const start = (label: string, list: string[]) => {
    const own = label === 'own'
    setName(label); setOn(list); setBase(list); setAll(own)
  }
  const toggle = (e: string) => setOn(s => (s.includes(e) ? s.filter(x => x !== e) : [...s, e]))
  const chosen = W_EVENTS.filter(e => on.includes(e))
  const go = () => {
    pickShoot(WEDDING)
    // the form resets when the shoot changes, so hand over the events just after
    setTimeout(() => pickEvents(chosen), 0)
  }
  const chip = (e: string) => {
    const pressed = on.includes(e)
    return (
      <button key={e} type="button" aria-pressed={pressed} onClick={() => toggle(e)} className={`moment${pressed ? ' is-on' : ''}`}>
        {pressed ? <CheckIcon className="size-4" /> : <PlusIcon className="size-4" />}{e}
      </button>
    )
  }

  return (
    <div>
      <p id="plan-ask" className="font-heading text-[clamp(24px,2.6vw,32px)] leading-tight font-semibold">{t('Which is closest to your wedding?')}</p>
      <div role="group" aria-labelledby="plan-ask" className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {PRESETS.map(([label, list, Icon]) => (
          <button key={label} type="button" aria-pressed={name === label} onClick={() => start(label, list)} className={`plan-pick${name === label ? ' is-on' : ''}`}>
            <Icon className="size-8" strokeWidth={1.5} aria-hidden="true" />
            <span>{t(label)}</span>
          </button>
        ))}
      </div>

      {!name && (
        <p className="mt-4 flex flex-wrap items-center gap-x-6 text-base text-[#6a4048]">
          <button type="button" onClick={() => start('own', [])} className="plan-link">{t('Choose the moments myself')}</button>
          <a href={WHATSAPP_HELLO} target="_blank" rel="noopener" className="plan-link">{t('Not sure yet? Just ask us')}</a>
        </p>
      )}

      {name && (
        <div key={name} className="plan-result">
          <h3 className="text-[clamp(24px,2.6vw,32px)] leading-tight font-semibold">{t(name === 'own' ? 'Your wedding' : 'Here’s a good place to start')}</h3>
          <p className="mt-1 text-base text-[#6a4048]">{t(name === 'own' ? 'Tap the moments you’d like photographed.' : 'We’ve ticked these for you. Tap any you don’t need.')}</p>
          {all
            ? STAGES.map(([title, list]) => (
              <fieldset key={title} className="mt-5">
                <legend className="mb-2.5 text-[15px] font-bold">{t(title)}</legend>
                <div className="flex flex-wrap gap-2">{list.map(chip)}</div>
              </fieldset>
            ))
            : <div className="mt-4 flex flex-wrap gap-2">{W_EVENTS.filter(e => base.includes(e)).map(chip)}</div>}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            {chosen.length > 0 && (
              <Button render={<a href="#contact" onClick={go} />} className="h-12! rounded-full border-[#7a1733]! bg-[#7a1733]! px-6! text-base! font-bold text-white! hover:bg-[#5f1028]!">
                {t('Get a quote for this')} <ArrowRightIcon className="size-5" />
              </Button>
            )}
            {name !== 'own' && (
              <button type="button" aria-expanded={all} onClick={() => { if (all) setBase(b => [...new Set([...b, ...on])]); setAll(!all) }} className="plan-link">{t(all ? 'Show fewer' : 'Add more moments')}</button>
            )}
          </div>
          <p className="sr-only" aria-live="polite">{chosen.length} {t('moments chosen')}</p>
        </div>
      )}
    </div>
  )
}
