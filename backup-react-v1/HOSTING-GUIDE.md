# foxeyphotography.com: site notes

Domain: **foxeyphotography.com**, registered at **GoDaddy**.
Hosting: **not chosen yet.**

## How the site is built
The site is a React app (Vite + Tailwind CSS) using **coss ui** components (buttons, form fields,
dropdowns, checkboxes, number steppers, progress bar, film pop-up) and **React Bits** animations
(text reveals, blur-in text, shiny text, spotlight cards, magnetic buttons, click sparks,
scroll-speed text band, masonry photo grid with lightbox, scroll-in content).

Commands (run in this folder in Terminal):
- `npm install`: first time only, downloads the libraries.
- `npm run dev`: preview at http://localhost:5173 while editing. It updates live.
- `npm run build`: makes the finished website in the **`dist`** folder. **Upload the contents of `dist`**
  to whichever host you choose. Most hosts can also run `npm run build` for you (build command
  `npm run build`, output folder `dist`).

The old plain-HTML version is kept in `backup-static-site/` (not published).

## Where to change things
- Text, services, portfolio photos, films, form options, phone, email and social links: **`src/data.ts`**
- Page layout and animations: `src/App.tsx`. Enquiry form: `src/components/Enquiry.tsx`
- Colours and fonts: `src/index.css`
- Photos: `public/img/`. Blog: `public/blog/`. Anything in `public/` is published as-is.

The enquiry form opens WhatsApp with the customer's answers filled in. Nothing is stored anywhere else.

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
   delete the "Our first stories are on the way" line after your first post.
5. Add a line to `public/sitemap.xml`:
   `<url><loc>https://foxeyphotography.com/blog/sukeerthi-siroj-wedding/</loc></url>`
6. Run `npm run build` and upload `dist` again (or push, if your host builds for you).

**Post ideas that bring in customers:** a full story of one real wedding (with the couple's permission),
"Best pre-wedding shoot locations near [your city]", "Telugu wedding rituals and when to photograph them",
"What to wear for your pre-wedding shoot", "How to plan your wedding day timeline for great photos".

**Later, if editing HTML gets tiresome:** you can add a simple admin page (e.g. Decap CMS or Pages CMS)
so posts are written in a web editor like a Word document. Ask when you're ready.
