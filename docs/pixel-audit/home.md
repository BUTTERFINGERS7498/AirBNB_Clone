# Homepage pixel audit (1440×900)

Compared https://www.airbnb.co.in/?locale=en&currency=INR with http://localhost:3000/ in Playwright at 1440×900. No sign-in. Screenshots are in `docs/pixel-audit/screenshots/home/` (`airbnb-*.png`, `clone-*.png`): header, search closed, search with dates open, Homes tab, first listing rail, footer.

This file is the audit the task asked for. Nothing in the app links to it, and there was no earlier `home.md` to replace.

## Measured Airbnb chrome

| Piece | Box / type |
| --- | --- |
| Logo | 102×80 at (48, 8), `#FF385C` |
| Tabs | All 66×36 at x=461, Homes 104 at x=562, Experiences 125 at x=701, Services 106 at x=858, y=30. Underline 3px `#222`, inset 3px (All 60px at x=464, Homes 98px at x=565) |
| Profile buttons | 40×40 at (1285, 28) and (1337, 28), fill `#f2f2f2`, no border |
| Search pill | 850×66 at (287, 102), radius 100px, shadow `0 0 0 1px rgb(0 0 0 / 0.02), 0 8px 24px rgb(0 0 0 / 0.1)` |
| Dividers | 1×32 `#ddd` at x=568 and x=856, y=119 |
| Search button | 48×48 at (1079, 111), face `#da1249` |
| Open dates | Wide white sheet, radius ~32px, centered on the pill. Dates/Flexible toggle, December 2026 + January 2027, chips Exact dates through ± 14 days. Active When segment is white; the rest of the pill is gray; the button reads “Search” |
| First rail | “Guest favourite homes in North Goa”, 20px/600 at y=256. Card image 180×171 at (48, 318) |
| Footer | `#f7f7f7`, padding-bottom 80px. Headings 14px/500, links 14px/400, line-height 18px, row step 36px (18px gap). Columns at x=48, 496, 945 |

## What was off, and what changed

New rules live in `frontend/app/pixel-home.css`, imported from `frontend/app/layout.tsx`. `globals.css` was not rewritten.

- **Tab icons.** `.tab-icon-scale` used `matrix(2, 0, 0, 2)`, so the glyph box was 72×72 and started at y=11. Airbnb’s icons sit in the 36px tab row. Override sets `transform: none`. Measured after: 36×36 at (462, 30).
- **Tab track.** Negative margins pulled Homes to x=558 (Airbnb 562) and the underline was a full-width `::after` with no motion. Grid is now 66 / 104 / 125 / 106 with a 35px gap. One 3px bar on `.header-tabs` slides with `transform` and `width` over 0.2s `cubic-bezier(0.2, 0, 0, 1)`: 60px, then 98px, 119px, 100px.
- **Profile buttons.** White fill plus a 1px `#ddd` border. Now `#f2f2f2`, border 0, hover `#e8e8e8`. Box still 40×40 at (1285, 28).
- **Search segments.** Where was 278px and When 283px, so dividers sat at x=565 in `#ebebeb`. Where is 281px, When is 287px, dividers `#ddd` at x=568 and x=856. Search circle `right` is 10px, so the face is at (1079, 111).
- **Dates sheet.** The popover was 400px, one month, with a “When” title, parked at `left: 278px`. `SearchPill.tsx` renders the next month beside the current one (prev on the left month, next on the right). The sheet is 850×549 at (287, 180), radius 32px, title hidden, chips in one row.
- **First rail.** Destinations sat above Guest favourites, so the stay title was far below y=256. Guest favourites is first on the All tab. `.home-main` padding-top is 63px and rail headings have 18px bottom padding. Title is now at (48, 256), 20px/600; the first image is 180×171 at (48, 318).
- **Footer.** Column type, gap, background, and the legal row already matched the measured footer. No footer CSS change.

## Remaining gaps

- The tab row is still 1px to the right of Airbnb (All x=462 vs 461). Services was 109px wide versus 106px before `min-width: 0`; that last tweak was not remeasured.
- Day cells, weekday type, and past-day styling inside the date sheet were not measured in pixels. The clone dims past days; the public sheet’s day glyphs are heavier. Chip height and the exact sheet height (clone 549px) were not matched to a number.
- Card photos, titles, and rupee amounts are local fixtures. Live North Goa prices and the “Guest favourite” set differ. Geometry of the card matches.
- Tab art is a still PNG, not Airbnb’s drawn sprite. The underline transition is CSS only; no frame sequence was captured.
- Inspiration is still 22px, weight 700, padding 40px. It was not measured on airbnb.co.in in this pass.
- The avatar is a CSS circle inside the matching gray button, not Airbnb’s user glyph. Footer social paths can still differ by a pixel; the column positions and 14px/18px type match.
