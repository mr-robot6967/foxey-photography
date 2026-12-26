import { cleanName, cleanPlace, goodDate, goodEmail } from '../src/lib/card-rules'
import { cardEmail } from './email'

/**
 * Only /api/* reaches this Worker; every page is served straight from the built files.
 * POST /api/save-the-date emails a couple their own card. It is off until TURNSTILE_SECRET is set.
 * Nothing typed here is stored. The words of the email are fixed, so it can't be used to send anything else.
 */
interface Env {
  ASSETS: { fetch(r: Request): Promise<Response> }
  EMAIL: { send(m: object): Promise<{ messageId: string }> }
  PER_VISITOR: { limit(o: { key: string }): Promise<{ success: boolean }> }
  PER_ADDRESS: { limit(o: { key: string }): Promise<{ success: boolean }> }
  TURNSTILE_SECRET?: string
}
const say = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } })

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url)
    if (url.pathname !== '/api/save-the-date') return env.ASSETS.fetch(req)
    if (!env.TURNSTILE_SECRET) return say(503, 'off')
    if (req.method !== 'POST') return say(405, 'method')
    if (req.headers.get('Origin') !== url.origin || !req.headers.get('Content-Type')?.startsWith('application/json')) return say(403, 'origin')

    const raw = await req.text()
    if (raw.length > 6000) return say(413, 'size')
    let d: Record<string, unknown>
    try { d = JSON.parse(raw) } catch { return say(400, 'details') }
    if (!d || typeof d !== 'object') return say(400, 'details')
    const a = cleanName(d.a), b = cleanName(d.b), place = cleanPlace(d.place), date = goodDate(d.date), email = goodEmail(d.email)
    if (!a || !b || place === null || !date || !email || typeof d.token !== 'string') return say(400, 'details')

    const ip = req.headers.get('CF-Connecting-IP') ?? ''
    if (!(await env.PER_VISITOR.limit({ key: ip })).success) return say(429, 'slow')
    const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: d.token, remoteip: ip }),
    }).then(r => r.json() as Promise<{ success: boolean }>).catch(() => ({ success: false }))
    if (!check.success) return say(403, 'check')
    if (!(await env.PER_ADDRESS.limit({ key: email.toLowerCase() })).success) return say(429, 'slow')

    try {
      await env.EMAIL.send(cardEmail({ a, b, date, place, email }))
      return say(200)
    } catch (e) {
      console.error('save-the-date email failed', (e as { code?: string }).code ?? 'unknown') // never the address
      return say(502, 'send')
    }
  },
}
