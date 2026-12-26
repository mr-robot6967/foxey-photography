# foxeyphotography.com: site notes

Domain: **foxeyphotography.com**, registered at **GoDaddy**.
Hosting of this new site: **Cloudflare Workers** (static files only), project `foxeyphotography`, set up in `wrangler.jsonc`. To publish: `npm run build`, then `wrangler deploy`. Until the nameservers are moved, the old GoDaddy site stays on the domain.
DNS records: see `DNS-RECORDS.md`.

## How the site is built
React (Vite + Tailwind CSS) with **coss ui** (buttons, phone menu, tabs, form fields, film pop-up) and
**React Bits** (expanding rituals gallery, film that grows on scroll, moving ceremony names, heading and scroll animations, spotlight cards, magnetic button).

Commands (run in this folder in Terminal):
- `npm install`: first time only.
- `npm run dev`: preview at http://localhost:5173 while editing.
- `npm run photos`: run after adding or changing a photo. Makes small copies so phones load fast (needs `brew install webp`).
- `npm run build`: makes the finished site in **`dist`**. Upload the contents of `dist`, or let the host build it
  (build command `npm run build`, output folder `dist`).

Older versions: `backup-react-v1/` (before the December 2026 redesign) and `backup-static-site/`. Neither is published.

## Where to change things
- Text, services, photos, rituals, films, form options, phone, email and social links: **`src/data.ts`**
- Page layout: `src/App.tsx`. Sliding portfolio: `src/components/PhotoSlider.tsx`. Big film: the first one in `FILMS`. Enquiry form: `src/components/Enquiry.tsx`. Colours and styles: `src/index.css`
- Photos: `public/img/`. Anything in `public/` is published as-is.

The enquiry form opens WhatsApp with the answers filled in. Answers are kept only in the visitor's own browser tab, so a
refresh doesn't lose them.

Service pages (`/wedding-photography/` and so on) and the first guides are written from `scripts/content.mjs` during `npm run build`. They show on the built site (`npm run build`, then `npm run preview`), not in `npm run dev`. The blog is linked in the footer.

---

## Writing a blog post

The blog is at `/blog/`. Each post is its own folder.

1. Copy `public/blog/_template` and rename the copy, e.g. `public/blog/sukeerthi-siroj-wedding`.
   (The name becomes the web address, so use lowercase words and hyphens, no spaces.)
2. Open the `index.html` inside it in any text editor (TextEdit in plain-text mode, or VS Code, which is free).
   Change everything marked `CHANGE`, write your text, and **delete the `noindex` line**.
3. Put the post's photos in `public/img/blog/`. Make them about 1600px wide and under 400 KB each.
   https://squoosh.app does this in the browser.
4. In `public/blog/index.html`, copy the sample card (instructions are inside), point it to your post, and
   leave the "Our first stories are on the way" line: the build swaps it for the guides.
5. Add a line to `public/sitemap.xml`:
   `<url><loc>https://foxeyphotography.com/blog/sukeerthi-siroj-wedding/</loc></url>`
6. Run `npm run build` and upload `dist` again (or push, if your host builds for you).

**Post ideas that bring in customers:** a full story of one real wedding (with the couple's permission),
"Best pre-wedding shoot locations near [your city]", "Telugu wedding rituals and when to photograph them",
"What to wear for your pre-wedding shoot", "How to plan your wedding day timeline for great photos".

**Later, if editing HTML gets tiresome:** you can add a simple admin page (e.g. Decap CMS or Pages CMS)
so posts are written in a web editor like a Word document. Ask when you're ready.
