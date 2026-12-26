/** What a save-the-date card may contain. Shared by the page and the Worker, so both agree. */
const NAME = /^[\p{L}\p{M}][\p{L}\p{M}\u200c\u200d .'’-]*$/u
const tidy = (v: unknown) => (typeof v === 'string' ? v.normalize('NFC').trim().replace(/ +/g, ' ') : '')

/** A name, or '' if it isn't one. Digits, links and "x.com" are refused. */
export const cleanName = (v: unknown) => { const s = tidy(v); return s.length <= 24 && NAME.test(s) && !/\.\S/.test(s) ? s : '' }

/** A city: '' when left empty, null when it can't be used. */
export const cleanPlace = (v: unknown) => { const s = tidy(v); return !s ? '' : s.length <= 30 && NAME.test(s.replace(/,/g, '')) && !/\.\S/.test(s) ? s : null }

/** A real day from yesterday (time zones) up to ten years ahead, or ''. */
export const goodDate = (v: unknown) => {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return ''
  const t = Date.parse(`${v}T00:00:00Z`)
  if (Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== v) return ''
  return t > Date.now() - 2 * 864e5 && t < Date.now() + 3660 * 864e5 ? v : ''
}

export const goodEmail = (v: unknown) => {
  const s = typeof v === 'string' ? v.trim() : ''
  return s.length <= 254 && /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(s) ? s : ''
}

/** Digits for a wa.me link. A plain 10-digit number is Indian; others need their country code. */
export const whatsappNumber = (v: string) => {
  const n = v.replace(/\D/g, '').replace(/^00/, '')
  if (/^\s*(\+|00)/.test(v)) return n.length >= 8 && n.length <= 15 ? n : ''
  if (/^0?[6-9]\d{9}$/.test(n)) return `91${n.slice(-10)}`
  return /^91[6-9]\d{9}$/.test(n) ? n : ''
}

export const cardDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
