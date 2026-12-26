// All the site's content in one place. Edit text, photos and links here.

export const PHONE = '+918142720212'
export const PHONE_PRETTY = '+91 81427 20212'
export const WHATSAPP = 'https://wa.me/918142720212'
export const EMAIL = 'foxeyphotography@gmail.com'

export const SOCIAL = [
  { kind: 'phone', href: `tel:${PHONE}`, label: 'Call', text: PHONE_PRETTY },
  { kind: 'wa', href: WHATSAPP, label: 'WhatsApp', text: PHONE_PRETTY },
  { kind: 'mail', href: `mailto:${EMAIL}`, label: 'Email', text: EMAIL },
  { kind: 'ig', href: 'https://instagram.com/foxeyphotography', label: 'Instagram', text: '@foxeyphotography' },
  { kind: 'ig', href: 'https://instagram.com/fairyknotsbyfoxey', label: 'Instagram · weddings', text: '@fairyknotsbyfoxey' },
  { kind: 'fb', href: 'https://facebook.com/foxeyphotography', label: 'Facebook', text: 'Foxey Photography' },
  { kind: 'yt', href: 'https://youtube.com/@foxeyphotography', label: 'YouTube', text: '@foxeyphotography' },
] as const

export const DIVISIONS = [
  { name: 'Events and parties', type: 'Event or party', text: 'Birthdays, anniversaries, house-warmings and corporate events, covered candidly so you can enjoy your own celebration.', items: ['Birthdays', 'Anniversaries', 'Corporate', 'House-warming'] },
  { name: 'Maternity, seemantham and baby', type: 'Maternity or baby', text: 'Seemantham and baby shower ceremonies, maternity portraits and a baby’s first milestones, in photos and films.', items: ['Seemantham', 'Baby shower', 'Maternity', 'Newborn', 'Naming ceremony'] },
  { name: 'Portraits and family', type: 'Portrait or family', text: 'Family sessions, couple portraits and personal profiles, outdoors or at home.', items: ['Family', 'Couples', 'Kids', 'Profiles'] },
  { name: 'Product and commercial', type: 'Product or commercial', text: 'Clean product photos, catalogue shoots and brand content for shops, restaurants and small businesses.', items: ['Products', 'Catalogue', 'Food', 'Brand content'] },
  { name: 'Automotive and travel', type: 'Automotive or travel', text: 'Car shoots with dramatic light, plus landscapes and travel stories from the road.', items: ['Cars', 'Bikes', 'Landscapes', 'Travel'] },
  { name: 'Editing and Lightroom presets', type: 'Editing or presets', text: 'Photo and video editing services, and the colour presets behind the Foxey look.', items: ['Photo editing', 'Video editing', 'Presets'] },
]

// Portfolio photos (in public/img). width/height keep the grid's shapes right.
export const PHOTOS = [
  { img: 'reception-entry', title: 'Reception entry', w: 1400, h: 933 },
  { img: 'bride-portrait', title: 'Bride', w: 933, h: 1400 },
  { img: 'talambralu', title: 'Talambralu', w: 933, h: 1400 },
  { img: 'jeelakarra-bellam', title: 'Jeelakarra bellam', w: 1400, h: 933 },
  { img: 'prewedding-beach', title: 'Pre-wedding', w: 933, h: 1400 },
  { img: 'garland', title: 'Garland', w: 933, h: 1400 },
  { img: 'groom-muhurtham', title: 'Groom', w: 1051, h: 1400 },
  { img: 'bride-gold-saree', title: 'Bride getting ready', w: 1400, h: 933 },
  { img: 'saptapadi', title: 'Saptapadi', w: 933, h: 1400 },
  { img: 'reception-stage', title: 'Reception', w: 1051, h: 1400 },
  { img: 'bride-evening', title: 'Bride, evening', w: 933, h: 1400 },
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

export const MARQUEE = ['Weddings', 'Pre-wedding', 'Haldi', 'Sangeet', 'Muhurtham', 'Reception', 'Seemantham', 'Birthdays', 'Portraits', 'Products', 'Cars']

// enquiry form
export const SHOOT_TYPES = ['Wedding (Fairy Knots by Foxey)', 'Pre-wedding', 'Post-wedding', ...DIVISIONS.map(d => d.type), 'Something else']
export const W_EVENTS = ['Engagement (Nischitartham)', 'Pre-wedding shoot', 'Bride-to-be party', 'Groom-to-be party', 'Bachelor party', 'Haldi / Mangala snanam', 'Haldi after-party', 'Pellikuthuru (bride ceremony)', 'Pellikoduku (groom ceremony)', 'Mehendi', 'Mehendi after-party', 'Sangeet', 'Sangeet after-party', 'Cocktail party', 'Rata & Pradhanam', 'Bride and groom getting ready', 'Baraat / groom entry', 'Wedding / Muhurtham', 'Reception', 'Satyanarayana vratham', 'Welcome home / Gruhapravesam', 'Post-wedding shoot']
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
