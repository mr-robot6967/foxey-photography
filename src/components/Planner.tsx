import { useState, type CSSProperties } from 'react'
import { ArrowRightIcon, CheckIcon, PlusIcon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { pickEvents, pickShoot } from '@/lib/shoot'
import { W_EVENTS } from '@/data'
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
const PRESETS: [label: string, events: string[]][] = [
  ['Telugu wedding', ['Engagement (Nischitartham)', 'Pre-wedding shoot', 'Haldi / Mangala snanam', 'Pellikuthuru (bride ceremony)', 'Pellikoduku (groom ceremony)', 'Bride and groom getting ready', 'Wedding / Muhurtham', 'Reception', 'Satyanarayana vratham']],
  ['North Indian wedding', ['Engagement (Nischitartham)', 'Haldi / Mangala snanam', 'Mehendi', 'Sangeet', 'Bride and groom getting ready', 'Baraat / groom entry', 'Wedding / Muhurtham', 'Reception']],
  ['Church or civil wedding', ['Engagement (Nischitartham)', 'Bride and groom getting ready', 'Church, civil or other ceremony', 'First dance', 'Reception']],
  ['Destination weekend', ['Pre-wedding shoot', 'Mehendi', 'Sangeet', 'Cocktail party', 'Bride and groom getting ready', 'Wedding / Muhurtham', 'Reception', 'Post-wedding shoot']],
]

/**
 * Couples tap the moments they want covered and watch their wedding lay itself out, stage by stage.
 * "Continue" carries the list into the enquiry form, already ticked. No prices are shown or guessed.
 */
export default function Planner() {
  const t = useT()
  const [on, setOn] = useState<string[]>([])
  const toggle = (e: string) => setOn(s => (s.includes(e) ? s.filter(x => x !== e) : [...s, e]))
  const chosen = W_EVENTS.filter(e => on.includes(e))
  const go = () => {
    pickShoot(WEDDING)
    // the form resets when the shoot changes, so hand over the events just after
    setTimeout(() => pickEvents(chosen), 0)
  }

  return (
    <div className="grid content-start gap-6">
      <div>
        <h3 className="text-[clamp(28px,3vw,36px)] leading-tight font-semibold">{t('Plan your coverage')}</h3>
        <p className="mt-1.5 text-base text-soft">{t('Tap the moments you want covered. Your wedding lays itself out in order.')}</p>
      </div>

      <div>
        <p className="eyebrow">{t('Start from')}</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {PRESETS.map(([label, list]) => {
            const same = list.length === on.length && list.every(e => on.includes(e))
            return <button key={label} type="button" aria-pressed={same} onClick={() => setOn(same ? [] : list)} className={`preset${same ? ' is-on' : ''}`}>{t(label)}</button>
          })}
        </div>
      </div>

      <div className="grid gap-3">
        {STAGES.map(([title, list], si) => {
          const n = list.filter(e => on.includes(e)).length
          return (
            <fieldset key={title} className="stage" style={{ '--fill': n / list.length } as CSSProperties}>
              <legend className="sr-only">{t(title)}</legend>
              <div className="flex items-center gap-3 text-[15px] font-bold" aria-hidden="true">
                <span className="stage-no">{si + 1}</span>{t(title)}
                <span className="ms-auto text-[13px] font-semibold text-soft tabular-nums">{n}/{list.length}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {list.map(e => {
                  const pressed = on.includes(e)
                  return (
                    <button key={e} type="button" aria-pressed={pressed} onClick={() => toggle(e)} className={`moment${pressed ? ' is-on' : ''}`}>
                      {pressed ? <CheckIcon className="size-4" /> : <PlusIcon className="size-4 opacity-60" />}{e}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          )
        })}
      </div>

      {chosen.length > 0 && (
        <a href="#contact" onClick={go} className="plan-pill">
          <span className="plan-count">{chosen.length}</span>{t('Continue to your quote')} <ArrowRightIcon className="size-5" />
        </a>
      )}

      <div className="plan-card">
        <div className="flex min-h-11 items-center justify-between gap-3">
          <p className="font-heading text-[26px] leading-none font-semibold">{t('Your wedding')}</p>
          {chosen.length > 0 && <button type="button" onClick={() => setOn([])} className="min-h-11 text-[14px] font-bold text-soft underline underline-offset-4 hover:text-ink">{t('Clear')}</button>}
        </div>
        <p className="sr-only" aria-live="polite">{chosen.length} {t('moments chosen')}</p>
        {chosen.length === 0
          ? <p className="mt-2 text-[15px] text-soft">{t('Your moments will appear here, in the order they happen.')}</p>
          : <>
            <ol className="plan-line mt-4">
              {STAGES.map(([title, list]) => {
                const here = chosen.filter(e => list.includes(e))
                return here.length > 0 && (
                  <li key={title}>
                    <p className="plan-stage">{t(title)}</p>
                    <ol className="grid">
                      {here.map(e => (
                        <li key={e} className="plan-item">
                          <span className="plan-dot" aria-hidden="true" />
                          <span className="flex-1">{e}</span>
                          <button type="button" onClick={() => toggle(e)} aria-label={`${t('Remove')}: ${e}`} className="plan-x"><XIcon className="size-4" /></button>
                        </li>
                      ))}
                    </ol>
                  </li>
                )
              })}
            </ol>
            <Button render={<a href="#contact" onClick={go} />} className="mt-5 h-12! w-full rounded-full border-ember! bg-ember! px-6! text-base! font-bold text-[#1a1012]! hover:bg-[#e6c07a]!">
              {t('Continue to your quote')} <ArrowRightIcon className="size-5" />
            </Button>
          </>}
      </div>
    </div>
  )
}
