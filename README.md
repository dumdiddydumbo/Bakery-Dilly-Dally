# Dilly Dally Bakery website

A one-page site with no build step. Open `index.html` to view it.

## What to edit

| To change | Edit |
|---|---|
| How orders arrive, contact details, delivery on/off, notice period, collection days, bank holidays | `js/config.js` |
| Items, prices, descriptions | `js/menu.js` |
| Other wording | `index.html` |
| Colours and fonts | the `:root` block at the top of `css/style.css` |

After any edit, raise the `?v=` number (for example `?v=7` to `?v=8`) on the CSS and JS links in `index.html`, so visitors get the new version.

## Before launch

Everything still needed from the owner is in [square brackets], highlighted on the page. Search `index.html` for `class="todo"`.

- Allergen information for every item. UK rules require this to be available before a customer orders. Check the details with the Food Standards Agency or the local council.
- Collection point and times
- Payment methods
- Baker's name and a short story
- If delivering: area and fee (set `delivery: true` in `js/config.js`)
- Replace `YOUR-DOMAIN` in `sitemap.xml` and `robots.txt`, and make the `og:image` address in `index.html` a full web address

## Photos

Save each photo in `images/` with exactly this name and it appears by itself. Until then the page shows "Photo to come", and the browser console logs a harmless "not found" for each missing file.

| File | Size | Where |
|---|---|---|
| `red-bean-butter.jpg` | 600 x 600 | Festive menu |
| `ube-halaya-mochi.jpg` | 600 x 600 | Festive menu |
| `red-cheddar-ham.jpg` | 600 x 600 | Festive menu |
| `mozz-korean-garlic.jpg` | 600 x 600 | Festive menu |
| `butter-tteok.jpg` | 1200 x 500 | Butter tteok |

These are cropped from Instagram screenshots, so replace them with originals:

| File | Size | Where |
|---|---|---|
| `hero.jpg` | 1424 x 1494 | Top of page |
| `logo.png` | 512 x 512, transparent | Header, footer, browser tab |
| `cat.webp` | 735 x 804, transparent | How to order |
| `cat-peek.webp` | 441 x 390, transparent | Cat peeking under the main photo |
| `og-salt-bread.webp`, `sausage.webp`, `scallion-pork-floss.webp` | about 600 px, transparent | Salt breads |
| `chocolate-coffee-bun.jpg` | 600 x 600 | Festive menu |
| `special-bolo-bao.jpg`, `special-sweetcorn.jpg` | 1210 x 1411 | About |

## Getting orders by email

1. Create a form at a form service such as Formspree and copy its address.
2. In `js/config.js` set `bookingMode: "form"` and paste the address into `formEndpoint`.
3. Send a test order.

## Putting it online

**Cloudflare Pages:** create a project, choose direct upload, and upload this folder.
**GitHub Pages:** put these files in a repository, then Settings > Pages > deploy from the main branch.

For a custom domain, add it in the host's domain settings and create the DNS record it shows you at your domain registrar.
