# Search and secondary pages — pixel audit

Viewport 1440×900. Playwright, 2 Dec 2026. Local `http://localhost:3000`, API `http://127.0.0.1:8000`. Public reference `https://www.airbnb.co.in`. No sign-in. Airbnb did not captcha or block the search, experiences, or services pages.

## Search (`/s/goa` vs `/s/Goa/homes`)

Reference landed on `https://www.airbnb.co.in/s/Goa/homes` (“Airbnb | Goa – Holiday Rentals & Places to Stay - India”).

| | Airbnb | Clone before | Clone after |
| --- | --- | --- | --- |
| Result columns | 2 × 303px | 4 × 173px | 2 × 303px |
| Photo | 303×227, radius 20px, x=48 | 173×164, radius 12px | 303×227, radius 20px, x=48 |
| Photo top | y=185 | y=259 (under category row) | y=161 |
| Title | 15px / 600, one line | 15px / 600, wrapped | 15px / 600, line-height 19px |
| Meta | 14px `#6a6a6a` | 15px `#6c6c6c` | 14px `#6a6a6a` |
| Price | amount underlined | 15px, no underline | 14px / 600, underlined |
| Rating | `★ 4.92 (91)` | `★ 4.70` | `★ 4.70 (3)` |
| Heading | “Over 1,000 homes”, 20px / 600 | 22px / 700, stacked with the fee line | “Over 18 homes”, 20px / 600; fee line on the same row |
| Filters pill | 92×40, radius 40px, x=928, y=28 | x=1045, y=20 | x=928, y=20 |
| Map | 650×756, x=727, y=120, radius 20px | 598×828, square, flush | 650×756, x=727, y=120, radius 20px |
| Pins | white price pills, black type | blue link colour (`#0078a8` from Leaflet) | white pills, `#222`, 14px / 600 |
| Tiles | Google map (empty grey in the capture) | OpenStreetMap | OpenStreetMap `tile.openstreetmap.org` |

Screenshots: `screenshots/search/airbnb-goa.png`, `local-goa-before.png`, `local-goa-after.png`.

## Secondary pages

| Route | Airbnb (logged out, no login submitted) | Clone |
| --- | --- | --- |
| `/experiences` | Public experiences tab. “Popular experiences in Bengaluru”, price “From ₹… / guest”. Not blocked. | Same shell: tabs, search pill, Bengaluru rails. `local-experiences-before.png`, `airbnb-experiences.png`. |
| `/services` | Public services tab. “Services in Bengaluru”, chef/photo/training chips. Not blocked. | Same shell via the services tab. `local-services-before.png`, `airbnb-services.png`. |
| `/trips` | `/trips/v1` redirected to `/login?redirect_url=%2Ftrips`. Login form only. | Guest account already has a trip, so the page is the split list + OSM map, not an empty state. `local-trips-before.png`, `airbnb-trips.png`. |
| `/wishlists` | Stays on `/wishlists`. Copy “Log in to view your wishlists” plus a login dialog. | Empty split: “Create your first wishlist”, pink “Start exploring”, map of saved pins. `local-wishlists-before.png`, `airbnb-wishlists.png`. |
| `/host` | `/host/homes` is the public earnings marketing page, not a dashboard. | Logged-out host gate (“Switch to hosting”), not the earnings page. `local-host-before.png`, `airbnb-host.png`. |
| `/messages` | `/guest/messages` redirected to login. | Empty split: “You don't have any messages” + map. `local-messages-before.png`, `airbnb-messages.png`. |

## What changed

- `frontend/app/pixel-search.css` — two-column results, 20px photo radius, type scale, fee line on the heading row, map size and radius, black price pins, Filters pill shifted to x=928. Category icon row hidden on search (Airbnb’s results page has none).
- `frontend/app/layout.tsx` — `import "./pixel-search.css"` only. `pixel-home.css` and `pixel-listing.css` imports left in place.
- `frontend/components/SearchPageClient.tsx` — heading and “Prices include all fees” are one toolbar row.
- `frontend/components/ListingCard.tsx` — rating shows the review count.

`PlaceMap` still requests `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. Header, `DatePicker.tsx`, `BookingCard.tsx`, `PhotoGallery.tsx`, `AirbnbLogo.tsx`, and `app/icon.svg` were not edited.

## Remaining gaps

- Card block sits about 24px higher (photo y=161 vs 185) because the compact header is 80px and Airbnb’s search header is about 96px. Header components were left alone, so the Filters pill is also 8px higher (y=20 vs y=28).
- Map pins still stack where several Goa listings share a tight lat/lng cluster. Pill colour and size match; placement does not.
- No struck-through “was” price and no “2–4 Dec” line. Those need a compare-at price and selected dates; this search was dateless.
- Result count is “Over 18 homes”, not “Over 1,000 homes”.
- Experiences and services still use the home rails. Structure matches the public tabs; card-level type on those rails was not part of this pass.
- Logged-out trips, wishlists, host, and messages do not reproduce Airbnb’s login wall or the host-earnings marketing page. The clone keeps the guest split / host gate.
