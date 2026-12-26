/**
 * Sun position and times for any place and day, worked out on the page (NOAA's solar equations).
 * Nothing is looked up online, so a couple's date and city never leave their phone.
 */
const rad = Math.PI / 180

function solar(jd: number) {
  const T = (jd - 2451545) / 36525
  const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T)
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T)
  const C = Math.sin(M * rad) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * rad) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * rad) * 0.000289
  const omega = 125.04 - 1934.136 * T
  const lambda = L0 + C - 0.00569 - 0.00478 * Math.sin(omega * rad)
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60
  const eps = eps0 + 0.00256 * Math.cos(omega * rad)
  const decl = Math.asin(Math.sin(eps * rad) * Math.sin(lambda * rad))
  const y = Math.tan((eps / 2) * rad) ** 2
  const eqTime = 4 / rad * (y * Math.sin(2 * L0 * rad) - 2 * e * Math.sin(M * rad) + 4 * e * y * Math.sin(M * rad) * Math.cos(2 * L0 * rad)
    - 0.5 * y * y * Math.sin(4 * L0 * rad) - 1.25 * e * e * Math.sin(2 * M * rad))
  return { decl, eqTime } // declination in radians, equation of time in minutes
}

const dayStart = (date: string) => Date.parse(`${date}T00:00:00Z`)
const julian = (ms: number) => ms / 86400000 + 2440587.5

/** The moment (as a Date) the sun crosses `elev` degrees, rising or setting, on that UTC day. Null if it never does. */
function cross(date: string, lat: number, lon: number, elev: number, rising: boolean) {
  const base = dayStart(date)
  let t = 720 - 4 * lon // minutes after UTC midnight, refined below
  for (let i = 0; i < 3; i++) {
    const { decl, eqTime } = solar(julian(base + t * 60000))
    const cosH = (Math.sin(elev * rad) - Math.sin(lat * rad) * Math.sin(decl)) / (Math.cos(lat * rad) * Math.cos(decl))
    if (cosH < -1 || cosH > 1) return null
    const H = Math.acos(cosH) / rad
    t = 720 - 4 * lon - eqTime + (rising ? -4 * H : 4 * H)
  }
  return new Date(base + t * 60000)
}

/** Height of the sun above the horizon, in degrees, at a moment. */
export function elevation(ms: number, lat: number, lon: number) {
  const { decl, eqTime } = solar(julian(ms))
  const d = new Date(ms)
  const minutes = d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60
  const H = ((minutes + eqTime + 4 * lon) / 4 - 180) * rad
  const s = Math.sin(lat * rad) * Math.sin(decl) + Math.cos(lat * rad) * Math.cos(decl) * Math.cos(H)
  return Math.asin(Math.max(-1, Math.min(1, s))) / rad
}

/**
 * The light of a day: blue hour (sun 4° below to the horizon), sunrise and sunset,
 * and golden hour (horizon up to 6° high), morning and evening.
 * `date` is the local calendar day; the UTC day is shifted by the place's offset so evening times land on the right day.
 */
export function lightOfDay(date: string, lat: number, lon: number, offsetMinutes: number) {
  // work on the UTC day that contains local noon
  const noonUtc = new Date(dayStart(date) + (12 * 60 - offsetMinutes) * 60000).toISOString().slice(0, 10)
  const at = (elev: number, rising: boolean) => cross(noonUtc, lat, lon, elev, rising)
  return {
    blueStart: at(-4, true), sunrise: at(-0.833, true), goldenMorningEnd: at(6, true),
    goldenEveningStart: at(6, false), sunset: at(-0.833, false), blueEnd: at(-4, false),
  }
}

/** Minutes the place is ahead of UTC on that day, from its time zone name (handles summer time). */
export function zoneOffset(date: string, timeZone: string) {
  const probe = new Date(`${date}T12:00:00Z`)
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(probe)
  const get = (t: string) => Number(parts.find(p => p.type === t)?.value)
  const local = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'))
  return Math.round((local - probe.getTime()) / 60000)
}
