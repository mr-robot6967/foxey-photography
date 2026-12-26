# QR codes for print

Vector files: they stay sharp at any size. Print at least 2 cm wide, dark on a light background, and leave the white border around them.

| File | Opens | Use it on |
| --- | --- | --- |
| `qr-site.svg` | foxeyphotography.com/qr | Banners, standees, the studio wall |
| `qr-card.svg` | foxeyphotography.com/qr/card | Visiting cards, flyers |
| `qr-album.svg` | foxeyphotography.com/qr/album | The back page of albums and photo boxes |

Each address redirects to the home page with a tag (see `public/_redirects`), so analytics shows how many people scanned each kind of print. The redirects only work once the site is hosted on Cloudflare Pages; until then the codes point at the domain but the `/qr` paths are not live.

All three codes were checked with macOS's QR reader before they were saved.

To make a new one: `swift print/qr.swift "https://foxeyphotography.com/qr/<name>" print/qr-<name>.svg`, then add a line for `/qr/<name>` to `public/_redirects`.
