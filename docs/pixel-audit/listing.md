# Listing pixel audit

Viewport 1440×900. Clone: `http://localhost:3000/rooms/candolim-pool-villa`. Public reference (no login): [Radha House, Siolim, North Goa](https://www.airbnb.co.in/rooms/1220170819303634493), opened from a Goa homes search on airbnb.co.in.

Screenshots: `docs/pixel-audit/screenshots/listing/` (`gallery.png`, `booking-card.png`, `calendar-open.png`, `photo-tour.png`, `below-*.png`). Reference frames: `ref/search.png`, `ref/listing-top.png`.

## Calendar check (live DOM)

CHECK-IN opens a two-month popover. After clicking 17 Dec 2026 then 18 Dec 2026 the popover stays open.

Popover text:

```
1 night
17 Dec 2026 - 18 Dec 2026
CHECK-IN
12/17/2026
CHECKOUT
12/18/2026
Clear dates
Close
```

Card fields: `CHECK-IN 12/17/2026`, `CHECKOUT 12/18/2026`. Start/end `data-date` values: `2026-12-17` and `2026-12-18`. Selected-day background: `rgb(34, 34, 34)`.

The document `mousedown` listener on the booking stack no longer treats a day press as an outside click. The popover and each day call `stopPropagation` on `mousedown`, and the listener ignores `[data-date-popover]`.

## What matched

- Five-photo mosaic, 8px gaps, rounded outer corners, “Show all photos” with a grid icon.
- Title row with Share and Save, then the place line and guest / bedroom / bed / bath stats.
- Guest-favourite row, highlight rows, hosted-by line, about copy with Show more.
- Offer banner (“Take 10% off your next stay. Terms apply.” / Claim).
- Empty booking card: “Add dates for prices”, CHECK-IN / CHECKOUT / GUESTS, “Check availability”, “You won’t be charged yet”.
- With dates: underlined price, “for 1 night”, Reserve, fee rows, total.
- Photo tour: back control, “Photo tour”, Share / Save, room thumbs, stacked section photos.
- Below the fold: amenities, sleep cards, two-month stay calendar, rating bars, reviews, map, host card, things to know.

## Edits

- `frontend/app/pixel-listing.css` — listing spacing and type. Import added in `frontend/app/layout.tsx` after the existing `pixel-home.css` import.
- `BookingCard.tsx` — empty state copy, “Check availability” until both dates exist, popover dismiss guard. Night count is derived from the selected dates so the price line does not flash back to “Add dates” while the quote loads.
- `DatePicker.tsx` — `data-date` on each day; day `mousedown` does not bubble to the document closer.
- `RoomDetailClient.tsx` — Share / Save row, guest-favourite layout, highlight icons, clamped about text, amenity button, sleep icons, rating bars, host card split.
- `PhotoGallery.tsx` — grid icon on Show all photos. Tour spacing is in the listing CSS.
- Map tiles were not changed (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`). Header, search, footer, and `pixel-home.css` were not edited.

## Remaining gaps

- Amenity rows are text only. The reference uses a per-amenity icon and strikes unavailable safety items.
- Sleep cards have a bed icon and no room photo.
- Guest control is a count menu. Airbnb uses adults, children, infants, and pets.
- Highlight and “things to know” copy is generic, not the reference’s generated blurbs or full house-rules list.
- Reviews have no “Show all reviews” dialog. Category meters are a short bar plus a number.
- Photo-tour frames stay in a 720px left column, so the right side of the tour is empty.
- The map is OpenStreetMap, which is required. It will not match Airbnb’s map chrome.
- Laurels and the 10% claim banner are simplified. There is no separate “Rare find” treatment.
