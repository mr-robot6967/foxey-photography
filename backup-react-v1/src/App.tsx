import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import SplitText from '@/components/SplitText'
import BlurText from '@/components/BlurText'
import ShinyText from '@/components/ShinyText'
import AnimatedContent from '@/components/AnimatedContent'
import SpotlightCard from '@/components/SpotlightCard'
import ScrollVelocity from '@/components/ScrollVelocity'
import Masonry from '@/components/Masonry'
import Magnet from '@/components/Magnet'
import ClickSpark from '@/components/ClickSpark'
import Enquiry, { pickShoot } from '@/components/Enquiry'
import { FoxLogo, SocialIcon } from '@/components/SocialIcon'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogPopup, DialogTitle } from '@/components/ui/dialog'
import { DIVISIONS, FILMS, MARQUEE, PHONE, PHONE_PRETTY, PHOTOS, SOCIAL, WHATSAPP, type Film } from '@/data'

const NAV = [
  ['#fairy-knots', 'Fairy Knots by Foxey'], ['#services', 'Services'], ['#portfolio', 'Portfolio'],
  ['#films', 'Films'], ['#about', 'About'], ['/blog/', 'Blog'], ['#contact', 'Contact'],
]

const pill = 'rounded-full px-5 h-12 sm:h-11 text-[15px] font-bold'

/* ---------- header ---------- */
function Header({ wed }: { wed: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 ${wed ? 'border-[#e6d3bf] bg-[#f6eee4]/95' : 'border-line bg-[#0f0c0d]/85'} ${scrolled ? (wed ? 'shadow-[0_8px_30px_-18px_rgba(74,15,34,.35)]' : 'shadow-[0_10px_40px_-20px_rgba(0,0,0,.6)]') : ''}`}
    >
      <div className="wrap flex min-h-16 items-center gap-5">
        <a href="#top" className="relative flex items-center gap-2.5 no-underline" aria-label={wed ? 'Fairy Knots by Foxey' : 'Foxey Photography home'}>
          <motion.span key={wed ? 'fk' : 'fx'} initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.4 }} className="flex items-center gap-2.5">
            {wed
              ? <span className="font-script text-[28px] leading-none text-[#7a1733]">Fairy Knots<small className="ms-1.5 font-heading text-base text-[#9b6b2f]">by Foxey</small></span>
              : <><FoxLogo className="size-7 sm:size-8" /><span className="font-heading text-xl font-semibold whitespace-nowrap sm:text-2xl">Foxey Photography</span></>}
          </motion.span>
        </a>
        <nav aria-label="Sections" className="ms-auto hidden gap-5 lg:flex">
          {NAV.map(([h, t]) => (
            <a key={h} href={h} className={`group relative py-2.5 text-[15px] no-underline transition-colors ${wed ? 'text-[#6a4048] hover:text-[#4a0f22]' : 'text-soft hover:text-ink'}`}>
              {t}
              <span className={`absolute inset-x-0 bottom-1.5 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${wed ? 'bg-[#7a1733]' : 'bg-red'}`} />
            </a>
          ))}
        </nav>
        <Magnet padding={40} magnetStrength={4} wrapperClassName="ms-auto lg:ms-0">
          <Button render={<a href="#contact" />} className={`${pill} h-10! text-white! ${wed ? 'border-[#7a1733]! bg-[#7a1733]!' : 'border-red! bg-red!'}`}>Book a shoot</Button>
        </Magnet>
      </div>
    </motion.header>
  )
}

/* ---------- hero ---------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2])
  return (
    <section className="wrap pt-5">
      <div ref={ref} className="relative grid min-h-[min(84vh,720px)] items-end overflow-hidden rounded-[28px]">
        <motion.img style={{ y }} src="/img/wedding-night-walk.jpg" alt="A bride and groom walk hand in hand under strings of lights on their wedding night"
          className="kenburns absolute inset-0 h-[118%] w-full object-cover object-[50%_45%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0708]/90 via-[#0a0708]/45 to-transparent sm:bg-[radial-gradient(120%_80%_at_10%_100%,rgba(10,7,8,.85),transparent_60%)] sm:from-transparent sm:via-transparent" />
        <motion.div style={{ opacity: fade }} className="relative max-w-[760px] p-[clamp(24px,5vw,64px)]">
          <ShinyText text="Photography · Films · Editing · Albums" color="#e3b3a7" shineColor="#fff7ea" speed={3} className="text-sm font-bold tracking-[.18em] uppercase" />
          <SplitText text="Foxey Photography" tag="h1" trigger="load" splitType="chars" delay={45} duration={1.1} effect="rise" textAlign="left"
            className="mt-3 font-heading text-[clamp(46px,8vw,92px)] leading-[1.02] font-semibold" />
          <BlurText text="Weddings, events, baby ceremonies, portraits and product shoots, photographed and edited with care, from the first look to the final album."
            trigger="load" delay={45} stepDuration={0.4} className="mt-4 max-w-[34em] text-[clamp(17px,2vw,20px)]" />
          <AnimatedContent trigger="mount" delay={1.1} distance={30} stagger={0.12} className="mt-7 flex flex-wrap gap-3">
            <Magnet padding={50} magnetStrength={3}>
              <Button render={<a href="#contact" />} className={`${pill} border-red! bg-red! text-white! shadow-[0_10px_30px_-10px_#e8553d]`}>Enquire on WhatsApp</Button>
            </Magnet>
            <Magnet padding={50} magnetStrength={3}>
              <Button variant="outline" render={<a href="#portfolio" />} className={`${pill} border-ink/70! bg-transparent! text-ink! hover:bg-white/10!`}>See the work</Button>
            </Magnet>
          </AnimatedContent>
        </motion.div>
        <motion.a href="#fairy-knots" aria-label="Scroll down" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
          className="absolute end-6 bottom-6 hidden h-14 w-9 justify-center rounded-full border border-white/40 pt-2.5 sm:flex">
          <span className="scrollcue block h-2.5 w-1 rounded-full bg-white" />
        </motion.a>
      </div>
    </section>
  )
}

/* ---------- films ---------- */
function FilmRow({ cat, onPlay, light }: { cat: string; onPlay: (f: Film) => void; light?: boolean }) {
  const list = FILMS.filter(f => f.c === cat)
  return (
    <AnimatedContent distance={40} stagger={0.07} direction="horizontal" className="films flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3">
      {list.map(f => (
        <button key={f.id} type="button" onClick={() => onPlay(f)} aria-label={`Play ${f.t}, ${f.d}`}
          className={`group relative aspect-video w-[min(78vw,300px)] flex-none snap-start overflow-hidden rounded-2xl text-start text-white outline-offset-2 ${light ? 'ring-1 ring-[#e6d3bf]' : ''}`}>
          <img src={`https://i.ytimg.com/vi/${f.id}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity group-hover:opacity-80" />
          <span className="absolute start-1/2 top-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-black/50 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-red">
            <span className="ms-1 border-y-[10px] border-s-[16px] border-y-transparent border-s-white" />
          </span>
          <span className="absolute inset-x-3 bottom-2.5 text-sm font-semibold">{f.t}<small className="block font-normal opacity-85">{f.d}</small></span>
        </button>
      ))}
    </AnimatedContent>
  )
}

function SectionHead({ title, text, light }: { title: string; text?: ReactNode; light?: boolean }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <SplitText text={title} tag="h2" splitType="words, chars" delay={28} duration={0.9} effect="blur" textAlign="left"
        className={`font-heading text-[clamp(34px,4.8vw,56px)] leading-none font-semibold ${light ? 'text-[#4a0f22]' : ''}`} />
      {text && <AnimatedContent distance={20} blur={6} className={`max-w-[36em] ${light ? 'text-[#6a4048]' : 'text-soft'}`}>{text}</AnimatedContent>}
    </div>
  )
}

/* ---------- page ---------- */
export default function App() {
  const [wed, setWed] = useState(false)
  const [film, setFilm] = useState<Film | null>(null)
  const fkRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = fkRef.current; if (!el) return
    const io = new IntersectionObserver(([e]) => setWed(e.isIntersecting), { rootMargin: '-64px 0px -60% 0px' })
    io.observe(el); return () => io.disconnect()
  }, [])

  return (
    <ClickSpark sparkColor={['#e8553d', '#e9b44c', '#f5efe6']} sparkCount={10} sparkRadius={22} sparkSize={9} duration={500}>
      <div className="isolate relative">
        <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
        <Header wed={wed} />

        <main id="top">
          <Hero />

          {/* ---- Fairy Knots ---- */}
          <section id="fairy-knots" ref={fkRef} className="my-[clamp(24px,4vw,48px)] overflow-hidden bg-[#f6eee4] py-[clamp(48px,7vw,104px)] text-[#4a0f22]">
            <div className="wrap">
              <div className="mb-[clamp(28px,4vw,48px)] grid justify-items-center text-center">
                <BlurText text="Fairy Knots" animateBy="letters" delay={70} stepDuration={0.45} effect="focus"
                  className="justify-center font-script text-[clamp(64px,10vw,120px)] leading-[1.1] text-[#7a1733]" />
                <AnimatedContent distance={16} delay={0.5} blur={6}>
                  <span className="block font-heading text-[clamp(20px,2.4vw,28px)] text-[#9b6b2f]">by Foxey</span>
                  <p className="mx-auto mt-3.5 max-w-[34em] text-[17px] text-[#6a4048]">The wedding studio of Foxey Photography, for couples and families who want every ritual remembered.</p>
                </AnimatedContent>
              </div>

              <div className="grid items-stretch gap-[clamp(20px,3vw,40px)] md:grid-cols-[1.15fr_1fr]">
                <AnimatedContent wipe="up" duration={1.4} distance={0} scale={1.06} className="relative min-h-[420px] overflow-hidden rounded-[28px]">
                  <img src="/img/prewedding-temple.jpg" alt="A couple in traditional clothes smile at each other in front of a white temple" className="absolute inset-0 h-full w-full object-cover object-[40%_50%] transition-transform duration-[1.6s] hover:scale-105" />
                </AnimatedContent>
                <SpotlightCard theme="light" spotlightColor="rgba(122,23,51,.18)" className="grid content-start gap-4 border border-[#e6d3bf] bg-[#fffaf3]! p-[clamp(24px,4vw,44px)]!">
                  <span className="text-[15px] font-bold text-[#9b6b2f]">Weddings by Fairy Knots</span>
                  <h2 className="font-heading text-[clamp(32px,4vw,48px)] leading-none font-semibold">Fairy Knots by Foxey</h2>
                  <p className="text-[#6a4048]">Every ritual, every glance, every family moment of your wedding, told as one story in photos and film.</p>
                  <AnimatedContent distance={24} stagger={0.1} className="grid">
                    {[
                      ['Wedding day', 'Muhurtham, rituals, portraits and the reception, covered start to finish.'],
                      ['Pre-wedding shoots', 'An outdoor or themed shoot before the big day, at a place that means something to you.'],
                      ['Engagement and haldi', 'Ring ceremonies, haldi, mehendi and sangeet, with candid and family coverage.'],
                      ['Wedding films and albums', 'Cinematic highlight films, full-length films and designed albums.'],
                    ].map(([b, s]) => (
                      <div key={b} className="border-t border-[#eadbc9] py-3.5"><b className="block text-[17px]">{b}</b><span className="text-[15px] text-[#6a4048]">{s}</span></div>
                    ))}
                  </AnimatedContent>
                  <div className="flex flex-wrap gap-3">
                    <Magnet padding={40} magnetStrength={4}>
                      <Button render={<a href="#contact" onClick={() => pickShoot('Wedding (Fairy Knots by Foxey)')} />} className={`${pill} border-[#7a1733]! bg-[#7a1733]! text-white!`}>Ask for a wedding quote</Button>
                    </Magnet>
                    <Button variant="outline" render={<a href="https://instagram.com/fairyknotsbyfoxey" target="_blank" rel="noopener" />} className={`${pill} border-[#4a0f22]! bg-transparent! text-[#4a0f22]! hover:bg-[#7a1733]/8!`}>
                      <SocialIcon kind="ig" className="size-4.5" /> @fairyknotsbyfoxey
                    </Button>
                  </div>
                </SpotlightCard>
              </div>

              <div className="mt-[clamp(28px,3vw,40px)]">
                <h3 className="mb-3.5 font-heading text-[clamp(24px,2.6vw,30px)] font-semibold">Fairy Knots wedding films</h3>
                <FilmRow cat="wedding" onPlay={setFilm} light />
              </div>
            </div>
          </section>

          {/* ---- services ---- */}
          <section id="services" className="wrap band">
            <SectionHead title="Every kind of shoot" text="One team for the moments that matter to families and the work that matters to businesses." />
            <AnimatedContent distance={50} stagger={0.08} blur={8} className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-[18px]">
              {DIVISIONS.map(d => (
                <SpotlightCard key={d.name} spotlightColor="rgba(232,85,61,.22)" className="grid content-start gap-3 bg-panel! p-6!">
                  <h3 className="font-heading text-[clamp(24px,2.6vw,30px)] leading-tight font-semibold">{d.name}</h3>
                  <p className="text-[15px] text-soft">{d.text}</p>
                  <ul className="flex flex-wrap gap-1.5">{d.items.map(i => <li key={i}><Badge variant="secondary" className="rounded-full bg-[#2a2223] px-2.5 text-[13px] text-ink">{i}</Badge></li>)}</ul>
                  <a href="#contact" onClick={() => pickShoot(d.type)} className="group mt-2 inline-flex w-fit items-center gap-1.5 font-bold text-blush no-underline">
                    Ask for a quote <span className="transition-transform group-hover:translate-x-1.5">→</span>
                  </a>
                </SpotlightCard>
              ))}
            </AnimatedContent>
          </section>

          {/* ---- moving words ---- */}
          <div aria-hidden="true" className="border-y border-line py-6 text-ink/90">
            <ScrollVelocity texts={[MARQUEE.join('  ·  ') + '  ·  ']} velocity={40} numCopies={4} fadeEdges skewWithVelocity={6}
              className="font-heading text-[clamp(34px,6vw,72px)] font-semibold italic" />
          </div>

          {/* ---- portfolio ---- */}
          <section id="portfolio" className="wrap band">
            <SectionHead title="Portfolio" text="Recent weddings by Fairy Knots by Foxey. Click any photo to see it large." />
            <Masonry
              items={PHOTOS.map(p => ({ id: p.img, img: `/img/${p.img}.jpg`, width: p.w, height: p.h, title: p.title, alt: p.title }))}
              columnWidth={300} gap={12} radius={18} animateFrom="bottom" stagger={0.06} blurToFocus revealOnScroll
              hoverEffect="zoom" focusOnHover captions="hover" lightbox draggable={false}
            />
          </section>

          {/* ---- films ---- */}
          <section id="films" className="wrap band pt-0">
            <SectionHead title="Films" text="The newest films from our YouTube channel play here. Every new upload shows up on its own." />
            <AnimatedContent scale={0.94} distance={30} duration={1} className="relative aspect-video max-h-[620px] w-full overflow-hidden rounded-3xl bg-panel">
              <iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=UUWv8Oi5M1gdjYdgEHofPzpw" title="Latest films from Foxey Photography on YouTube" loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
            </AnimatedContent>
            {[['baby', 'Seemantham and baby shower'], ['event', 'Family functions and events'], ['commercial', 'Commercial']].map(([c, t]) => (
              <div key={c} className="mt-[clamp(24px,3vw,36px)]">
                <h3 className="mb-3.5 font-heading text-[clamp(24px,2.6vw,30px)] font-semibold">{t}</h3>
                <FilmRow cat={c} onPlay={setFilm} />
              </div>
            ))}
            <Button variant="outline" render={<a href="https://youtube.com/@foxeyphotography" target="_blank" rel="noopener" />} className={`${pill} mt-6 border-ink/70! bg-transparent! text-ink! hover:bg-white/10!`}>
              <SocialIcon kind="yt" className="size-5" /> See all our films on YouTube
            </Button>
          </section>

          {/* ---- about ---- */}
          <section id="about" className="wrap band pt-0">
            <div className="grid gap-[clamp(20px,4vw,56px)] md:grid-cols-2">
              <div>
                <SplitText text="About Foxey" tag="h2" splitType="chars" delay={35} effect="blur" textAlign="left" className="font-heading text-[clamp(34px,4.8vw,56px)] font-semibold" />
                <AnimatedContent distance={24} stagger={0.12} className="text-[17px] text-soft">
                  <p className="mt-3.5">Foxey Photography is a photo and film studio for weddings, family celebrations and brands. Every project is shot and edited in-house, so the look stays consistent from the camera to the final gallery.</p>
                  <p className="mt-3.5">We’re growing our team. Photographers, videographers and editors who’d like to work with us can get in touch through the same number below.</p>
                </AnimatedContent>
              </div>
              <AnimatedContent distance={40} stagger={0.12} direction="horizontal" className="grid gap-3">
                {[
                  ['Tell us about your day', 'Share the date, place and kind of shoot on WhatsApp or a call.'],
                  ['Get your quote', 'We send a clear package with coverage, team size and deliverables.'],
                  ['The shoot', 'Our team covers the event, staying unobtrusive and on time.'],
                  ['Your photos and films', 'Edited photos, films and albums, delivered as agreed in your package.'],
                ].map(([b, s], i) => (
                  <div key={b} className="group grid grid-cols-[44px_1fr] items-start gap-3.5 rounded-[18px] bg-panel px-5 py-[18px] transition-colors hover:bg-[#241d1e]">
                    <i className="grid size-11 place-items-center rounded-full bg-red font-bold text-white not-italic transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-8deg]">{i + 1}</i>
                    <div><b className="block text-[17px]">{b}</b><span className="text-[15px] text-soft">{s}</span></div>
                  </div>
                ))}
              </AnimatedContent>
            </div>
          </section>

          {/* ---- contact ---- */}
          <section id="contact" className="wrap band pt-0">
            <AnimatedContent distance={60} scale={0.97} duration={1} className="grid gap-[clamp(24px,4vw,56px)] rounded-[28px] bg-ink p-[clamp(24px,5vw,56px)] text-[#1a1314] md:grid-cols-[.9fr_1.1fr]">
              <div>
                <SplitText text="Let’s plan your shoot" tag="h2" splitType="words" delay={80} effect="rise" textAlign="left" className="font-heading text-[clamp(34px,4.8vw,56px)] leading-none font-semibold" />
                <p className="mt-3.5 text-[17px] text-[#4a3d3b]">Call or WhatsApp us for dates and quotations. Or answer a few questions, one step at a time, and your answers open in WhatsApp, ready to send.</p>
                <a href={`tel:${PHONE}`} className="mt-5 inline-block font-heading text-[clamp(30px,4vw,44px)] font-semibold no-underline">{PHONE_PRETTY}</a>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Magnet padding={40} magnetStrength={4}>
                    <Button render={<a href={WHATSAPP} target="_blank" rel="noopener" />} className={`${pill} border-red! bg-red! text-white!`}><SocialIcon kind="wa" className="size-5" /> Chat on WhatsApp</Button>
                  </Magnet>
                  <Button variant="outline" render={<a href={`tel:${PHONE}`} />} className={`${pill} border-[#1a1314]! bg-transparent! text-[#1a1314]! hover:bg-black/5!`}>Call now</Button>
                </div>
                <AnimatedContent distance={20} stagger={0.06} delay={0.2} className="mt-7 grid gap-1">
                  {SOCIAL.slice(2).map(s => (
                    <a key={s.href} href={s.href} target={s.kind === 'mail' ? undefined : '_blank'} rel="noopener" className="group flex items-center gap-3.5 py-2 text-[#1a1314] no-underline">
                      <span className="grid size-10 flex-none place-items-center rounded-full bg-[#1a1314] text-ink transition-all duration-300 group-hover:scale-110 group-hover:bg-red">
                        <SocialIcon kind={s.kind} />
                      </span>
                      <span className="font-bold break-all group-hover:underline"><small className="block font-normal text-[13px] text-[#5d4f4c]">{s.label}</small>{s.text}</span>
                    </a>
                  ))}
                </AnimatedContent>
              </div>
              <Enquiry />
            </AnimatedContent>
          </section>
        </main>

        <footer className="border-t border-line py-10 text-sm text-soft">
          <div className="wrap flex flex-wrap items-center justify-between gap-4">
            <span>© 2026 Foxey Photography · Fairy Knots by Foxey</span>
            <span>Weddings · Events · Baby · Portraits · Product · Automotive · <a href="/blog/">Blog</a></span>
            <div className="flex w-full flex-wrap gap-2">
              {SOCIAL.map(s => (
                <a key={s.href} href={s.href} target={s.kind === 'phone' || s.kind === 'mail' ? undefined : '_blank'} rel="noopener" aria-label={`${s.label}: ${s.text}`}
                  className="grid size-11 place-items-center rounded-full border border-line text-soft transition-all duration-300 hover:-translate-y-1 hover:border-red hover:bg-red hover:text-white">
                  <SocialIcon kind={s.kind} />
                </a>
              ))}
            </div>
          </div>
        </footer>

        {/* film player popup (coss ui Dialog) */}
        <Dialog open={!!film} onOpenChange={o => !o && setFilm(null)}>
          <DialogPopup className="max-w-4xl! overflow-hidden bg-black! p-0 text-white" bottomStickOnMobile={false}>
            <DialogTitle className="px-5 pt-4 pb-3 pe-14 font-heading text-2xl text-white">{film ? `${film.t} · ${film.d}` : ''}</DialogTitle>
            {film && (
              <div className="relative aspect-video w-full">
                <iframe src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0`} title={`${film.t}, ${film.d}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
              </div>
            )}
          </DialogPopup>
        </Dialog>
      </div>
    </ClickSpark>
  )
}
