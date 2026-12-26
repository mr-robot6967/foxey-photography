import { useEffect, useMemo, useRef, useState } from 'react'
import { LocateFixedIcon, MoonIcon, SunIcon, SunriseIcon, SunsetIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SocialIcon } from '@/components/SocialIcon'
import { CITIES } from '@/data/cities'
import { WHATSAPP } from '@/data'
import { elevation, lightOfDay, zoneOffset } from '@/lib/sun'
import { pickDate, pickedDate } from '@/lib/shoot'
import { useT } from '@/lib/i18n'

type Place = { name: string; lat: number; lon: number; tz: string }
const label = (c: (typeof CITIES)[number]) => `${c[0]}, ${c[1]}`
const W = 600, H = 220, HORIZON = 150, SCALE = 1.5, STEP = 10 // chart size, horizon line, px per degree, minutes per sample

/** Sky colour for a sun height, from night through blue hour and golden hour to daylight. */
const SKY: [deg: number, rgb: [number, number, number]][] = [
  [-18, [10, 12, 30]], [-8, [20, 30, 70]], [-4, [52, 78, 140]], [-0.8, [122, 108, 150]], [2, [233, 150, 80]], [6, [240, 196, 120]], [14, [150, 186, 220]], [60, [120, 170, 220]],
]
function skyAt(deg: number) {
  if (deg <= SKY[0][0]) return `rgb(${SKY[0][1]})`
  for (let i = 1; i < SKY.length; i++) {
    const [d1, c1] = SKY[i], [d0, c0] = SKY[i - 1]
    if (deg <= d1) { const k = (deg - d0) / (d1 - d0); return `rgb(${c0.map((v, j) => Math.round(v + (c1[j] - v) * k))})` }
  }
  return `rgb(${SKY[SKY.length - 1][1]})`
}
const phaseOf = (deg: number) => (deg >= 6 ? 'Daylight' : deg >= -0.833 ? 'Golden hour' : deg >= -4 ? 'Blue hour' : 'Night')

/** When is the light best on your day? Drag the sun through the day, anywhere in the world. */
export default function GoldenHour() {
  const t = useT()
  const [date, setDate] = useState('')
  const [query, setQuery] = useState('Visakhapatnam, India')
  const [mine, setMine] = useState<Place | null>(null)
  const [locating, setLocating] = useState('')
  const [minute, setMinute] = useState(1020)
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
    const d = pickedDate()
    const now = new Date()
    setDate(d || new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10))
    const on = (e: Event) => setDate((e as CustomEvent<string>).detail)
    window.addEventListener('foxey:date', on)
    return () => window.removeEventListener('foxey:date', on)
  }, [])

  const place: Place | null = useMemo(() => {
    if (mine && query === mine.name) return mine
    const q = query.trim().toLowerCase()
    if (!q) return null
    const c = CITIES.find(c => label(c).toLowerCase() === q) ?? CITIES.find(c => c[0].toLowerCase().startsWith(q.split(',')[0].trim()))
    return c ? { name: label(c), lat: c[2], lon: c[3], tz: c[4] } : null
  }, [query, mine])

  const day = useMemo(() => {
    if (!place || !date) return null
    const offset = zoneOffset(date, place.tz)
    const l = lightOfDay(date, place.lat, place.lon, offset)
    const midnight = Date.parse(`${date}T00:00:00Z`) - offset * 60000
    const elev: number[] = []
    for (let m = 0; m <= 1440; m += STEP) elev.push(elevation(midnight + m * 60000, place.lat, place.lon))
    const min = (d: Date | null) => (d ? (d.getTime() - midnight) / 60000 : null)
    return { l, elev, midnight, min }
  }, [place, date])

  const time = (d: Date | null) => (d && place ? d.toLocaleTimeString(undefined, { timeZone: place.tz, hour: 'numeric', minute: '2-digit' }) : '–')
  const longDate = date ? new Date(`${date}T00:00`).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : ''

  // when the day or place changes, the sun glides from sunrise to the start of evening golden hour
  const raf = useRef(0)
  useEffect(() => {
    if (!day) return
    const end = (day.min(day.l.goldenEveningStart) ?? 1017) + 3 // just inside golden hour
    const start = day.min(day.l.sunrise) ?? 360
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setMinute(end); return }
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 1800), ease = 1 - Math.pow(1 - p, 3)
      setMinute(start + (end - start) * ease)
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [day])

  const locate = () => {
    if (!navigator.geolocation) { setLocating('Your browser can’t share its location.'); return }
    setLocating('Finding you…')
    navigator.geolocation.getCurrentPosition(
      p => { const m = { name: 'My location', lat: p.coords.latitude, lon: p.coords.longitude, tz: Intl.DateTimeFormat().resolvedOptions().timeZone }; setMine(m); setQuery(m.name); setLocating('') },
      () => setLocating('Location wasn’t shared. Type your city instead.'),
      { timeout: 10000, maximumAge: 600000 },
    )
  }

  // drag anywhere on the sky to move the sun
  const svg = useRef<SVGSVGElement>(null)
  const drag = (clientX: number) => {
    const r = svg.current?.getBoundingClientRect()
    if (!r) return
    cancelAnimationFrame(raf.current)
    setMinute(Math.max(0, Math.min(1440, ((clientX - r.left) / r.width) * 1440)))
  }

  const l = day?.l
  const y = (deg: number) => HORIZON - Math.max(-24, deg) * SCALE
  const path = day ? `M${day.elev.map((e, i) => `${((i * STEP) / 1440) * W} ${y(e)}`).join(' L')}` : ''
  const at = day && place ? elevation(day.midnight + minute * 60000, place.lat, place.lon) : 0 // exact, not the nearest sample
  const sunX = (minute / 1440) * W, sunY = y(at)
  const phase = phaseOf(at)
  const nowTime = day ? time(new Date(day.midnight + minute * 60000)) : ''
  const ask = `${WHATSAPP}?text=${encodeURIComponent(`Hi Foxey Photography, are you free on ${longDate}${place ? ` in ${place.name}` : ''}?`)}`
  const noSet = l && !l.sunset, noRise = l && !l.sunrise
  const hours = [6, 12, 18].map(h => (mounted ? new Date(Date.UTC(2000, 0, 1, h)).toLocaleTimeString(undefined, { timeZone: 'UTC', hour: 'numeric' }) : `${h}:00`))

  const city = place && (place === mine ? t('your area') : place.name.split(',')[0])
  return (
    <div className="light-card">
      <div className="grid items-end gap-x-12 gap-y-6 md:grid-cols-[1fr_auto]">
        <div>
          <h3 className="text-[clamp(24px,2.6vw,32px)] leading-tight font-semibold">{t('The best time for your couple photos')}</h3>
          {/* the answer, in one line */}
          <p className="mt-3 flex items-center gap-3 font-heading text-[clamp(30px,5vw,52px)] leading-none font-semibold text-gold tabular-nums" aria-live="polite">
            <SunsetIcon className="size-[.8em] flex-none" aria-hidden="true" />
            {l?.goldenEveningStart && l.sunset ? `${time(l.goldenEveningStart)} – ${time(l.sunset)}` : '–'}
          </p>
          <p className="mt-3 text-base text-soft">{city
            ? t('Just before sunset in {c}, when the light is soft and warm.', { c: city })
            : t('We don’t know that city yet. Try a nearby one, or use your location.')}</p>
        </div>
        <label className="grid gap-1.5 text-[15px] font-semibold md:w-[240px]">{t('Your wedding date')}
          <Input type="date" size="lg" value={date} onChange={e => { const v = (e.target as HTMLInputElement).value; setDate(v); if (v) pickDate(v) }} />
        </label>
      </div>
      <button type="button" aria-expanded={open} aria-controls="light-more" onClick={() => setOpen(!open)} className="plan-link mt-4">{t(open ? 'Show less' : 'Change city or see the whole day')}</button>

      {open && <div id="light-more" className="mt-5 grid gap-x-10 gap-y-5 lg:grid-cols-2">
        <div className="grid content-start gap-4">
          <form onSubmit={e => e.preventDefault()} className="grid gap-3">
            <label className="grid gap-1.5 text-[15px] font-semibold">{t('City')}
              <Input size="lg" list="gh-cities" value={query} onChange={e => setQuery((e.target as HTMLInputElement).value)} autoComplete="off" spellCheck={false} />
            </label>
            <datalist id="gh-cities">{CITIES.map(c => <option key={label(c)} value={label(c)} />)}</datalist>
            <button type="button" onClick={locate} className="preset inline-flex w-fit items-center gap-1.5"><LocateFixedIcon className="size-4" /> {t('Use my location')}</button>
            {locating && <p className="text-[15px] text-soft" role="status">{t(locating)}</p>}
          </form>
      {l && (noSet ? <p>{t('The sun doesn’t set that day: light all night.')}</p> : noRise ? <p>{t('The sun doesn’t rise that day.')}</p> : (
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['Morning', [[MoonIcon, 'Blue hour', l.blueStart, l.sunrise, 'blue'], [SunriseIcon, 'Sunrise', l.sunrise, null, ''], [SunIcon, 'Golden hour', l.sunrise, l.goldenMorningEnd, 'gold']]],
            ['Evening', [[SunIcon, 'Golden hour', l.goldenEveningStart, l.sunset, 'gold'], [SunsetIcon, 'Sunset', l.sunset, null, ''], [MoonIcon, 'Blue hour', l.sunset, l.blueEnd, 'blue']]],
          ].map(([part, rows]) => (
            <div key={part as string} className="times">
              <p className="eyebrow">{t(part as string)}</p>
              <ul className="mt-2 grid">
                {(rows as [typeof SunIcon, string, Date | null, Date | null, string][]).map(([Icon, name, a, b, kind]) => (
                  <li key={name} className={`time-row ${kind ? `is-${kind}` : ''}`}>
                    <Icon className="size-4 flex-none" aria-hidden="true" />
                    <span className="flex-1">{t(name)}</span>
                    <strong className="tabular-nums">{time(a)}{b && <> – {time(b)}</>}</strong>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
        </div>
      <figure className="sky">
        {day && !noSet && !noRise && (
          <div className="sky-read" aria-live="polite">
            <span className="text-[clamp(28px,3vw,34px)] leading-none font-semibold tabular-nums">{nowTime}</span>
            <span className={`sky-phase is-${phase.split(' ')[0].toLowerCase()}`}>{t(phase)}</span>
          </div>
        )}
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full touch-pan-y select-none" role="img"
          aria-label={l && place ? `${t('Sunrise')} ${time(l.sunrise)}, ${t('Sunset')} ${time(l.sunset)}, ${place.name}, ${longDate}` : t('Choose a date and city to see your light.')}
          onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); drag(e.clientX) }}
          onPointerMove={e => { if (e.buttons) drag(e.clientX) }}>
          <defs>
            {/* the light along the horizon through the day, as a thin band */}
            <linearGradient id="gh-band" x1="0" x2="1" y1="0" y2="0">
              {day?.elev.filter((_, i) => i % 3 === 0).map((e, i, a) => <stop key={i} offset={i / (a.length - 1)} stopColor={skyAt(e)} />)}
            </linearGradient>
            <linearGradient id="gh-fade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#120c0e" stopOpacity=".55" /><stop offset="1" stopColor="#120c0e" stopOpacity="0" /></linearGradient>
            <radialGradient id="gh-glow"><stop offset="0" stopColor="#fff3c8" /><stop offset=".35" stopColor="#ffc95e" stopOpacity=".9" /><stop offset="1" stopColor="#ffb340" stopOpacity="0" /></radialGradient>
          </defs>
          {/* the whole sky takes the colour of the moment the sun is at */}
          <rect width={W} height={HORIZON} fill={day ? skyAt(at) : '#1c1416'} className="sky-fill" />
          <rect width={W} height={HORIZON} fill="url(#gh-fade)" />
          <rect y={HORIZON} width={W} height={H - HORIZON} fill="#0d0809" />
          {day && <rect y={HORIZON + 1} width={W} height="10" fill="url(#gh-band)" opacity=".9" />}
          {day && <path d={path} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2" strokeDasharray="1 0" />}
          <line x1="0" x2={W} y1={HORIZON} y2={HORIZON} stroke="#f5efe6" strokeOpacity=".45" />
          <line x1={sunX} x2={sunX} y1="0" y2={H - 26} stroke="#f5efe6" strokeOpacity=".25" strokeDasharray="3 4" />
          {hours.map((h, i) => <text key={i} x={((i + 1) / 4) * W} y={H - 12} textAnchor="middle" className="sky-hour">{h}</text>)}
          {day && <>
            <circle cx={sunX} cy={sunY} r="30" fill="url(#gh-glow)" opacity={at > -2 ? 1 : 0.25} />
            <circle cx={sunX} cy={sunY} r="8" fill={at > -0.833 ? '#fff6d6' : '#c9d4f2'} />
          </>}
        </svg>
        <label className="mt-3 block">
          <span className="sr-only">{t('Move through the day')}</span>
          <input type="range" min={0} max={1440} step={5} value={Math.round(minute)} disabled={!day}
            onChange={e => { cancelAnimationFrame(raf.current); setMinute(Number(e.target.value)) }} aria-valuetext={`${nowTime}, ${t(phase)}`} className="sky-range" />
        </label>
        <p className="mt-1 text-center text-[13px] text-soft">{t('Drag the sun through the day')}</p>
      </figure>
      </div>}
      {date && place && open && (
        <Button render={<a href={ask} target="_blank" rel="noopener" />} className="mt-6 h-12! w-fit rounded-full border-ink/50! bg-transparent! px-6! text-base! font-bold text-ink! hover:bg-white/8!">
          <SocialIcon kind="wa" className="size-5" /> {t('Ask if we’re free that day')}
        </Button>
      )}
    </div>
  )
}
