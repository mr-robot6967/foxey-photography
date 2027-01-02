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
  { kind: 'ig', href: 'https://instagram.com/foxey_photography', label: 'Instagram', text: '@foxey_photography' },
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
  { img: 'temple-pillars', title: 'Pre-wedding', text: 'A shoot before the big day, at a place that means something to you.', at: '50% 80%', alt: 'A couple sit together between carved stone pillars' },
  { img: 'shweta-shailesh-smile', title: 'Engagement', text: 'Rings, flowers and both families in one place.', at: '50% 30%', alt: 'Shweta and Shailesh smile at each other on the engagement stage' },
  { img: 'pink-saree-hills', title: 'On location', text: 'Hills, fields or the sea: we go where your story is.', at: '62% 60%', alt: 'A couple walk across the hills, a pink saree flying behind' },
  { img: 'sunburst-couple', title: 'Couple portraits', text: 'A few quiet minutes, just the two of you.', at: '50% 30%', alt: 'The sun shines between a couple in embroidered wedding clothes' },
  { img: 'bonfire', title: 'Evening', text: 'A warm fire, and the day slowing down around you.', at: '68% 30%', alt: 'A couple sit close beside a bonfire at night' },
]

// Portfolio photos. Put the large photo in photos/, run `npm run photos`, then add a line here.
export const PHOTOS = [
  { img: 'pink-saree-hills', title: 'Pre-wedding, hills', alt: 'A couple walk across the hills, a pink saree flying behind' },
  { img: 'shweta-shailesh', title: 'Shweta and Shailesh', alt: 'Shweta and Shailesh stand close with their foreheads touching' },
  { img: 'seemantham-laugh', title: 'Seemantham', alt: 'A couple laugh together at the seemantham' },
  { img: 'hot-air-balloon', title: 'Hot air balloon', alt: 'A couple hold hands in front of a colourful hot air balloon' },
  { img: 'engagement-flowers', title: 'Engagement', alt: 'A couple stand under an arch of flowers at their engagement' },
  { img: 'maternity-sunset', title: 'Maternity, sunset', alt: 'An expecting couple on the beach at sunset, a lighthouse behind them' },
  { img: 'library-window', title: 'At home', alt: 'A couple laugh together in a round seat among bookshelves, in black and white' },
  { img: 'beach-white', title: 'Pre-wedding, beach', alt: 'A couple in white stand forehead to forehead by the sea' },
  { img: 'srishti-ship', title: 'Portrait by the ship', alt: 'A woman in a coral dress stands on the rocks below a blue ship' },
  { img: 'misty-tree', title: 'Misty morning', alt: 'A couple hold each other under a big tree in the mist' },
  { img: 'sunburst-couple', title: 'Couple portrait', alt: 'The sun shines between a couple in embroidered wedding clothes' },
  { img: 'seemantham-portrait', title: 'Seemantham portrait', alt: 'Sravani in a red silk saree and green blouse at her seemantham' },
  { img: 'pine-forest-twirl', title: 'Pine forest', alt: 'A purple gown twirls among tall pines' },
  { img: 'maternity-garden', title: 'Maternity, garden', alt: 'An expecting couple hold each other in a sunlit garden' },
  { img: 'srishti-shore', title: 'Portrait at the shore', alt: 'A woman in a coral dress twirls where the waves meet the sand' },
  { img: 'engagement-roses', title: 'Engagement', alt: 'A couple hold hands in front of a wall of red roses' },
  { img: 'bonfire', title: 'Bonfire night', alt: 'A couple sit close beside a bonfire at night' },
  { img: 'seemantham-couple', title: 'Seemantham, together', alt: 'A couple smile at each other on a silver sofa' },
  { img: 'temple-pillars', title: 'Temple', alt: 'A couple sit together between carved stone pillars' },
  { img: 'shweta-shailesh-smile', title: 'Engagement stage', alt: 'Shweta and Shailesh smile at each other on the engagement stage' },
]

// The big photos at the top of the page. The first one opens the page, then the others follow in a random order.
// Use wide photos with faces in the upper half. `at` is the part kept on phones, `wide` on computers.
export const HERO_PHOTOS = [
  { img: 'beach-white', at: '32% 50%', wide: '50% 94%', alt: 'A couple in white stand forehead to forehead by the sea' },
  { img: 'maternity-sunset', at: '12% 50%', wide: '50% 40%', alt: 'An expecting couple on the beach at sunset, a lighthouse behind them' },
  { img: 'srishti-shore', at: '35% 50%', wide: '50% 60%', alt: 'A woman in a coral dress twirls where the waves meet the sand' },
  { img: 'bonfire', at: '72% 50%', wide: '50% 60%', alt: 'A couple sit close beside a bonfire at night' },
  { img: 'shweta-shailesh-smile', at: '44% 50%', wide: '50% 20%', alt: 'Shweta and Shailesh smile at each other on the engagement stage' },
  { img: 'pine-forest-twirl', at: '27% 50%', wide: '50% 100%', alt: 'A purple gown twirls among tall pines' },
]

// Client pages, each on its own address. Leave img empty for a card with only the names.
export const CLIENTS: { href: string; name: string; kind: string; img: string; at: string }[] = [
  { href: '/shweta-shailesh/', name: 'Shweta & Shailesh', kind: 'Engagement', img: 'shweta-shailesh', at: '50% 30%' },
  { href: '/surya-bhargavi/', name: 'Surya & Bhargavi', kind: 'Wedding', img: 'surya-bhargavi', at: '50% 20%' },
  { href: '/sravani-seemantham/', name: 'Sravani', kind: 'Seemantham', img: 'seemantham-couple', at: '50% 40%' },
  { href: '/sravani-maternity/', name: 'Waiting for you', kind: 'Sravani’s maternity shoot', img: 'maternity-garden', at: '50% 30%' },
  { href: '/srishti/', name: 'Srishti', kind: 'Portraits by the sea', img: 'srishti-ship', at: '50% 40%' },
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
// Each name is a photo in photos/ (run `npm run photos` after adding them).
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
