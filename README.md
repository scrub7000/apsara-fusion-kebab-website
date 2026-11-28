# Apsara Fusion Kebab House: unofficial website concept

Static HTML, CSS and vanilla JavaScript. No build step and no dependencies.
Prepared for the owner's review. **Not published, not affiliated.**

## Preview

Double-click `index.html`, or from Terminal inside this folder:

```bash
open index.html
```

Fonts load from Google Fonts, so you need an internet connection for the real typography.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and all sections |
| `css/styles.css` | "Ember & Char" design system: tokens, layouts, Khmer rules, motion |
| `js/site-data.js` | **The one file to edit** for address, hours, notice, prices, ratings, links |
| `js/main.js` | Fills in data, header, mobile nav, scroll spy, reveal, lightbox |

## Updating business details (e.g. after the announced "BIG UPGRADE")

Edit `js/site-data.js` only:

- `address.houseNumber`, `address.street`, `address.area`, `address.mapUrl`, `address.mapEmbedUrl`
- `hours`: an array of `{ days, open, close }`. While it is `null`, the page shows "Awaiting owner confirmation".
- `notice`: an optional banner above the Visit details, e.g. "We've moved".
- `prices`: in-store prices by item id. Any `null` shows "Price TBC".
- `ratings`: scores, counts and the "as of" date.

## Placeholders still waiting on the owner

- Official logo file. The header shows a dashed "Logo" circle. The existing logo was used for research only.
- All photography: the hero, the inset, 3 signature dishes, 8 gallery shots. Each frame describes the shot it needs.
- In-store prices (23 items), opening hours, house number, map embed.
- Halal wording, and customer quotes (only real ones, with permission and attribution).
- Khmer version: every Khmer string must be written or checked by a native speaker. The only Khmer currently on the page is the brand name as it appears on the logo, plus the language button label.

## Sources of on-page facts (checked 28 Nov 2026)

- Menu items and descriptions: the restaurant's foodpanda listing
- Phone, email, address (Street 135, between St 456 & 454, Toul Tompoung I) and social links: the restaurant's own Facebook, Instagram and TikTok bios
- Ratings: Google 4.6 (79 reviews) via Wanderlog; foodpanda 5/5 (1000+)
