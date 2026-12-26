import { cardDate } from '../src/lib/card-rules'

const SITE = 'https://foxeyphotography.com'
const html = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const base64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)))

/** An all-day calendar entry, so the date lands in their phone. */
function calendar(title: string, date: string, place: string) {
  const next = new Date(Date.parse(`${date}T00:00:00Z`) + 864e5).toISOString().slice(0, 10)
  const esc = (s: string) => s.replace(/([\\;,])/g, '\\$1')
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Foxey Photography//Save the date//EN', 'BEGIN:VEVENT',
    `UID:${crypto.randomUUID()}@foxeyphotography.com`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;VALUE=DATE:${date.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${next.replace(/-/g, '')}`,
    `SUMMARY:${esc(title)}`, ...(place ? [`LOCATION:${esc(place)}`] : []), 'TRANSP:TRANSPARENT', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n')
}

export function cardEmail({ a, b, date, place, email }: { a: string; b: string; date: string; place: string; email: string }) {
  const [A, B, P, day] = [html(a), html(b), html(place), cardDate(date)]
  const serif = "'Bodoni Moda',Didot,'Bodoni MT',Georgia,serif", sans = "Jost,'Century Gothic',Avenir,Arial,sans-serif"
  return {
    to: email,
    from: { email: 'gift@foxeyphotography.com', name: 'Foxey Photography' },
    replyTo: 'foxeyphotography@gmail.com',
    subject: `${a} & ${b}, your save-the-date is here`,
    text: `A small gift for you\n\nSAVE THE DATE\n${a} & ${b}\n${day}${place ? `\n${place}` : ''}\n\nCongratulations! Your date is attached, so you can add it to your calendar in one tap.\nTo save the picture for WhatsApp or Instagram, make your card again at ${SITE}/#save-the-date\n\nStill looking for a photographer? Just reply to this email.\n\nFoxey Photography, Visakhapatnam\n${SITE}\n\nYou got this one email because someone typed this address on our website. We don't keep it or add it to any list. If it wasn't you, please ignore it.`,
    html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light only"><title>Save the date</title></head>
<body style="margin:0;padding:0;background:#f6eee4">
<div style="display:none;max-height:0;overflow:hidden">${day}. A small gift from Foxey Photography.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f6eee4"><tr><td align="center" style="padding:32px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px">
<tr><td align="center" style="font:600 17px/1.5 ${sans};color:#4a0f22;padding-bottom:22px">A small gift for you</td></tr>
<tr><td bgcolor="#4f0f24" style="background:#4f0f24;padding:14px;border-radius:6px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2b25a"><tr><td align="center" style="padding:52px 18px 46px">
<p style="margin:0 0 34px;font:italic 400 34px/1.2 'Pinyon Script','Snell Roundhand',${serif};color:#e2b25a">Save the date</p>
<p style="margin:0;font:500 44px/1.15 ${serif};color:#f6eee4">${A}</p>
<p style="margin:8px 0;font:italic 400 30px/1.2 ${serif};color:#e2b25a">&amp;</p>
<p style="margin:0;font:500 44px/1.15 ${serif};color:#f6eee4">${B}</p>
<p style="margin:36px 0 0;font:600 17px/1.5 ${sans};color:#e2b25a">${day}</p>
${P ? `<p style="margin:4px 0 0;font:500 16px/1.5 ${sans};color:#f6eee4">${P}</p>` : ''}
</td></tr></table></td></tr>
<tr><td style="padding:30px 6px 0;font:400 17px/1.65 ${sans};color:#3a2f2e">
<p style="margin:0 0 16px">Congratulations, ${A} and ${B}!</p>
<p style="margin:0 0 16px">Your date is attached to this email. Open it to add the day to your calendar.</p>
<p style="margin:0 0 26px">Want the picture for the family WhatsApp group or Instagram? You can download it from our website, free.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#7a1733" style="border-radius:999px"><a href="${SITE}/#save-the-date" style="display:inline-block;padding:14px 28px;font:700 16px/1.2 ${sans};color:#ffffff;text-decoration:none">Get the picture card</a></td></tr></table>
<p style="margin:28px 0 0">Still looking for a photographer? Just reply to this email and tell us about your day.</p>
<p style="margin:20px 0 0;font-weight:600;color:#4a0f22">Foxey Photography, Visakhapatnam</p>
</td></tr>
<tr><td style="padding:28px 6px 0;font:400 13px/1.6 ${sans};color:#6b5a56">You got this one email because someone typed this address on <a href="${SITE}" style="color:#6b5a56">foxeyphotography.com</a>. We don’t keep it or add it to any list. If it wasn’t you, please ignore it.</td></tr>
</table></td></tr></table></body></html>`,
    attachments: [{ content: base64(calendar(`${a} & ${b}: wedding`, date, place)), filename: 'save-the-date.ics', type: 'text/calendar', disposition: 'attachment' }],
  }
}
