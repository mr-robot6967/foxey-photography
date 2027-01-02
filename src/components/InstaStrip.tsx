import { useEffect, useRef, useState } from 'react'
import { ArrowUpRightIcon } from 'lucide-react'
import { PHOTOS } from '@/data'
import { shuffle } from '@/lib/shuffle'
import { photo } from '@/lib/photo'
import { SocialIcon } from '@/components/SocialIcon'
import { useT } from '@/lib/i18n'

// what shows first; after that six random portfolio photos take their place
const FIRST = ['pink-saree-hills', 'engagement-flowers', 'sunburst-couple', 'library-window', 'hot-air-balloon', 'srishti-shore']
  .map(img => PHOTOS.find(p => p.img === img)!)
const ACCOUNTS = [['foxey_photography', 'Foxey Photography'], ['fairyknotsbyfoxey', 'Fairy Knots by Foxey']] as const

/**
 * A mosaic of photos that leads to Instagram (a swipeable strip on phones). The photos are the site's own,
 * added by hand, so no Instagram script loads and nobody is tracked.
 */
export default function InstaStrip() {
  const t = useT()
  const [shots, setShots] = useState(FIRST)
  const box = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const el = box.current
    if (!el) return
    // new photos whenever the section is out of sight, so nothing jumps while someone is looking
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && !el.contains(document.activeElement)) setShots(shuffle(PHOTOS).slice(0, 6)) })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section aria-labelledby="ig-title" className="band border-t border-line">
      <div className="wrap mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Instagram</p>
          <h2 id="ig-title" className="mt-2 text-[clamp(38px,5.4vw,64px)] leading-[1.02] font-semibold">{t('Follow along')}</h2>
          <p className="mt-2 max-w-[34em] text-[17px] text-soft">{t('New weddings, reels and behind-the-scenes, every week on Instagram.')}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {ACCOUNTS.map(([handle, name]) => (
            <a key={handle} href={`https://instagram.com/${handle}`} target="_blank" rel="noopener" aria-label={`${name} on Instagram`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[15px] font-bold text-ink no-underline transition-colors hover:border-ink/60">
              <SocialIcon kind="ig" className="size-5" /> @{handle}
            </a>
          ))}
        </div>
      </div>
      <ul ref={box} className="insta wrap" tabIndex={0} aria-label={t('Follow along')}>
        {shots.map(({ img, alt }, i) => (
          <li key={img} className={i === 0 ? 'insta-big' : undefined}>
            <a href="https://instagram.com/foxey_photography" target="_blank" rel="noopener" aria-label={`${alt}. See more on Instagram`} className="insta-tile" data-cursor="Follow">
              <img {...photo(img)} sizes={i === 0 ? '(min-width: 1024px) 60vw, 64vw' : '(min-width: 1024px) 30vw, 64vw'} alt="" loading="lazy" decoding="async" className="develop" />
              <span className="insta-icon" aria-hidden="true"><SocialIcon kind="ig" className="size-7" /></span>
            </a>
          </li>
        ))}
        <li>
          <a href="https://instagram.com/fairyknotsbyfoxey" target="_blank" rel="noopener" className="insta-follow">
            <SocialIcon kind="ig" className="size-8" />
            <span className="font-heading text-[clamp(22px,2vw,28px)] leading-tight font-semibold">{t('See every wedding')}</span>
            <span className="inline-flex items-center gap-1 text-[14px] font-bold">@fairyknotsbyfoxey <ArrowUpRightIcon className="size-4" /></span>
          </a>
        </li>
      </ul>
    </section>
  )
}
