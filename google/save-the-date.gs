/**
 * Sends the website's save-the-date emails from this Gmail account (free, up to 100 people a day).
 * Lives at script.google.com inside foxeyphotography@gmail.com. Set-up steps: HOSTING-GUIDE.md.
 * It can only send mail; it cannot read the inbox. It answers only to the website, which knows the key.
 */

/** Run this once by hand. It asks for permission, makes the key and shows it in the log. */
function setup() {
  const store = PropertiesService.getScriptProperties()
  if (!store.getProperty('KEY')) store.setProperty('KEY', Utilities.getUuid() + Utilities.getUuid())
  console.log('Emails left today: ' + MailApp.getRemainingDailyQuota())
  console.log('GMAIL_KEY (keep it private): ' + store.getProperty('KEY'))
}

function doPost(e) {
  const say = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)
  try {
    const key = PropertiesService.getScriptProperties().getProperty('KEY')
    const m = JSON.parse(e.postData.contents)
    if (!key || m.key !== key) return say({ error: 'key' })
    if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+$/.test(m.to)) return say({ error: 'to' }) // one address only

    // the same address gets at most 2 cards in 6 hours
    const cache = CacheService.getScriptCache()
    const seen = 'to:' + Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, m.to.toLowerCase()))
    const sent = Number(cache.get(seen) || 0)
    if (sent >= 2) return say({ error: 'slow' })
    if (MailApp.getRemainingDailyQuota() < 1) return say({ error: 'quota' })

    MailApp.sendEmail({
      to: m.to, name: 'Foxey Photography', subject: m.subject, body: m.text, htmlBody: m.html,
      attachments: [Utilities.newBlob(m.calendar, 'text/calendar', 'save-the-date.ics')],
    })
    cache.put(seen, String(sent + 1), 21600)
    return say({ ok: true })
  } catch (err) {
    console.error(err)
    return say({ error: 'send' })
  }
}
