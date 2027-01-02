import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { MenuIcon, PlayIcon } from 'lucide-react'
import SplitText from '@/components/SplitText'
import AnimatedContent from '@/components/AnimatedContent'
import AccordionGallery from '@/components/AccordionGallery'
import SpotlightCard from '@/components/SpotlightCard'
import ClientPages from '@/components/ClientPages'
import PhotoSlider from '@/components/PhotoSlider'
import FilmPreview, { useNear, useRest } from '@/components/FilmPreview'
import Knot from '@/components/Knot'
import DateCheck from '@/components/DateCheck'
import ScrollExpand from '@/components/ScrollExpand'
import Viewfinder from '@/components/Viewfinder'
import HeroHud from '@/components/HeroHud'
import HeroPhotos from '@/components/HeroPhotos'
import SaveTheDate from '@/components/SaveTheDate'
import { flash, stackCards } from '@/lib/camera'
import Magnet from '@/components/Magnet'
import { FoxLogo, SocialIcon } from '@/components/SocialIcon'
import { Button } from '@/components/ui/button'
import { Dialog, DialogPopup, DialogTitle } from '@/components/ui/dialog'
import { Sheet, SheetPopup, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { photo } from '@/lib/photo'
import { pickShoot } from '@/lib/shoot'
import { DIVISIONS, EDITS, FILMS, FAQ, MARQUEE, PHONE, PHONE_PRETTY, PHOTOS, RITUALS, SOCIAL, WHATSAPP, WHATSAPP_HELLO, type Film } from '@/data'
import { LangProvider, LangSelect, useT } from '@/lib/i18n'
import BeforeAfter from '@/components/BeforeAfter'
import InstaStrip from '@/components/InstaStrip'

const Enquiry = lazy(() => import('@/components/Enquiry'))
const Planner = lazy(() => import('@/components/Planner'))
const GoldenHour = lazy(() => import('@/components/GoldenHour'))
const ScrollVelocity = lazy(() => import('@/components/ScrollVelocity'))

const NAV = [
  ['#fairy-knots', 'Weddings'], ['#portfolio', 'Portfolio'], ['#clients', 'Client pages'], ['#films', 'Films'], ['#plan', 'Plan'],
  ['#services', 'Services'], ['#about', 'About'],
]
// each has its own page, written by scripts/pages.mjs
const MORE = [
  ['/wedding-photography/', 'Wedding photography'], ['/pre-wedding-shoot/', 'Pre-wedding shoots'], ['/maternity-seemantham-baby-photography/', 'Maternity and baby'],
  ['/event-photography/', 'Events'], ['/product-photography/', 'Product photography'],
]
const WEDDING = 'Wedding (Fairy Knots by Foxey)'
const SITE = 'https://foxeyphotography.com/'
/** A WhatsApp message ready to forward to the family group. */
const shareLink = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`
const LATEST_FILMS = 'videoseries?list=UUWv8Oi5M1gdjYdgEHofPzpw'

/* button looks, on top of the coss ui Button */
const btn = 'h-12! rounded-full px-6! text-base! font-bold'
const solid = `${btn} border-ember! bg-ember! text-[#1a1012]! hover:bg-[#e6c07a]!`
const maroon = `${btn} border-[#7a1733]! bg-[#7a1733]! text-white! hover:bg-[#5f1028]!`
const lineOnDark = `${btn} border-ink/50! bg-transparent! text-ink! hover:border-ink! hover:bg-white/8!`
const lineOnLight = `${btn} border-[#4a0f22]/50! bg-transparent! text-[#4a0f22]! hover:border-[#4a0f22]! hover:bg-[#7a1733]/8!`

function useMedia(query: string) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const m = window.matchMedia(query)
    const sync = () => setOn(m.matches)
    sync(); m.addEventListener('change', sync)
    return () => m.removeEventListener('change', sync)
  }, [query])
  return on
}

/* ---------- header, with a full menu on phones ---------- */
function Header() {
  const t = useT()
  const [open, setOpen] = useState(false)
  const goTo = useRef<string | null>(null)
  const [here, setHere] = useState('')
  // which section is in the middle of the screen
  useEffect(() => {
    const seen = new Set<string>()
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => (e.isIntersecting ? seen.add(`#${e.target.id}`) : seen.delete(`#${e.target.id}`)))
      setHere(NAV.map(([h]) => h).find(h => seen.has(h)) ?? '')
    }, { rootMargin: '-45% 0px -54% 0px' })
    NAV.forEach(([h]) => { const el = document.querySelector(h); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  // the gold thread under the menu fills as the page is read
  const bar = useRef<HTMLElement>(null)
  useEffect(() => {
    let raf = 0
    const draw = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      bar.current?.style.setProperty('--read', String(max > 0 ? Math.min(1, scrollY / max) : 0))
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(draw) }
    draw(); addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', queue); removeEventListener('resize', queue) }
  }, [])
  // the page can't scroll while the menu is open, so jump to the section once it has closed
  const afterClose = (isOpen: boolean) => {
    if (isOpen || !goTo.current) return
    const hash = goTo.current
    goTo.current = null
    history.pushState(null, '', hash)
    document.querySelector(hash)?.scrollIntoView()
  }
  return (
    <header ref={bar} className="reading sticky top-0 z-40 border-b border-line bg-bg/97 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="wrap flex h-16 items-center gap-3">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 no-underline" aria-label="Foxey Photography home">
          <FoxLogo className="h-11 w-auto flex-none" />
          <span className="font-heading text-[clamp(20px,5.6vw,24px)] leading-none font-semibold whitespace-nowrap">Foxey Photography</span>
        </a>
        <nav aria-label="Sections" className="ms-auto hidden gap-6 whitespace-nowrap xl:flex 2xl:gap-7">
          {NAV.map(([h, label]) => (
            <a key={h} href={h} aria-current={here === h ? 'true' : undefined} className="nav-link">{t(label)}</a>
          ))}
        </nav>
        <LangSelect className="ms-auto hidden sm:flex xl:ms-4" />
        <Button render={<a href="#contact" />} className={`${solid} hidden! h-11! sm:inline-flex! lg:ms-1`}>{t('Get a quote')}</Button>
        <Sheet open={open} onOpenChange={setOpen} onOpenChangeComplete={afterClose}>
          <SheetTrigger render={<Button variant="ghost" className="size-12! rounded-full p-0! text-ink! max-sm:ms-auto xl:hidden!" aria-label="Open menu" />}>
            <MenuIcon className="size-6!" />
          </SheetTrigger>
          <SheetPopup side="right" className="w-full! max-w-[420px]! overflow-y-auto overscroll-contain bg-bg! pt-[env(safe-area-inset-top)] pe-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)]"
            closeProps={{ className: 'absolute end-2 top-2 mt-[env(safe-area-inset-top)] me-[env(safe-area-inset-right)] z-10', render: <Button variant="ghost" className="size-12! rounded-full p-0! text-ink! [&_svg]:size-6!" /> }}>
            <div className="flex min-h-full flex-col px-6 pt-4 pb-6">
              <SheetTitle className="flex h-8 items-center text-base! text-soft">{t('Menu')}</SheetTitle>
              <nav aria-label="Menu" className="mt-4 grid">
                {[...NAV, ['#contact', 'Get a quote']].map(([h, label]) => (
                  <a key={h} href={h} onClick={e => { e.preventDefault(); goTo.current = h; setOpen(false) }}
                    className="flex min-h-14 items-center border-b border-line font-heading text-[30px] leading-none font-semibold no-underline active:text-blush">{t(label)}</a>
                ))}
              </nav>
              <LangSelect className="mt-6 self-start" />
              <div className="mt-auto grid gap-3 pt-8">
                <Button render={<a href={WHATSAPP_HELLO} target="_blank" rel="noopener" />} className={solid}><SocialIcon kind="wa" className="size-5" /> {t('Chat on WhatsApp')}</Button>
                <Button variant="outline" render={<a href={`tel:${PHONE}`} />} className={lineOnDark}><SocialIcon kind="phone" className="size-5" /> {PHONE_PRETTY}</Button>
              </div>
            </div>
          </SheetPopup>
        </Sheet>
      </div>
    </header>
  )
}

/* ---------- hero: the name on a black see-through band, below the couple's faces on every screen ---------- */
/** One word of the name; each letter rises in turn, then a gold light runs across them. */
function Letters({ word, from }: { word: string; from: number }) {
  return (
    <span className="word" aria-hidden="true">
      {[...word].map((c, i) => <span key={i} className="letter" style={{ '--i': from + i } as CSSProperties}>{c}</span>)}
    </span>
  )
}

/* soft lights around the edges of the photo, away from the faces: left %, top %, size px, delay s */
const LIGHTS = [[6, 14, 10, 0], [14, 44, 7, 1.6], [3, 66, 12, 2.8], [46, 8, 8, 0.9], [53, 30, 6, 3.4], [47, 50, 9, 2.1], [84, 10, 11, 1.2], [92, 32, 8, 3], [96, 58, 12, 0.4], [88, 70, 7, 2.4]]

function Hero() {
  const t = useT()
  return (
    <section className="hero">
      <div className="hero-photo">
        {/* phones get a square crop, which is all they show; made from photos/beach-white.jpg */}
        <picture>
          {(['avif', 'webp'] as const).flatMap(ext => [
            <source key={`phone-${ext}`} media="(max-width: 767px)" type={`image/${ext}`} sizes="128vw"
              srcSet={[640, 960, 1365].map(w => `/img/hero-hd/phone-${w}.${ext} ${w}w`).join(', ')} />,
            <source key={`wide-${ext}`} type={`image/${ext}`} sizes="max(100vw, 150vh)"
              srcSet={[1200, 1600, 2048].map(w => `/img/hero-hd/wide-${w}.${ext} ${w}w`).join(', ')} />,
          ])}
          <img src="/img/hd/beach-white.jpg" width={2048} height={1365} fetchPriority="high"
            alt="A couple in white stand forehead to forehead by the sea" />
        </picture>
        <HeroPhotos />
        <div className="lights" aria-hidden="true">
          {LIGHTS.map(([x, y, size, delay]) => <i key={x} style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, animationDelay: `${delay}s` }} />)}
        </div>
        <HeroHud />
      </div>
      <div className="hero-words">
        <h1 className="font-heading font-semibold" aria-label="Foxey Photography"><Letters word="Foxey" from={0} /> <Letters word="Photography" from={5} /></h1>
        <p className="hero-line">{t('Weddings of every tradition, in Visakhapatnam, across India and abroad, plus events, baby ceremonies, portraits and product shoots. Every glance, told as one story.')}</p>
        <div className="hero-actions">
          <Magnet padding={40} magnetStrength={5}>
            <Button render={<a href="#contact" />} className={solid}>{t('Get a quote')}</Button>
          </Magnet>
          <Button variant="outline" render={<a href="#portfolio" />} className={lineOnDark}>{t('See the work')}</Button>
        </div>
      </div>
    </section>
  )
}

/* ---------- the wedding, in order ---------- */
function Rituals() {
  return (
    <>
      {/* phones: swipe through */}
      <ul className="strip md:hidden" aria-label="Wedding rituals, in order" tabIndex={0}>
        {RITUALS.map(r => (
          <li key={r.img} className="w-[min(76vw,340px)]">
            <img {...photo(r.img)} sizes="(min-width: 450px) 640px, 143vw" loading="lazy" decoding="async" alt={r.alt}
              style={{ objectPosition: r.at }} className="develop aspect-4/5 w-full rounded-md object-cover" />
            <h3 className="mt-3.5 text-[28px] leading-none font-semibold">{r.title}</h3>
            <p className="mt-1.5 text-base text-[#6a4048]">{r.text}</p>
          </li>
        ))}
      </ul>
      {/* larger screens: React Bits accordion, opens on hover, tap or keyboard */}
      <div className="hidden md:block">
        <AccordionGallery
          items={RITUALS.map(r => ({ image: photo(r.img).src, srcSet: photo(r.img).srcSet, label: r.title, text: r.text, alt: r.alt, position: r.at }))}
          defaultIndex={2} height={560} gap={8} radius={6} expandRatio={0.5} tilt={0} parallax={0.25} grayscale={false}
          accentColor="#7a1733" overlayColor="#1a0a10"
        />
      </div>
    </>
  )
}

function Heading({ title, children, light }: { title: string; children?: ReactNode; light?: boolean }) {
  const t = useT()
  const text = t(title)
  return (
    <div className="mb-[clamp(24px,4vw,44px)] grid gap-3">
      <SplitText key={text} text={text} tag="h2" splitType="words" delay={60} duration={0.7} textAlign="left"
        className="pb-1 font-heading text-[clamp(38px,5.4vw,64px)] leading-[1.02] font-semibold" />
      {children && <p className={`max-w-[36em] text-[17px] ${light ? 'text-[#6a4048]' : 'text-soft'}`}>{typeof children === 'string' ? t(children) : children}</p>}
    </div>
  )
}

/* ---------- one film, grown to fill the screen as you scroll (React Bits ScrollExpand) ---------- */
function Cinema({ film, phone, paused, onPlay }: { film: Film; phone: boolean; paused: boolean; onPlay: (f: Film) => void }) {
  const t = useT()
  const { ref, near, ready } = useNear<HTMLDivElement>()
  return (
    <div ref={ref}>
      {/* the silent preview plays by itself; the photo shows until it starts, or if it can't */}
      <ScrollExpand useWindowScroll src={`https://i.ytimg.com/vi/${film.id}/maxres1.jpg`} alt=""
        startWidth={phone ? 82 : 46} startHeight={phone ? 34 : 50} startRadius={6} mediaZoom={1.25}
        scrollDistance={phone ? 0.7 : 0.9} holdDistance={0.25} smoothing={0.06} overlayScrim={0.35} className="cinema"
        backdrop={ready && <FilmPreview id={film.id} loop settle={4200} play={near && !paused} />}>
        <div className="absolute inset-0">
          <div className="absolute inset-0 cursor-pointer" data-cursor="Play" onClick={() => onPlay(film)}>
            <span className="film-shade" />
          </div>
          <button type="button" onClick={() => onPlay(film)} className="cinema-play group" aria-label={`Play ${film.t}, ${film.d}, with sound`}>
            <span className="grid size-16 flex-none place-items-center rounded-full bg-ink text-[#1a1314] transition-[background-color,color,transform] duration-300 group-hover:scale-110 group-hover:bg-ember group-hover:text-[#1a1012] md:size-24">
              <PlayIcon className="ms-1 size-7 fill-current md:size-10" />
            </span>
            <span>
              <span className="block font-heading text-[clamp(32px,6vw,84px)] leading-none font-semibold">{film.t}</span>
              <span className="mt-1.5 block text-lg">{t('Watch with sound')}</span>
            </span>
          </button>
        </div>
      </ScrollExpand>
    </div>
  )
}

/* ---------- films ---------- */
function FilmCard({ film, onPlay }: { film: Film; onPlay: (f: Film) => void }) {
  const { resting, stop, handlers } = useRest()
  return (
    <button type="button" onClick={() => { stop(); onPlay(film) }} {...handlers} aria-label={`Play ${film.t}, ${film.d}`}
      className="film group" data-cursor="Play">
      <img className="develop" src={`https://i.ytimg.com/vi/${film.id}/maxresdefault.jpg`} alt="" loading="lazy" decoding="async" />
      {resting && <FilmPreview id={film.id} />}
      <span className="film-shade" />
      <span className="absolute start-4 bottom-4 end-4 flex items-end gap-3 leading-tight">
        <span className="grid size-11 flex-none place-items-center rounded-full bg-ink text-[#1a1314] transition-colors group-hover:bg-ember group-hover:text-[#1a1012]">
          <PlayIcon className="ms-0.5 size-5 fill-current" />
        </span>
        <span className="min-w-0">
          <b className="block font-heading text-[22px] leading-none font-semibold">{film.t}</b>
          <span className="mt-1 block text-[15px]">{film.d}</span>
        </span>
      </span>
    </button>
  )
}

function Films({ onPlay }: { onPlay: (f: Film) => void }) {
  const weddings = FILMS.filter(f => f.c === 'wedding' && f !== FILMS[0]) // the first film has the big screen above
  const others = FILMS.filter(f => f.c !== 'wedding')
  const tab = 'h-12! rounded-full! px-5! text-base! font-bold! text-soft data-active:text-[#1a1314]!'
  return (
    <Tabs defaultValue="weddings" className="gap-6!">
      <TabsList className="rounded-full! bg-panel! p-1! [&_[data-slot=tab-indicator]]:rounded-full! [&_[data-slot=tab-indicator]]:bg-ink!">
        <TabsTab value="weddings" className={tab}>Weddings</TabsTab>
        <TabsTab value="others" className={tab}>Everything else</TabsTab>
      </TabsList>
      <TabsPanel value="weddings" className="film-grid md:grid-cols-3">
        {weddings.map(f => <FilmCard key={f.id} film={f} onPlay={onPlay} />)}
      </TabsPanel>
      <TabsPanel value="others" className="film-grid md:grid-cols-2">
        {others.map(f => <FilmCard key={f.id} film={f} onPlay={onPlay} />)}
      </TabsPanel>
    </Tabs>
  )
}

/* ---------- call, WhatsApp and quote, always in thumb reach on phones ---------- */
function ThumbBar() {
  const t = useT()
  const [show, setShow] = useState(false)
  useEffect(() => {
    // hidden on the first screen (it has its own buttons) and beside the form (so it never covers it)
    const seen = new Map<Element, boolean>()
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => seen.set(e.target, e.isIntersecting))
      setShow(![...seen.values()].some(Boolean))
    })
    document.querySelectorAll('.hero, #contact').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  const item = 'flex min-h-14 flex-1 items-center justify-center gap-2 text-[15px] font-bold no-underline'
  return (
    <nav aria-label="Quick contact" inert={!show}
      className={`fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] transition-transform duration-300 md:hidden ${show ? '' : 'translate-y-[calc(100%+64px)]'}`}>
      <a href={`tel:${PHONE}`} className={item}><SocialIcon kind="phone" className="size-5" /> {t('Call')}</a>
      <span className="w-[88px] flex-none" aria-hidden="true" />
      <a href={WHATSAPP_HELLO} target="_blank" rel="noopener" className={item}><SocialIcon kind="wa" className="size-5" /> {t('WhatsApp')}</a>
      <a href="#contact" onClick={flash} className="shutter" aria-label={t('Get a quote')}><span className="shutter-ring"><span /></span><span className="shutter-word">{t('Quote')}</span></a>
    </nav>
  )
}

/* ---------- page ---------- */
export default function App() {
  return <LangProvider><Page /></LangProvider>
}

function Page() {
  const t = useT()
  const [playing, setPlaying] = useState<{ title: string; src: string; link: string } | null>(null)
  const phone = useMedia('(max-width: 639px)')
  // phones: service cards stack as you scroll
  useEffect(() => stackCards(document.querySelector<HTMLElement>('#services .stack')), [])
  // links from the blog (/#contact) land in the right place once the photo grid has its height
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    const settle = new ResizeObserver(() => target.scrollIntoView({ behavior: 'instant' }))
    const stop = () => settle.disconnect()
    settle.observe(document.body)
    const t = setTimeout(stop, 2000)
    // never fight someone who has started scrolling
    const inputs = ['touchstart', 'wheel', 'keydown', 'pointerdown'] as const
    inputs.forEach(n => window.addEventListener(n, stop, { once: true, passive: true }))
    return () => { stop(); clearTimeout(t); inputs.forEach(n => window.removeEventListener(n, stop)) }
  }, [])
  const play = (f: Film) => setPlaying({ title: `${f.t} · ${f.d}`, src: `${f.id}?autoplay=1&rel=0`, link: `https://youtu.be/${f.id}` })

  return (
    <div className="isolate">
      <a href="#main" className="skip">Skip to content</a>
      <div id="top" />
      <Header />

      <main id="main">
        <Hero />
        <DateCheck />

        {/* ---- Fairy Knots, the wedding studio ---- */}
        <section id="fairy-knots" className="bg-ivory pb-[clamp(56px,8vw,120px)] text-[#4a0f22]">
          <Knot />
          <div className="wrap">
            <div className="mb-[clamp(28px,4vw,52px)] grid items-end gap-x-12 gap-y-4 md:grid-cols-[auto_1fr]">
              <h2>
                <AnimatedContent wipe="right" distance={0} duration={1.6} className="-ms-2 -mb-[.12em] px-2 pt-2 pb-[.28em] font-script text-[clamp(56px,18.5vw,72px)] md:text-[clamp(84px,12vw,148px)] leading-[.95] font-normal whitespace-nowrap text-[#7a1733]">Fairy Knots</AnimatedContent>
                <span className="block font-heading text-[clamp(22px,2.4vw,30px)] leading-none font-semibold">by Foxey</span>
              </h2>
              <p className="max-w-[34em] text-[17px] text-[#6a4048] md:justify-self-end md:text-lg">{t('The wedding studio of Foxey Photography, for couples of every faith and tradition, at home or far away, who want every moment remembered.')}</p>
            </div>
          </div>
          <AnimatedContent distance={80} duration={1.1} className="md:wrap"><Rituals /></AnimatedContent>
          <div className="wrap">
            <AnimatedContent distance={36} stagger={0.12} className="mt-[clamp(32px,5vw,64px)] grid gap-x-10 gap-y-6 border-t border-[#d9c3ab] pt-6 sm:grid-cols-3">
              {[
                ['The wedding day', 'Muhurtham, church, nikah or garden vows: the ceremony, portraits and reception, start to finish.'],
                ['Engagement and celebrations', 'Ring ceremonies, haldi, mehendi, sangeet, rehearsal dinners and parties, candid and family.'],
                ['Films and albums', 'Cinematic highlight films, full-length films and designed albums.'],
              ].map(([b, s]) => (
                <div key={b}><h3 className="text-[26px] leading-tight font-semibold">{t(b)}</h3><p className="mt-1 text-base text-[#6a4048]">{t(s)}</p></div>
              ))}
            </AnimatedContent>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button render={<a href="#contact" onClick={() => pickShoot(WEDDING)} />} className={maroon}>{t('Ask for a wedding quote')}</Button>
              <Button variant="outline" render={<a href="https://instagram.com/fairyknotsbyfoxey" target="_blank" rel="noopener" />} className={lineOnLight}>
                <SocialIcon kind="ig" className="size-5" /> @fairyknotsbyfoxey
              </Button>
              <a href="/wedding-photography/" className="inline-flex min-h-12 items-center px-2 font-bold underline underline-offset-4">{t('What we cover')}</a>
            </div>
          </div>
        </section>

        {/* ---- portfolio ---- */}
        <section id="portfolio" className="band">
          <div className="wrap"><Heading title="Portfolio">{phone ? 'Swipe through, or tap a photo to see it large.' : 'Rest on a photo to stop, or select it to see it large.'}</Heading></div>
          <AnimatedContent distance={60} duration={0.9}><PhotoSlider photos={PHOTOS} /></AnimatedContent>
        </section>

        {/* ---- client pages ---- */}
        <section id="clients" className="band border-t border-line">
          <div className="wrap"><Heading title="Client pages">Every client here has a page of their own. Open one to see all their photos.</Heading></div>
          <ClientPages />
        </section>

        <BeforeAfter edits={EDITS} />

        {/* ---- ceremony names, faster as you scroll faster (React Bits ScrollVelocity) ---- */}
        <div aria-hidden="true" className="film-roll h-[calc(clamp(84px,12vw,150px)+60px)] overflow-hidden">
          <Suspense fallback={null}>
            <ScrollVelocity texts={[MARQUEE.join('  ·  ') + '  ·  ']} velocity={45} numCopies={4} skewWithVelocity={5}
              className="font-heading text-[clamp(40px,6.5vw,84px)] leading-[clamp(84px,12vw,150px)] font-semibold text-ink" />
          </Suspense>
        </div>

        <Cinema film={FILMS[0]} phone={phone} paused={!!playing} onPlay={play} />

        {/* ---- films ---- */}
        <section id="films" className="band overflow-hidden">
          <div className="wrap">
            <Heading title="More films" />
            <AnimatedContent distance={60} duration={0.9}><Films onPlay={play} /></AnimatedContent>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className={solid} onClick={() => setPlaying({ title: 'Latest films', src: `${LATEST_FILMS}&autoplay=1`, link: 'https://youtube.com/@foxeyphotography' })}><PlayIcon className="size-4 fill-current" /> {t('Play our latest uploads')}</Button>
              <Button variant="outline" render={<a href="https://youtube.com/@foxeyphotography" target="_blank" rel="noopener" />} className={lineOnDark}>
                <SocialIcon kind="yt" className="size-5" /> {t('YouTube channel')}
              </Button>
            </div>
          </div>
        </section>

        {/* ---- plan your day: the moments to cover, and the best light ---- */}
        <section id="plan" className="band bg-ivory text-[#4a0f22]">
          <div className="wrap">
            <Heading title="Plan your day" light>Pick the wedding most like yours and we’ll suggest what to photograph.</Heading>
            <Suspense fallback={<div className="min-h-[280px]" />}><Planner /></Suspense>
            <div className="mt-12"><Suspense fallback={<div className="min-h-[300px]" />}><GoldenHour /></Suspense></div>
          </div>
        </section>

        {/* ---- services ---- */}
        <section id="services" className="wrap band border-t border-line">
          <Heading title="Every kind of shoot">One team for the moments that matter to families and the work that matters to businesses.</Heading>
          <AnimatedContent distance={60} duration={0.9} className="stack grid gap-px rounded-md bg-line sm:grid-cols-2 sm:overflow-hidden lg:grid-cols-3">
            {DIVISIONS.map(d => (
              <SpotlightCard key={d.name} spotlightColor="rgba(214,165,79,.16)" className="flex flex-col rounded-none! border-0! bg-panel! p-[clamp(22px,3vw,32px)]!">
                <h3 className="text-[28px] leading-[1.1] font-semibold text-balance">{t(d.name)}</h3>
                <p className="mt-2.5 text-base text-soft">{t(d.text)}</p>
                <a href="#contact" onClick={() => pickShoot(d.type)} aria-label={`${t('Ask for a quote')}: ${t(d.name)}`}
                  className="mt-auto inline-flex min-h-11 w-fit items-center pt-4 font-bold text-blush underline decoration-blush/40 underline-offset-4 hover:decoration-blush">{t('Ask for a quote')}</a>
                {d.page && <a href={d.page} aria-label={`${t('Learn more')}: ${t(d.name)}`} className="inline-flex min-h-11 w-fit items-center text-soft underline decoration-soft/40 underline-offset-4 hover:text-ink">{t('Learn more')}</a>}
              </SpotlightCard>
            ))}
          </AnimatedContent>
        </section>

        {/* ---- about ---- */}
        <section id="about" className="wrap band border-t border-line">
          <div className="grid gap-x-[clamp(32px,6vw,96px)] gap-y-10 md:grid-cols-2">
            <div>
              <Heading title="About Foxey" />
              <div className="grid max-w-[36em] gap-4 text-[17px] text-soft">
                <p>{t('Foxey Photography is a photo and film studio for weddings, family celebrations and brands. Every project is shot and edited in-house, so the look stays consistent from the camera to the final gallery.')}</p>
                <p>{t('We’re growing our team. Photographers, videographers and editors who’d like to work with us:')} <a href={WHATSAPP} target="_blank" rel="noopener" className="text-ink underline underline-offset-4">{t('message us on WhatsApp')}</a>.</p>
              </div>
            </div>
            <ol className="steps">
              {[
                ['Tell us about your day', 'Share the date, place and kind of shoot on WhatsApp or a call.'],
                ['Get your quote', 'We send a clear package with coverage, team size and deliverables.'],
                ['The shoot', 'Our team covers the event, staying unobtrusive and on time.'],
                ['Your photos and films', 'Edited photos, films and albums, delivered as agreed in your package.'],
              ].map(([b, s]) => (
                <li key={b}><h3 className="text-[26px] leading-tight font-semibold">{t(b)}</h3><p className="mt-1 text-base text-soft">{t(s)}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <InstaStrip />

        {/* ---- questions ---- */}
        <section id="questions" className="wrap band border-t border-line">
          <Heading title="Good to know" />
          <div className="faq max-w-[760px]">
            {FAQ.map(([q, answer]) => (
              <details key={q} name="faq">
                <summary>{t(q)}</summary>
                <p>{t(answer)}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ---- contact ---- */}
        <SaveTheDate />

        <section id="contact" className="band bg-ivory text-[#1a1314]">
          <div className="wrap grid gap-x-[clamp(32px,6vw,96px)] gap-y-8 md:grid-cols-[.85fr_1.15fr]">
            <div>
              <Heading title="Let’s plan your shoot" light>Answer a few questions and they open in WhatsApp as a message, ready to send. Or just call.</Heading>
              <a href={`tel:${PHONE}`} className="inline-flex min-h-12 items-center font-heading text-[clamp(32px,4vw,44px)] leading-none font-semibold whitespace-nowrap no-underline">{PHONE_PRETTY}</a>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button render={<a href={WHATSAPP_HELLO} target="_blank" rel="noopener" />} className={maroon}><SocialIcon kind="wa" className="size-5" /> {t('Chat on WhatsApp')}</Button>
              </div>
              <ul className="mt-6 hidden gap-1 md:grid">
                {SOCIAL.slice(2).map(s => (
                  <li key={s.href}>
                    <a href={s.href} target={s.kind === 'mail' ? undefined : '_blank'} rel="noopener" className="inline-flex min-h-11 items-center gap-3 font-bold no-underline underline-offset-4 hover:underline">
                      <SocialIcon kind={s.kind} /> {s.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Suspense fallback={<div className="min-h-[560px]" />}><Enquiry /></Suspense>
          </div>
        </section>
      </main>

      <footer className="pb-10 text-[15px] text-soft">
        <div className="closing">
          <div className="wrap"><FoxLogo className="mb-6 h-28 w-auto md:h-40" /></div>
          <p className="wrap text-lg">{t('Your story is next.')}</p>
          <a href="#contact" className="closing-name" aria-label="Get a quote from Foxey Photography">
            <span>Foxey</span> <span>Photography</span>
          </a>
          <div className="wrap flex flex-wrap gap-3">
            <Button render={<a href="#contact" />} className={solid}>{t('Get a quote')}</Button>
            <Button variant="outline" render={<a href={shareLink(`Have a look at Foxey Photography, for weddings, events and more: ${SITE}`)} target="_blank" rel="noopener" />} className={lineOnDark}>
              <SocialIcon kind="wa" className="size-5" /> {t('Share this site')}
            </Button>
          </div>
        </div>
        <div className="wrap grid gap-6 pt-10">
          <ul className="-ms-3 flex flex-wrap">
            {SOCIAL.map(s => (
              <li key={s.href}>
                <a href={s.href} target={s.kind === 'phone' || s.kind === 'mail' ? undefined : '_blank'} rel="noopener" aria-label={`${s.label}: ${s.text}`}
                  className="grid size-12 place-items-center rounded-full transition-colors hover:text-ink"><SocialIcon kind={s.kind} className="size-6" /></a>
              </li>
            ))}
          </ul>
          <nav aria-label={t('More pages')} className="flex flex-wrap gap-x-6">
            {MORE.map(([to, name]) => <a key={to} href={to} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">{t(name)}</a>)}
          </nav>
          <div className="flex flex-wrap justify-between gap-x-8 gap-y-2">
            <span>© 2026 Foxey Photography · Fairy Knots by Foxey · Visakhapatnam</span>
            <span className="flex flex-wrap items-center gap-x-6">
              <LangSelect />
              <a href="/blog/" className="inline-flex min-h-11 items-center underline underline-offset-4">{t('Wedding guides')}</a>
            </span>
          </div>
        </div>
      </footer>

      <ThumbBar />
      <Viewfinder />

      {/* film player (coss ui Dialog); YouTube loads only once someone presses play */}
      <Dialog open={!!playing} onOpenChange={o => !o && setPlaying(null)}>
        <DialogPopup className="max-w-[min(64rem,calc((100dvh-7rem)*16/9))]! overflow-hidden border-line! bg-black! text-white" bottomStickOnMobile={false}
          closeProps={{ className: 'absolute end-1.5 top-1.5', render: <Button variant="ghost" className="size-11! rounded-full p-0! text-white!" /> }}>
          <DialogTitle className="flex min-h-14 items-center py-2 ps-4 pe-14 font-heading text-xl leading-tight font-semibold text-white">{playing?.title}</DialogTitle>
          {playing && (
            <iframe src={`https://www.youtube-nocookie.com/embed/${playing.src}`} title={playing.title} referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen" className="aspect-video w-full border-0" />
          )}
          {playing && (
            <a href={shareLink(`${playing.title}, a film by Foxey Photography: ${playing.link}`)} target="_blank" rel="noopener"
              className="flex min-h-[52px] items-center justify-center gap-2 border-t border-white/15 text-[15px] font-bold text-white no-underline hover:bg-white/8">
              <SocialIcon kind="wa" className="size-5" /> {t('Send to family on WhatsApp')}
            </a>
          )}
        </DialogPopup>
      </Dialog>
    </div>
  )
}
