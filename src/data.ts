// All the site's content in one place. Edit text, photos and links here.

export const PHONE = '+918142720212'
export const PHONE_PRETTY = '+91 81427 20212'
export const WHATSAPP = 'https://wa.me/918142720212'
/** Opens WhatsApp with a first line already written, so it is easy to say hello. */
export const WHATSAPP_HELLO = `${WHATSAPP}?text=${encodeURIComponent('Hi Foxey Photography! I found your website and would like to ask about a shoot. Date and place: ')}`
export const EMAIL = 'foxeyphotography@gmail.com'

/** Save-the-date emails: turn on once the Gmail script is set up (HOSTING-GUIDE.md). */
export const EMAIL_CARDS: boolean = false
/** Cloudflare Turnstile, the "are you human" check. This key is public; its secret lives only in Cloudflare. */
export const TURNSTILE_KEY = '0x4AAAAAAHCUNFJQ3iMDewEw'

export const SOCIAL = [
  { kind: 'phone', href: `tel:${PHONE}`, label: 'Call', text: PHONE_PRETTY },
  { kind: 'wa', href: WHATSAPP, label: 'WhatsApp', text: PHONE_PRETTY },
  { kind: 'mail', href: `mailto:${EMAIL}`, label: 'Email', text: EMAIL },
  { kind: 'ig', href: 'https://instagram.com/foxeyphotography', label: 'Instagram', text: '@foxeyphotography' },
  { kind: 'ig', href: 'https://instagram.com/fairyknotsbyfoxey', label: 'Instagram · weddings', text: '@fairyknotsbyfoxey' },
  { kind: 'fb', href: 'https://facebook.com/foxeyphotography', label: 'Facebook', text: 'Foxey Photography' },
  { kind: 'yt', href: 'https://youtube.com/@foxeyphotography', label: 'YouTube', text: '@foxeyphotography' },
] as const

export const DIVISIONS: { name: string; type: string; page?: string; text: string; items: string[] }[] = [
  { name: 'Events and parties', type: 'Event or party', page: '/event-photography/', text: 'Birthdays, anniversaries, house-warmings and corporate events, covered candidly so you can enjoy your own celebration.', items: ['Birthdays', 'Anniversaries', 'Corporate', 'House-warming'] },
  { name: 'Maternity, seemantham and baby', type: 'Maternity or baby', page: '/maternity-seemantham-baby-photography/', text: 'Seemantham and baby shower ceremonies, maternity portraits and a baby’s first milestones, in photos and films.', items: ['Seemantham', 'Baby shower', 'Maternity', 'Newborn', 'Naming ceremony'] },
  { name: 'Portraits and family', type: 'Portrait or family', text: 'Family sessions, couple portraits and personal profiles, outdoors or at home.', items: ['Family', 'Couples', 'Kids', 'Profiles'] },
  { name: 'Product and commercial', type: 'Product or commercial', page: '/product-photography/', text: 'Clean product photos, catalogue shoots and brand content for shops, restaurants and small businesses.', items: ['Products', 'Catalogue', 'Food', 'Brand content'] },
  { name: 'Automotive and travel', type: 'Automotive or travel', text: 'Car shoots with dramatic light, plus landscapes and travel stories from the road.', items: ['Cars', 'Bikes', 'Landscapes', 'Travel'] },
  { name: 'Editing and Lightroom presets', type: 'Editing or presets', text: 'Photo and video editing services, and the colour presets behind the Foxey look.', items: ['Photo editing', 'Video editing', 'Presets'] },
]

// The wedding told in order (Fairy Knots section). `at` says which part of the photo to keep when it is cropped.
export const RITUALS = [
  { img: 'prewedding-temple', title: 'Pre-wedding', text: 'A shoot before the big day, at a place that means something to you.', at: '42% 50%', alt: 'A couple in traditional clothes smile at each other in front of a white temple' },
  { img: 'jeelakarra-bellam', title: 'Jeelakarra bellam', text: 'Cumin and jaggery, held to each other’s heads at the muhurtham.', at: '55% 50%', alt: 'The bride smiles as the groom’s hand rests on her head' },
  { img: 'talambralu', title: 'Talambralu', text: 'Handfuls of rice, and usually a lot of laughing.', at: '50% 35%', alt: 'Bride and groom in yellow share a look over a bowl of rice' },
  { img: 'saptapadi', title: 'Saptapadi', text: 'Seven steps, taken together.', at: '55% 60%', alt: 'Bride and groom stand together beside the sacred fire' },
  { img: 'reception-entry', title: 'Reception', text: 'The grand entry, then the evening with everyone you love.', at: '50% 40%', alt: 'The couple walk in under a canopy of flowers' },
]

// Portfolio photos. Put the photo in public/img, run `npm run photos`, then add a line here.
export const PHOTOS = [
  { img: 'bride-portrait', title: 'Bride', alt: 'A bride in a gold saree and jewellery laughs and looks away' },
  { img: 'garland', title: 'Garland', alt: 'The bride places a flower garland on the groom' },
  { img: 'prewedding-beach', title: 'Pre-wedding', alt: 'A couple ride a bicycle through the waves with yellow flowers in the basket' },
  { img: 'bride-evening', title: 'Bride, evening', alt: 'A bride in an ivory and purple silk saree stands in warm evening light' },
  { img: 'groom-muhurtham', title: 'Groom', alt: 'The groom sits smiling in ivory and gold during the muhurtham' },
  { img: 'reception-stage', title: 'Reception', alt: 'The couple seated together on the reception stage in purple and black' },
  { img: 'bride-gold-saree', title: 'Bride getting ready', alt: 'The bride in a gold saree smiles in a garden before the ceremony' },
  { img: 'wedding-night-walk', title: 'Wedding night', alt: 'A bride and groom walk hand in hand under strings of lights' },
]

export const FILMS = [
  { id: 'uSfquskQ-mY', t: 'Sukeerthi and Siroj', d: 'Wedding highlights', c: 'wedding' },
  { id: 'PIC12WWJMBs', t: 'Abhiram and Mounika', d: 'Couple film', c: 'wedding' },
  { id: '-NeFFKl7Lno', t: 'Sukeerthi and Siroj', d: 'Post-wedding', c: 'wedding' },
  { id: 'NcNF_IVCd4c', t: 'Madhu weds Kanhu', d: 'Wedding film', c: 'wedding' },
  { id: 'WbTOVGszr00', t: 'Sudheer', d: 'Reception', c: 'wedding' },
  { id: 'hCqsqCPE8FE', t: 'Sudheer', d: 'Wedding song', c: 'wedding' },
  { id: 'vR7wX4VSbRc', t: 'Sudheer', d: 'Haldi', c: 'wedding' },
  { id: '5qIbZ1zrbNY', t: 'Sudheer', d: 'Mehendi', c: 'wedding' },
  { id: 'AQCDeuDm_2g', t: 'Sudheer', d: 'Wedding teaser', c: 'wedding' },
  { id: 'jVl9YKxQJxA', t: 'Vani and Chaitanya', d: 'Engagement', c: 'wedding' },
  { id: 'gsde5sFRipc', t: 'Bhargavi', d: 'Srimantham', c: 'baby' },
  { id: 'PdD_puswnaA', t: 'Baby shower', d: 'Ceremony film', c: 'baby' },
  { id: 'lVkPcgBIRM0', t: 'Dhoti function', d: 'Family ceremony', c: 'event' },
  { id: 'UtfaD2S5ks8', t: 'Aarif Optical Plaza', d: 'Store video', c: 'commercial' },
]
export type Film = (typeof FILMS)[number]

export const MARQUEE = ['Haldi', 'Vows', 'Mehendi', 'First dance', 'Sangeet', 'Muhurtham', 'Ring exchange', 'Talambralu', 'Destination weddings', 'Reception', 'Engagements', 'Seemantham', 'Birthdays', 'Portraits']

// enquiry form
export const SHOOT_TYPES = ['Wedding (Fairy Knots by Foxey)', 'Pre-wedding', 'Post-wedding', ...DIVISIONS.map(d => d.type), 'Something else']
export const W_EVENTS = ['Engagement (Nischitartham)', 'Pre-wedding shoot', 'Bride-to-be party', 'Groom-to-be party', 'Bachelor party', 'Haldi / Mangala snanam', 'Haldi after-party', 'Pellikuthuru (bride ceremony)', 'Pellikoduku (groom ceremony)', 'Mehendi', 'Mehendi after-party', 'Sangeet', 'Sangeet after-party', 'Cocktail party', 'Rata & Pradhanam', 'Bride and groom getting ready', 'Baraat / groom entry', 'Wedding / Muhurtham', 'Church, civil or other ceremony', 'First dance', 'Reception', 'Satyanarayana vratham', 'Welcome home / Gruhapravesam', 'Post-wedding shoot']
export const W_CREW: [string, string, string][] = [
  ['tphoto', 'Traditional photography', 'Posed family and ritual photos'],
  ['tvideo', 'Traditional videography', 'Full coverage of every ritual'],
  ['candid', 'Candid photography', 'Natural moments and emotions'],
  ['cine', 'Cinematic videography', 'Highlight film and teaser'],
  ['drone', 'Drone', 'Aerial photos and video of the venue'],
]
export const W_EXTRAS = ['Wedding album', 'Highlight film', 'Full-length film', 'Teaser or save the date', 'Instagram reels', 'Live streaming', 'LED screen at venue', 'Same-day edit', 'Photo booth']
export const PP_WANTS = ['Photos', 'Video', 'Drone']
export const PP_LOC = ['Beach', 'Temple', 'Heritage or palace', 'Nature and hills', 'Studio', 'City streets', 'Destination']
export const S_PHOTO = ['Candid', 'Traditional or posed', 'Cinematic', 'Fine art', 'Black and white']
export const S_VIDEO = ['Cinematic song video', 'Highlight film', 'Teaser', 'Instagram reels', 'Story or documentary film', 'Traditional full video']
export const OUTFIT_CHANGES = ['1', '2', '3', '4 or more']
export const DECIDED_OUTFITS = ['Yes, decided', 'Some of them', 'Not yet']
export const DECIDED_DECOR = ['Yes, decided', 'Some of it', 'Not yet']
export const GUESTS = ['Under 100', '100 to 300', '300 to 700', '700 to 1500', 'Over 1500']
export const WHERE = ['In India', 'Outside India']
export const FLEX = ['Yes, flexible', 'A little', 'Fixed']

// before-and-after pairs for the editing section; it stays hidden until at least one is added.
// Each name is a photo in public/img (run `npm run photos` after adding them).
export const EDITS: { before: string; after: string; title: string; alt: string }[] = []

// Common questions, shown above the quote form.
export const FAQ: [question: string, answer: string][] = [
  ['Where are you based?', 'In Visakhapatnam (Vizag), Andhra Pradesh. We also travel across India and abroad.'],
  ['How do I get a price?', 'Answer a few questions in the form below, or message us on WhatsApp. We reply with a clear package: coverage, team size and what you receive.'],
  ['How do I know if my date is free?', 'Choose your date near the top of this page and ask us on WhatsApp, or send it in the quote form.'],
  ['Do you travel for weddings?', 'Yes, across India and abroad. Tell us the place and dates when you ask for a quote so we can plan for them.'],
  ['What can we add to our wedding package?', 'An album, a highlight or full-length film, reels, a same-day edit, drone, live streaming, an LED screen and a photo booth.'],
  ['When will we get our photos and films?', 'The delivery time is agreed in your package before the shoot, so ask us if you need something by a certain date.'],
]
