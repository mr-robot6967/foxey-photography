import { ArrowUpRightIcon } from 'lucide-react'
import { CLIENTS } from '@/data'
import { photo } from '@/lib/photo'

/** A card for every client page on this site. */
export default function ClientPages() {
  return (
    <ul className="clients wrap" tabIndex={0} aria-label="Client pages">
      {CLIENTS.map(c => (
        <li key={c.href}>
          <a href={c.href} className="client" data-cursor="Open">
            <span className="client-photo">
              {c.img
                ? <img {...photo(c.img)} sizes="(min-width: 1024px) 20vw, 66vw" alt="" loading="lazy" decoding="async" style={{ objectPosition: c.at }} className="develop" />
                : <span className="client-names" aria-hidden="true">{c.name}</span>}
            </span>
            <span className="client-title">{c.name} <ArrowUpRightIcon className="size-5 flex-none" aria-hidden="true" /></span>
            <span className="text-base text-soft">{c.kind}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
