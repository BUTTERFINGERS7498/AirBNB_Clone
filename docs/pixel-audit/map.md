# Interactive map — Airbnb India clone

Logged-out guest crawl at 1440×900. Frontend `http://localhost:3000`. No Airbnb login, no passwords. Demo host switch uses the in-app Priya Nair button.

Later sections supersede the first-pass "Dead or failed controls" table. Those rows are a browser network stall (`ERR_NETWORK_IO_SUSPENDED`) and one strict-mode click (`Next month` matched two buttons). After retry, the pages loaded. Facebook, X, and Instagram in the footer were not followed. OpenStreetMap attribution on the map is external and was not followed.

## Confirmed after retry

| Page | Control | Result | Screenshot |
| --- | --- | --- | --- |
| /rooms/anjuna-sea-breeze-apartment | Show all photos | photo tour modal | docs/pixel-audit/screenshots/map/28b-photos.png |
| /rooms/anjuna-sea-breeze-apartment | CHECK-IN | calendar popover, December 2026 and January 2027 | docs/pixel-audit/screenshots/map/30b-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Close | calendar closes | docs/pixel-audit/screenshots/map/30c-checkin-closed.png |
| /rooms/anjuna-sea-breeze-apartment | GUESTS | menu: 1–4 guests | docs/pixel-audit/screenshots/map/32-guests.png |
| /messages | Explore homes | route / | docs/pixel-audit/screenshots/map/36-messages.png |
| / | Continue with an empty phone or email | same modal: Enter a phone number or email. | docs/pixel-audit/screenshots/map/18-auth-empty.png |
| / | Continue with Google | stays on the clone. Role step heading: Continue as | docs/pixel-audit/screenshots/map/19-auth-role.png |
| / | Switch to hosting | local demo, Priya Nair, route /host | docs/pixel-audit/screenshots/map/67-host-dashboard.png |

No control was still dead at the end of the crawl.

## Pages

| URL | Heading | Screenshot | Notes |
| --- | --- | --- | --- |
| / | Destinations for you | docs/pixel-audit/screenshots/map/01-home.png | logged-out home |
| /homes | Destinations for you | docs/pixel-audit/screenshots/map/02-tab-homes.png | tab Homes |
| /experiences | Destinations for you | docs/pixel-audit/screenshots/map/03-tab-experiences.png | tab Experiences |
| /services | Destinations for you | docs/pixel-audit/screenshots/map/04-tab-services.png | tab Services |
| / | Destinations for you | docs/pixel-audit/screenshots/map/05-tab-all.png | tab All |
| / | Destinations for you | docs/pixel-audit/screenshots/map/06-home-where.png | where suggestions |
| / | Destinations for you | docs/pixel-audit/screenshots/map/07-home-when.png | when dates |
| / | Destinations for you | docs/pixel-audit/screenshots/map/09-home-who.png | who guests |
| / | Destinations for you | docs/pixel-audit/screenshots/map/14-language-dialog.png | language dialog |
| / | Destinations for you | docs/pixel-audit/screenshots/map/15-currency-dialog.png | currency dialog |
| / | Destinations for you | docs/pixel-audit/screenshots/map/16-account-menu.png | account menu |
| / | Log in or sign up | docs/pixel-audit/screenshots/map/17-auth-modal.png | auth modal |
| /experiences | Destinations for you | docs/pixel-audit/screenshots/map/21-experiences.png | HTTP 200 |
| /services | Destinations for you | docs/pixel-audit/screenshots/map/22-services.png | HTTP 200 |
| /services | Destinations for you | docs/pixel-audit/screenshots/map/23-services-type.png | service type panel |
| /s/goa | Over 18 homes | docs/pixel-audit/screenshots/map/24-search-goa.png | HTTP 200 |
| /s/goa | Over 18 homes | docs/pixel-audit/screenshots/map/26-filters.png | filters modal |
| /s/goa | Over 18 homes | docs/pixel-audit/screenshots/map/27-listing.png | first card from /s/goa |
| /rooms/anjuna-sea-breeze-apartment | Sea-breeze apartment steps from Anjuna beach | docs/pixel-audit/screenshots/map/28-photos.png | photo tour |
| /rooms/anjuna-sea-breeze-apartment | Sea-breeze apartment steps from Anjuna beach | docs/pixel-audit/screenshots/map/30-checkin.png | check-in calendar |

## Controls

| Page | Control | Result | Screenshot |
| --- | --- | --- | --- |
| / | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] All | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] Services | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] Account | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] Who Add guests | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [header] Search | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Previous destinations | disabled | docs/pixel-audit/screenshots/map/01-home.png |
| / | Next destinations | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/01-home.png |
| / | Kuala Lumpur For the Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/01-home.png |
| / | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/01-home.png |
| / | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/01-home.png |
| / | Osaka Vibrant nightlife | route /s/Osaka | docs/pixel-audit/screenshots/map/01-home.png |
| / | Kyoto Epic architecture | route /s/Kyoto | docs/pixel-audit/screenshots/map/01-home.png |
| / | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/01-home.png |
| / | Rome For a trip abroad | route /s/Rome | docs/pixel-audit/screenshots/map/01-home.png |
| / | Barcelona Prime beach spot | route /s/Barcelona | docs/pixel-audit/screenshots/map/01-home.png |
| / | Ho Chi Minh City Popular with nearby travellers | route /s/Ho%20Chi%20Minh%20City | docs/pixel-audit/screenshots/map/01-home.png |
| / | Shinjuku For a trip abroad | route /s/Shinjuku | docs/pixel-audit/screenshots/map/01-home.png |
| / | Previous | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Next | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Creative Candid Photography by Abinash From ₹9,999 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Timeless memories by Pawan From ₹12,000 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Artful family stories by Rajesh From ₹10,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Wedding and brand visuals by Manoj From ₹12,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Candid event moments by Manikantan From ₹3,200 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Stories by The Wedding Trix - TWT From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/01-home.png |
| / | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/01-home.png |
| / | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/01-home.png |
| / | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/01-home.png |
| / | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/01-home.png |
| / | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/01-home.png |
| / | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/01-home.png |
| / | Popular | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Beach | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Mountains | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Outdoors | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Things to do | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/01-home.png |
| / | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/01-home.png |
| / | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/01-home.png |
| / | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/01-home.png |
| / | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/01-home.png |
| / | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/01-home.png |
| / | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/01-home.png |
| / | Show more | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/01-home.png |
| / | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/01-home.png |
| /homes | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] All | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] Services | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] Account | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] Who Add guests | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [header] Search | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Previous | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Next | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Popular | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Beach | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Mountains | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Outdoors | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Things to do | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | Show more | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /homes | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/02-tab-homes.png |
| /experiences | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] All | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] Services | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] Account | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] Who Add guests | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [header] Search | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Previous | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Next | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 2:15 pm Experience Offbeat Bangalore with a GenZ From ₹1,450 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 6 pm Night Walk through Malleshwaram From ₹1,450 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 4:45 pm Hidden Flavours of Bangalore: Food & Market From ₹1,899 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 3:30 pm Experience Satsang & Art of Living Int'l Center From ₹1,899 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 1 pm Taste Bengaluru's iconic 5 AM biryani From ₹2,999 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 9 pm Eat through VV Puram Food Street at night From ₹2,899 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 9:30 am Tour Halasuru's colonial history with an architect From ₹4,250 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 8:30 am Explore Bangalore's architecture with an architect From ₹3,950 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 12 am Explore rare trees and birds in Lalbagh From ₹1,750 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 9:45 am Walk Old Bengaluru from temple to filter coffee From ₹2,499 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 10 am Explore Iconic Sights of Bangalore in 6 hours From ₹7,999 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ 1:30 pm Bengaluru Half-Day Tour by Car with Local Expert From ₹8,500 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Fri, 11 am All You Knead is Love: Master Indian Breads From ₹4,500 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Sun, 7:30 am A Cultural Walk Through Basavanagudi From ₹1,350 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Fri, 6 am Photograph KR Market's flowers at dawn From ₹1,980 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Fri, 10 am Eat in bangalore like a local foodie From ₹1,500 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Sat, 12 am Have A Mesmerizing Evening with Indian Spices From ₹4,999 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Fri, 8 am Discover Bengaluru’s Hidden Gems with a local From ₹1,189 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Original Play in Katie McCabe's five-a-side tournament From ₹4,213 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Original Sharing or Private Boat Tour Miami Beach Coming soon | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Original Carve marble with a third-generation sculptor From ₹4,821 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Original Craft a Georgia peach with a pro glassblower From ₹7,753 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | ♡ Original Sip Vibe & Design A Vintage T-shirt Workshop From ₹5,999 / guest | route /experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Popular | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Beach | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Mountains | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Outdoors | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Things to do | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | Show more | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /experiences | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/03-tab-experiences.png |
| /services | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] All | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] Services | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] Account | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] Type of service Add service | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [header] Search | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Previous | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Next | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Creative Candid Photography by Abinash From ₹9,999 / group | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Timeless memories by Pawan From ₹12,000 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Artful family stories by Rajesh From ₹10,000 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Wedding and brand visuals by Manoj From ₹12,000 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Private Chef for Party by Chefkart From ₹599 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Bridal and party looks by Huda From ₹10,000 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Bridal and glam looks by Pramit From ₹6,400 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Event ready hairstyles by Huda From ₹5,000 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Bridal and party glam looks by Priya From ₹9,500 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Bridal and party hairstyle by The Ambassador Salon From ₹1,499 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Artistic party makeup by Hazel From ₹2,000 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Beautiful Makeup by Hazel From ₹1,700 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Mobility and movement training by Shane From ₹1,500 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Daily Yoga Classes in Mandrem, Goa From ₹500 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Hair Makeovers & Styling by Samrudhi Studio From ₹1,500 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | ♡ Photos for all occasions From ₹9,600 / guest | route /services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Popular | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Beach | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Mountains | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Outdoors | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Things to do | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | Show more | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/04-tab-services.png |
| /services | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/04-tab-services.png |
| / | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] All | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Services | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Account | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Who Add guests | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Search | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Previous destinations | disabled | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Next destinations | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Kuala Lumpur For the Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Osaka Vibrant nightlife | route /s/Osaka | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Kyoto Epic architecture | route /s/Kyoto | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Rome For a trip abroad | route /s/Rome | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Barcelona Prime beach spot | route /s/Barcelona | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Ho Chi Minh City Popular with nearby travellers | route /s/Ho%20Chi%20Minh%20City | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Shinjuku For a trip abroad | route /s/Shinjuku | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Previous | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Next | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Creative Candid Photography by Abinash From ₹9,999 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Timeless memories by Pawan From ₹12,000 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Artful family stories by Rajesh From ₹10,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Wedding and brand visuals by Manoj From ₹12,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Candid event moments by Manikantan From ₹3,200 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Stories by The Wedding Trix - TWT From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Popular | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Beach | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Mountains | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Outdoors | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Things to do | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | Show more | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/05-tab-all.png |
| / | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] All | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Services | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Account | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Who Add guests | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Search | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Nearby Find what’s around you | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Bengaluru, Karnataka For sights like Lalbagh Botanical Garden | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] North Goa, Goa Popular beach destination | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Mysore, Karnataka Great for a weekend getaway | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Puducherry, Puducherry For sights like Sri Aurobindo Ashram | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] South Goa, Goa For nature lovers | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Ooty, Tamil Nadu Great for a weekend getaway | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Madikeri, Karnataka Great for a weekend getaway | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Mangalore, Karnataka For its seaside allure | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Mumbai, Maharashtra For sights like Gateway of India | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Wayanad, Kerala Great for a weekend getaway | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Dubai, United Arab Emirates For its bustling nightlife | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Bangkok, Thailand For sights like Grand Palace | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Jaipur, Rajasthan For its palaces and bazaars | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Udaipur, Rajasthan For its lakes | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Manali, Himachal Pradesh Great for a weekend getaway | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Previous destinations | disabled | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Next destinations | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Kuala Lumpur For the Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Osaka Vibrant nightlife | route /s/Osaka | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Kyoto Epic architecture | route /s/Kyoto | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Rome For a trip abroad | route /s/Rome | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Barcelona Prime beach spot | route /s/Barcelona | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Ho Chi Minh City Popular with nearby travellers | route /s/Ho%20Chi%20Minh%20City | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Shinjuku For a trip abroad | route /s/Shinjuku | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Previous | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Next | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Creative Candid Photography by Abinash From ₹9,999 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Timeless memories by Pawan From ₹12,000 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Artful family stories by Rajesh From ₹10,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Wedding and brand visuals by Manoj From ₹12,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Candid event moments by Manikantan From ₹3,200 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Stories by The Wedding Trix - TWT From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Popular | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Beach | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Mountains | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Outdoors | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Things to do | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | Show more | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/06-home-where.png |
| / | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] All | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Services | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Account | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Who Add guests | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Search | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Dates | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Flexible | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Previous month | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Next month | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 1 | disabled | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 2 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 3 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 4 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 5 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 6 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 7 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 8 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 9 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 10 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 11 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 12 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 13 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 14 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 15 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 16 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 17 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 18 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 19 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 20 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 21 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 22 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 23 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 24 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 25 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 26 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 27 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 28 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 29 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 30 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] 31 | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] Exact dates | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] ± 1 day | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] ± 2 days | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] ± 3 days | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] ± 7 days | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [header] ± 14 days | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Previous destinations | disabled | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Next destinations | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Kuala Lumpur For the Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Osaka Vibrant nightlife | route /s/Osaka | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Kyoto Epic architecture | route /s/Kyoto | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Rome For a trip abroad | route /s/Rome | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Barcelona Prime beach spot | route /s/Barcelona | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Ho Chi Minh City Popular with nearby travellers | route /s/Ho%20Chi%20Minh%20City | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Shinjuku For a trip abroad | route /s/Shinjuku | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Previous | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Next | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Creative Candid Photography by Abinash From ₹9,999 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Timeless memories by Pawan From ₹12,000 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Artful family stories by Rajesh From ₹10,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Wedding and brand visuals by Manoj From ₹12,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Candid event moments by Manikantan From ₹3,200 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Stories by The Wedding Trix - TWT From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Popular | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Beach | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Mountains | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Outdoors | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Things to do | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Show more | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/07-home-when.png |
| / | Flexible | same-page panel: stay length chips Weekend, Week, Month | docs/pixel-audit/screenshots/map/08-home-when-flexible.png |
| / | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] All | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Services | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Account | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Who Add guests | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Search | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Remove Adults | disabled | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Add Adults | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Remove Children | disabled | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Add Children | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Remove Infants | disabled | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Add Infants | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Remove Pets | disabled | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [header] Add Pets | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Previous destinations | disabled | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Next destinations | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Kuala Lumpur For the Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Osaka Vibrant nightlife | route /s/Osaka | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Kyoto Epic architecture | route /s/Kyoto | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Rome For a trip abroad | route /s/Rome | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Barcelona Prime beach spot | route /s/Barcelona | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Ho Chi Minh City Popular with nearby travellers | route /s/Ho%20Chi%20Minh%20City | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Shinjuku For a trip abroad | route /s/Shinjuku | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Previous | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Next | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Creative Candid Photography by Abinash From ₹9,999 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Timeless memories by Pawan From ₹12,000 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Artful family stories by Rajesh From ₹10,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Wedding and brand visuals by Manoj From ₹12,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Candid event moments by Manikantan From ₹3,200 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Stories by The Wedding Trix - TWT From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Popular | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Beach | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Mountains | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Outdoors | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Things to do | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Show more | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/09-home-who.png |
| / | Add Adults | stepper on the Who panel; adults count increases by 1 | docs/pixel-audit/screenshots/map/10-home-who-adult.png |
| / | Things to do | same-page tab: swaps the inspiration link grid | docs/pixel-audit/screenshots/map/11-home-inspiration.png |
| / | Next destinations | scrolls the destination rail on the same page | docs/pixel-audit/screenshots/map/13-home-rail.png |
| / | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] All | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Services | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Account | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Who 1 guest | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Search | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Anywhere Anytime 1 guest | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Previous destinations | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Next destinations | disabled | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Kuala Lumpur For the Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Osaka Vibrant nightlife | route /s/Osaka | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Kyoto Epic architecture | route /s/Kyoto | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Rome For a trip abroad | route /s/Rome | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Barcelona Prime beach spot | route /s/Barcelona | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Ho Chi Minh City Popular with nearby travellers | route /s/Ho%20Chi%20Minh%20City | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Shinjuku For a trip abroad | route /s/Shinjuku | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Previous | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Next | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Creative Candid Photography by Abinash From ₹9,999 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Timeless memories by Pawan From ₹12,000 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Artful family stories by Rajesh From ₹10,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Wedding and brand visuals by Manoj From ₹12,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Candid event moments by Manikantan From ₹3,200 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Stories by The Wedding Trix - TWT From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Popular | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Beach | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Mountains | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Outdoors | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Things to do | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Goa Cooking and beaches | route /experiences | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Jaipur Markets and forts | route /s/Jaipur | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Mumbai Food walks | route /s/Mumbai | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Bengaluru Cafes and parks | route /s/Bengaluru | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Manali River and snow | route /s/Manali | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Udaipur Boat and palaces | route /s/Udaipur | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Delhi Old and new city | route /s/Delhi | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Varanasi Morning boat ride | route /s/Varanasi | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Kochi Fort Kochi walks | route /s/Kochi | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Tokyo Neighbourhood food | route /s/Tokyo | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Bangkok Night markets | route /s/Bangkok | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | Paris Neighbourhood walks | route /s/Paris | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Close | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] English United States | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] English United Kingdom | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] हिन्दी भारत | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] ಕನ್ನಡ ಭಾರತ | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] मराठी भारत | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] English India | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] English Australia | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] English Canada | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] English Singapore | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Deutsch Deutschland | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Español España | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Español México | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Français France | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Italiano Italia | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] Português Brasil | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] 日本語 日本 | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] 한국어 대한민국 | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] 简体中文 中国 | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] العربية العالم | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [footer] ไทย ประเทศไทย | button on this page | docs/pixel-audit/screenshots/map/14-language-dialog.png |
| / | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] All | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Services | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Account | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Who 1 guest | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Search | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Anywhere Anytime 1 guest | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Previous destinations | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Next destinations | disabled | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Kuala Lumpur For the Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Osaka Vibrant nightlife | route /s/Osaka | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Kyoto Epic architecture | route /s/Kyoto | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Rome For a trip abroad | route /s/Rome | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Barcelona Prime beach spot | route /s/Barcelona | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Ho Chi Minh City Popular with nearby travellers | route /s/Ho%20Chi%20Minh%20City | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Shinjuku For a trip abroad | route /s/Shinjuku | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Previous | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Next | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Creative Candid Photography by Abinash From ₹9,999 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Timeless memories by Pawan From ₹12,000 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Artful family stories by Rajesh From ₹10,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Wedding and brand visuals by Manoj From ₹12,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Candid event moments by Manikantan From ₹3,200 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Stories by The Wedding Trix - TWT From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Popular | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Beach | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Mountains | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Outdoors | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Things to do | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Goa Cooking and beaches | route /experiences | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Jaipur Markets and forts | route /s/Jaipur | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Mumbai Food walks | route /s/Mumbai | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Bengaluru Cafes and parks | route /s/Bengaluru | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Manali River and snow | route /s/Manali | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Udaipur Boat and palaces | route /s/Udaipur | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Delhi Old and new city | route /s/Delhi | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Varanasi Morning boat ride | route /s/Varanasi | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Kochi Fort Kochi walks | route /s/Kochi | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Tokyo Neighbourhood food | route /s/Tokyo | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Bangkok Night markets | route /s/Bangkok | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | Paris Neighbourhood walks | route /s/Paris | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Close | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Indian rupee INR – ₹ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Australian dollar AUD – $ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Brazilian real BRL – R$ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Canadian dollar CAD – $ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Euro EUR – € | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Pound sterling GBP – £ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Japanese yen JPY – ¥ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Mexican peso MXN – $ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Singapore dollar SGD – $ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] US dollar USD – $ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] United Arab Emirates dirham AED – د.إ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [footer] Thai baht THB – ฿ | button on this page | docs/pixel-audit/screenshots/map/15-currency-dialog.png |
| / | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] All | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Services | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Account | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Trips | route /trips | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Wishlists | route /wishlists | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Messages | route /messages | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Switch to hosting | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Log in or sign up | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Who 1 guest | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Search | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Previous destinations | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Next destinations | disabled | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Kuala Lumpur For the Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Osaka Vibrant nightlife | route /s/Osaka | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Kyoto Epic architecture | route /s/Kyoto | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Rome For a trip abroad | route /s/Rome | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Barcelona Prime beach spot | route /s/Barcelona | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Ho Chi Minh City Popular with nearby travellers | route /s/Ho%20Chi%20Minh%20City | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Shinjuku For a trip abroad | route /s/Shinjuku | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Previous | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Next | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Creative Candid Photography by Abinash From ₹9,999 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Timeless memories by Pawan From ₹12,000 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Artful family stories by Rajesh From ₹10,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Wedding and brand visuals by Manoj From ₹12,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Candid event moments by Manikantan From ₹3,200 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Stories by The Wedding Trix - TWT From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Popular | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Beach | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Mountains | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Outdoors | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Things to do | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Goa Cooking and beaches | route /experiences | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Jaipur Markets and forts | route /s/Jaipur | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Mumbai Food walks | route /s/Mumbai | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Bengaluru Cafes and parks | route /s/Bengaluru | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Manali River and snow | route /s/Manali | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Udaipur Boat and palaces | route /s/Udaipur | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Delhi Old and new city | route /s/Delhi | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Varanasi Morning boat ride | route /s/Varanasi | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Kochi Fort Kochi walks | route /s/Kochi | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Tokyo Neighbourhood food | route /s/Tokyo | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Bangkok Night markets | route /s/Bangkok | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | Paris Neighbourhood walks | route /s/Paris | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/16-account-menu.png |
| / | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] All | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] Services | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] Account | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] Who 1 guest | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [header] Search | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Previous destinations | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Next destinations | disabled | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Kuala Lumpur For the Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Osaka Vibrant nightlife | route /s/Osaka | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Kyoto Epic architecture | route /s/Kyoto | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Rome For a trip abroad | route /s/Rome | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Barcelona Prime beach spot | route /s/Barcelona | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Ho Chi Minh City Popular with nearby travellers | route /s/Ho%20Chi%20Minh%20City | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Shinjuku For a trip abroad | route /s/Shinjuku | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Previous | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Next | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Creative Candid Photography by Abinash From ₹9,999 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Timeless memories by Pawan From ₹12,000 / group · ★ 5.0 | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Artful family stories by Rajesh From ₹10,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Wedding and brand visuals by Manoj From ₹12,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Candid event moments by Manikantan From ₹3,200 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Stories by The Wedding Trix - TWT From ₹8,000 / group | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Popular | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Beach | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Mountains | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Outdoors | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Things to do | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Goa Cooking and beaches | route /experiences | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Jaipur Markets and forts | route /s/Jaipur | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Mumbai Food walks | route /s/Mumbai | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Bengaluru Cafes and parks | route /s/Bengaluru | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Manali River and snow | route /s/Manali | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Udaipur Boat and palaces | route /s/Udaipur | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Delhi Old and new city | route /s/Delhi | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Varanasi Morning boat ride | route /s/Varanasi | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Kochi Fort Kochi walks | route /s/Kochi | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Tokyo Neighbourhood food | route /s/Tokyo | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Bangkok Night markets | route /s/Bangkok | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | Paris Neighbourhood walks | route /s/Paris | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [dialog] Close | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [dialog] Continue | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [dialog] Continue with Google | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | [dialog] Continue with Apple | button on this page | docs/pixel-audit/screenshots/map/17-auth-modal.png |
| / | auth modal | CLICK FAILED: locator.click: Error: strict mode violation: getByRole('button', { name: 'Continue' }) resolved to 3 elements: |  |
| / | http://localhost:3000/homes | CLICK FAILED: page.goto: Timeout 45000ms exceeded. |  |
| /experiences | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] All | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] Services | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] Account | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] Who Add guests | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [header] Search | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Previous | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Next | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 2:15 pm Experience Offbeat Bangalore with a GenZ From ₹1,450 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 6 pm Night Walk through Malleshwaram From ₹1,450 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 4:45 pm Hidden Flavours of Bangalore: Food & Market From ₹1,899 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 3:30 pm Experience Satsang & Art of Living Int'l Center From ₹1,899 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 1 pm Taste Bengaluru's iconic 5 AM biryani From ₹2,999 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 9 pm Eat through VV Puram Food Street at night From ₹2,899 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 9:30 am Tour Halasuru's colonial history with an architect From ₹4,250 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 8:30 am Explore Bangalore's architecture with an architect From ₹3,950 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 12 am Explore rare trees and birds in Lalbagh From ₹1,750 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 9:45 am Walk Old Bengaluru from temple to filter coffee From ₹2,499 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 10 am Explore Iconic Sights of Bangalore in 6 hours From ₹7,999 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ 1:30 pm Bengaluru Half-Day Tour by Car with Local Expert From ₹8,500 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Fri, 11 am All You Knead is Love: Master Indian Breads From ₹4,500 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Sun, 7:30 am A Cultural Walk Through Basavanagudi From ₹1,350 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Fri, 6 am Photograph KR Market's flowers at dawn From ₹1,980 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Fri, 10 am Eat in bangalore like a local foodie From ₹1,500 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Sat, 12 am Have A Mesmerizing Evening with Indian Spices From ₹4,999 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Fri, 8 am Discover Bengaluru’s Hidden Gems with a local From ₹1,189 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Original Play in Katie McCabe's five-a-side tournament From ₹4,213 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Original Sharing or Private Boat Tour Miami Beach Coming soon | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Original Carve marble with a third-generation sculptor From ₹4,821 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Original Craft a Georgia peach with a pro glassblower From ₹7,753 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | ♡ Original Sip Vibe & Design A Vintage T-shirt Workshop From ₹5,999 / guest | route /experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Popular | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Beach | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Mountains | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Outdoors | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Things to do | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | Show more | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/21-experiences.png |
| /experiences | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/21-experiences.png |
| /services | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] All | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Services | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Account | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Type of service Add service | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Search | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Previous | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Next | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Creative Candid Photography by Abinash From ₹9,999 / group | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Timeless memories by Pawan From ₹12,000 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Artful family stories by Rajesh From ₹10,000 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Wedding and brand visuals by Manoj From ₹12,000 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Private Chef for Party by Chefkart From ₹599 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Bridal and party looks by Huda From ₹10,000 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Bridal and glam looks by Pramit From ₹6,400 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Event ready hairstyles by Huda From ₹5,000 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Bridal and party glam looks by Priya From ₹9,500 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Bridal and party hairstyle by The Ambassador Salon From ₹1,499 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Artistic party makeup by Hazel From ₹2,000 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Beautiful Makeup by Hazel From ₹1,700 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Mobility and movement training by Shane From ₹1,500 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Daily Yoga Classes in Mandrem, Goa From ₹500 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Hair Makeovers & Styling by Samrudhi Studio From ₹1,500 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | ♡ Photos for all occasions From ₹9,600 / guest | route /services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Popular | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Beach | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Mountains | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Outdoors | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Things to do | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/22-services.png |
| /services | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/22-services.png |
| /services | Show more | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/22-services.png |
| /services | [header] Airbnb home | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] All | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Homes | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Experiences | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Services | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Account | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Where | text field on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] When Add dates | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Type of service Add service | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Search | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Photography | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Chefs | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Massage | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Prepared meals | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Training | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Make-up | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Hair | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Spa treatments | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [header] Catering | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Photography | route /services?service=Photography | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Chefs | route /services?service=Chefs | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Training | route /services?service=Training | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Make-up | route /services?service=Make-up | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Hair | route /services?service=Hair | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Previous | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Next | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Creative Candid Photography by Abinash From ₹9,999 / group | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Timeless memories by Pawan From ₹12,000 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Artful family stories by Rajesh From ₹10,000 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Wedding and brand visuals by Manoj From ₹12,000 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Thoughtful portraits and stories by Shashank From ₹8,000 / group | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Documentary style visuals by Gangadhar From ₹11,111 / group | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Private Chef for Party by Chefkart From ₹599 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Bridal and party looks by Huda From ₹10,000 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Bridal and glam looks by Pramit From ₹6,400 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Event ready hairstyles by Huda From ₹5,000 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Bridal and party glam looks by Priya From ₹9,500 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Bridal and party hairstyle by The Ambassador Salon From ₹1,499 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Artistic party makeup by Hazel From ₹2,000 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Beautiful Makeup by Hazel From ₹1,700 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Mobility and movement training by Shane From ₹1,500 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Daily Yoga Classes in Mandrem, Goa From ₹500 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Hair Makeovers & Styling by Samrudhi Studio From ₹1,500 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | ♡ Photos for all occasions From ₹9,600 / guest | route /services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Popular | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Arts & culture | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Beach | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Mountains | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Outdoors | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Things to do | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Goa Beach stays | route /s/Goa | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Jaipur Haveli homes | route /s/Jaipur | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Manali Mountain cabins | route /s/Manali | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Udaipur Lake views | route /s/Udaipur | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Mumbai City flats | route /s/Mumbai | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Bengaluru Neighbourhood stays | route /s/Bengaluru | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Dubai Prime beach spot | route /s/Dubai | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Bangkok Vibrant nightlife | route /s/Bangkok | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Kuala Lumpur Petronas Towers | route /s/Kuala%20Lumpur | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Paris Epic architecture | route /s/Paris | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Tokyo World-class dining | route /s/Tokyo | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | London World-class dining | route /s/London | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | Show more | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/23-services-type.png |
| /services | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/23-services-type.png |
| /s/goa | [header] Airbnb home | route / | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [header] goa | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [header] Any week | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [header] Add guests | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [header] Search | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [header] Filters | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [header] Account | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🏖️ Beach | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🛖 Cabins | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🏙️ Iconic cities | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🌄 Amazing views | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🏛️ Mansions | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🌴 Tropical | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🌾 Countryside | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🌊 Lakefront | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🛋️ Design | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | 🏰 Historical homes | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Apartment in Anjuna, Goa ★ 4.70 Sea-breeze apartment steps from Anjuna beach 2 bedrooms · 2 beds · 2 bathrooms ₹9,700 for 2 nights | route /rooms/anjuna-sea-breeze-apartment | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Save | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Previous photo | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Next photo | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Villa in Candolim, Goa ★ 4.80 Candolim villa with private plunge pool 3 bedrooms · 4 beds · 3 bathrooms ₹1,84,000 for 2 nights | route /rooms/candolim-pool-villa | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Calangute, North Goa ★ 4.80 Flat in Calangute 1 bedrooms · 2 beds · 1 bathrooms ₹10,420 for 2 nights | route /rooms/north-goa-88f23ed2-136e-435b-a086-f219eeda43b6 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Superhost ‹ › Flat in Calangute, North Goa ★ 4.80 Flat in Calangute 1 bedrooms · 2 beds · 1 bathrooms ₹9,700 for 2 nights | route /rooms/north-goa-1286013f-cbca-434e-8821-b64d3b54d712 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite ‹ › Home in Arpora, North Goa ★ 4.80 Home in Arpora 1 bedrooms · 2 beds · 1 bathrooms ₹18,200 for 2 nights | route /rooms/north-goa-2f6e1f7c-8810-4028-84c6-19bdab032c70 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Apartment in Goa, North Goa ★ 4.80 Apartment in Goa 1 bedrooms · 2 beds · 1 bathrooms ₹10,410 for 2 nights | route /rooms/north-goa-f7ad4bb5-89f4-44bf-843a-b3e0ce53d604 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Home in Parra, North Goa ★ 4.80 Home in Parra 1 bedrooms · 2 beds · 1 bathrooms ₹15,000 for 2 nights | route /rooms/north-goa-79854294-166d-4665-9f25-a633b1cb6564 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Goa, North Goa ★ 4.80 Flat in Goa 1 bedrooms · 2 beds · 1 bathrooms ₹18,822 for 2 nights | route /rooms/north-goa-ae4647cb-5c7d-4355-87f7-40d7593e20cb | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite ‹ › Flat in North Goa, North Goa ★ 4.80 Flat in North Goa 1 bedrooms · 2 beds · 1 bathrooms ₹13,000 for 2 nights | route /rooms/north-goa-680feb6c-1ade-4609-84d2-5baac634d6e0 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Superhost ‹ › Apartment in Candolim, North Goa ★ 4.80 Apartment in Candolim 1 bedrooms · 2 beds · 1 bathrooms ₹14,500 for 2 nights | route /rooms/north-goa-9d82e864-0506-440b-b233-9e15c3428bd6 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Apartment in Benaulim, South Goa ★ 4.80 Apartment in Benaulim 1 bedrooms · 2 beds · 1 bathrooms ₹12,762 for 2 nights | route /rooms/south-goa-c0488336-d6a5-4182-852d-4f2fd045e009 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Dabolim, South Goa ★ 4.80 Flat in Dabolim 1 bedrooms · 2 beds · 1 bathrooms ₹7,500 for 2 nights | route /rooms/south-goa-89267f47-0375-4f50-b40d-75732d0da85b | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite ‹ › Apartment in Dabolim, South Goa ★ 4.80 Apartment in Dabolim 1 bedrooms · 2 beds · 1 bathrooms ₹9,800 for 2 nights | route /rooms/south-goa-c84d17f3-94e1-49d9-bfbc-762776091c38 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Home in South Goa, South Goa ★ 4.80 Home in South Goa 1 bedrooms · 2 beds · 1 bathrooms ₹12,544 for 2 nights | route /rooms/south-goa-569eee7e-ecee-46f5-b099-9f243bcfd8e5 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Superhost ‹ › Flat in Majorda, South Goa ★ 4.80 Flat in Majorda 1 bedrooms · 2 beds · 1 bathrooms ₹3,936 for 2 nights | route /rooms/south-goa-4cfaf38a-9263-4378-b85a-1d929e97e64c | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Varca, South Goa ★ 4.80 Flat in Varca 1 bedrooms · 2 beds · 1 bathrooms ₹6,916 for 2 nights | route /rooms/south-goa-1be34720-1090-4c7c-b528-1ceb150bdddc | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite ‹ › Apartment in Dabolim, South Goa ★ 4.80 Apartment in Dabolim 1 bedrooms · 2 beds · 1 bathrooms ₹11,800 for 2 nights | route /rooms/south-goa-5be155dd-dc34-4471-96d3-884c7adcea3c | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Varca, South Goa ★ 4.80 Flat in Varca 1 bedrooms · 2 beds · 1 bathrooms ₹11,380 for 2 nights | route /rooms/south-goa-29358890-bc43-42fa-a37d-8298b72d3a3f | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹4,850 | route /rooms/anjuna-sea-breeze-apartment | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹92,000 | route /rooms/candolim-pool-villa | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹5,210 | route /rooms/north-goa-88f23ed2-136e-435b-a086-f219eeda43b6 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹4,850 | route /rooms/north-goa-1286013f-cbca-434e-8821-b64d3b54d712 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹9,100 | route /rooms/north-goa-2f6e1f7c-8810-4028-84c6-19bdab032c70 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹5,205 | route /rooms/north-goa-f7ad4bb5-89f4-44bf-843a-b3e0ce53d604 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹7,500 | route /rooms/north-goa-79854294-166d-4665-9f25-a633b1cb6564 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹9,411 | route /rooms/north-goa-ae4647cb-5c7d-4355-87f7-40d7593e20cb | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹6,500 | route /rooms/north-goa-680feb6c-1ade-4609-84d2-5baac634d6e0 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹7,250 | route /rooms/north-goa-9d82e864-0506-440b-b233-9e15c3428bd6 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹6,381 | route /rooms/south-goa-c0488336-d6a5-4182-852d-4f2fd045e009 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹3,750 | route /rooms/south-goa-89267f47-0375-4f50-b40d-75732d0da85b | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹4,900 | route /rooms/south-goa-c84d17f3-94e1-49d9-bfbc-762776091c38 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹6,272 | route /rooms/south-goa-569eee7e-ecee-46f5-b099-9f243bcfd8e5 | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹1,968 | route /rooms/south-goa-4cfaf38a-9263-4378-b85a-1d929e97e64c | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹3,458 | route /rooms/south-goa-1be34720-1090-4c7c-b528-1ceb150bdddc | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹5,900 | route /rooms/south-goa-5be155dd-dc34-4471-96d3-884c7adcea3c | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | ₹5,690 | route /rooms/south-goa-29358890-bc43-42fa-a37d-8298b72d3a3f | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Zoom in | link # | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | Zoom out | link # | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | OpenStreetMap | external, not followed: https://www.openstreetmap.org/copyright | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/24-search-goa.png |
| /s/goa | category chip 🏖️ Beach | route /s/goa | docs/pixel-audit/screenshots/map/25-search-category.png |
| /s/goa | [header] Airbnb home | route / | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] goa | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] Any week | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] Add guests | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] Search | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] Filters | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] Account | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🏖️ Beach | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🛖 Cabins | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🏙️ Iconic cities | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🌄 Amazing views | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🏛️ Mansions | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🌴 Tropical | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🌾 Countryside | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🌊 Lakefront | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🛋️ Design | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | 🏰 Historical homes | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Apartment in Anjuna, Goa ★ 4.70 Sea-breeze apartment steps from Anjuna beach 2 bedrooms · 2 beds · 2 bathrooms ₹9,700 for 2 nights | route /rooms/anjuna-sea-breeze-apartment | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Save | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Previous photo | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Next photo | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Villa in Candolim, Goa ★ 4.80 Candolim villa with private plunge pool 3 bedrooms · 4 beds · 3 bathrooms ₹1,84,000 for 2 nights | route /rooms/candolim-pool-villa | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Calangute, North Goa ★ 4.80 Flat in Calangute 1 bedrooms · 2 beds · 1 bathrooms ₹10,420 for 2 nights | route /rooms/north-goa-88f23ed2-136e-435b-a086-f219eeda43b6 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Superhost ‹ › Flat in Calangute, North Goa ★ 4.80 Flat in Calangute 1 bedrooms · 2 beds · 1 bathrooms ₹9,700 for 2 nights | route /rooms/north-goa-1286013f-cbca-434e-8821-b64d3b54d712 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite ‹ › Home in Arpora, North Goa ★ 4.80 Home in Arpora 1 bedrooms · 2 beds · 1 bathrooms ₹18,200 for 2 nights | route /rooms/north-goa-2f6e1f7c-8810-4028-84c6-19bdab032c70 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Apartment in Goa, North Goa ★ 4.80 Apartment in Goa 1 bedrooms · 2 beds · 1 bathrooms ₹10,410 for 2 nights | route /rooms/north-goa-f7ad4bb5-89f4-44bf-843a-b3e0ce53d604 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Home in Parra, North Goa ★ 4.80 Home in Parra 1 bedrooms · 2 beds · 1 bathrooms ₹15,000 for 2 nights | route /rooms/north-goa-79854294-166d-4665-9f25-a633b1cb6564 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Goa, North Goa ★ 4.80 Flat in Goa 1 bedrooms · 2 beds · 1 bathrooms ₹18,822 for 2 nights | route /rooms/north-goa-ae4647cb-5c7d-4355-87f7-40d7593e20cb | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite ‹ › Flat in North Goa, North Goa ★ 4.80 Flat in North Goa 1 bedrooms · 2 beds · 1 bathrooms ₹13,000 for 2 nights | route /rooms/north-goa-680feb6c-1ade-4609-84d2-5baac634d6e0 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Superhost ‹ › Apartment in Candolim, North Goa ★ 4.80 Apartment in Candolim 1 bedrooms · 2 beds · 1 bathrooms ₹14,500 for 2 nights | route /rooms/north-goa-9d82e864-0506-440b-b233-9e15c3428bd6 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Apartment in Benaulim, South Goa ★ 4.80 Apartment in Benaulim 1 bedrooms · 2 beds · 1 bathrooms ₹12,762 for 2 nights | route /rooms/south-goa-c0488336-d6a5-4182-852d-4f2fd045e009 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Dabolim, South Goa ★ 4.80 Flat in Dabolim 1 bedrooms · 2 beds · 1 bathrooms ₹7,500 for 2 nights | route /rooms/south-goa-89267f47-0375-4f50-b40d-75732d0da85b | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite ‹ › Apartment in Dabolim, South Goa ★ 4.80 Apartment in Dabolim 1 bedrooms · 2 beds · 1 bathrooms ₹9,800 for 2 nights | route /rooms/south-goa-c84d17f3-94e1-49d9-bfbc-762776091c38 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Home in South Goa, South Goa ★ 4.80 Home in South Goa 1 bedrooms · 2 beds · 1 bathrooms ₹12,544 for 2 nights | route /rooms/south-goa-569eee7e-ecee-46f5-b099-9f243bcfd8e5 | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Superhost ‹ › Flat in Majorda, South Goa ★ 4.80 Flat in Majorda 1 bedrooms · 2 beds · 1 bathrooms ₹3,936 for 2 nights | route /rooms/south-goa-4cfaf38a-9263-4378-b85a-1d929e97e64c | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Varca, South Goa ★ 4.80 Flat in Varca 1 bedrooms · 2 beds · 1 bathrooms ₹6,916 for 2 nights | route /rooms/south-goa-1be34720-1090-4c7c-b528-1ceb150bdddc | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite ‹ › Apartment in Dabolim, South Goa ★ 4.80 Apartment in Dabolim 1 bedrooms · 2 beds · 1 bathrooms ₹11,800 for 2 nights | route /rooms/south-goa-5be155dd-dc34-4471-96d3-884c7adcea3c | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Varca, South Goa ★ 4.80 Flat in Varca 1 bedrooms · 2 beds · 1 bathrooms ₹11,380 for 2 nights | route /rooms/south-goa-29358890-bc43-42fa-a37d-8298b72d3a3f | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] Close | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Washing machine | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Kitchen | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Free parking | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Pool | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Any type | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Room | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Entire home | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Trip price | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Nightly price | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Decrease Bedrooms | disabled | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Increase Bedrooms | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Decrease Beds | disabled | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Increase Beds | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Decrease Bathrooms | disabled | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Increase Bathrooms | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Instant Book | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Allows pets | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Guest favourite The most loved homes on Airbnb | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Luxe Luxury homes with elevated design | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [dialog] Property type ⌄ | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Clear all | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Show places | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/26-filters.png |
| /s/goa | [header] Airbnb home | route / | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [header] goa | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [header] Any week | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [header] Add guests | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [header] Search | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [header] Filters | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [header] Account | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🏖️ Beach | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🛖 Cabins | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🏙️ Iconic cities | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🌄 Amazing views | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🏛️ Mansions | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🌴 Tropical | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🌾 Countryside | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🌊 Lakefront | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🛋️ Design | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | 🏰 Historical homes | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Apartment in Anjuna, Goa ★ 4.70 Sea-breeze apartment steps from Anjuna beach 2 bedrooms · 2 beds · 2 bathrooms ₹9,700 for 2 nights | route /rooms/anjuna-sea-breeze-apartment | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Save | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Previous photo | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Next photo | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Villa in Candolim, Goa ★ 4.80 Candolim villa with private plunge pool 3 bedrooms · 4 beds · 3 bathrooms ₹1,84,000 for 2 nights | route /rooms/candolim-pool-villa | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Calangute, North Goa ★ 4.80 Flat in Calangute 1 bedrooms · 2 beds · 1 bathrooms ₹10,420 for 2 nights | route /rooms/north-goa-88f23ed2-136e-435b-a086-f219eeda43b6 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Superhost ‹ › Flat in Calangute, North Goa ★ 4.80 Flat in Calangute 1 bedrooms · 2 beds · 1 bathrooms ₹9,700 for 2 nights | route /rooms/north-goa-1286013f-cbca-434e-8821-b64d3b54d712 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite ‹ › Home in Arpora, North Goa ★ 4.80 Home in Arpora 1 bedrooms · 2 beds · 1 bathrooms ₹18,200 for 2 nights | route /rooms/north-goa-2f6e1f7c-8810-4028-84c6-19bdab032c70 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Apartment in Goa, North Goa ★ 4.80 Apartment in Goa 1 bedrooms · 2 beds · 1 bathrooms ₹10,410 for 2 nights | route /rooms/north-goa-f7ad4bb5-89f4-44bf-843a-b3e0ce53d604 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Home in Parra, North Goa ★ 4.80 Home in Parra 1 bedrooms · 2 beds · 1 bathrooms ₹15,000 for 2 nights | route /rooms/north-goa-79854294-166d-4665-9f25-a633b1cb6564 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Goa, North Goa ★ 4.80 Flat in Goa 1 bedrooms · 2 beds · 1 bathrooms ₹18,822 for 2 nights | route /rooms/north-goa-ae4647cb-5c7d-4355-87f7-40d7593e20cb | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite ‹ › Flat in North Goa, North Goa ★ 4.80 Flat in North Goa 1 bedrooms · 2 beds · 1 bathrooms ₹13,000 for 2 nights | route /rooms/north-goa-680feb6c-1ade-4609-84d2-5baac634d6e0 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Superhost ‹ › Apartment in Candolim, North Goa ★ 4.80 Apartment in Candolim 1 bedrooms · 2 beds · 1 bathrooms ₹14,500 for 2 nights | route /rooms/north-goa-9d82e864-0506-440b-b233-9e15c3428bd6 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Apartment in Benaulim, South Goa ★ 4.80 Apartment in Benaulim 1 bedrooms · 2 beds · 1 bathrooms ₹12,762 for 2 nights | route /rooms/south-goa-c0488336-d6a5-4182-852d-4f2fd045e009 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Dabolim, South Goa ★ 4.80 Flat in Dabolim 1 bedrooms · 2 beds · 1 bathrooms ₹7,500 for 2 nights | route /rooms/south-goa-89267f47-0375-4f50-b40d-75732d0da85b | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite ‹ › Apartment in Dabolim, South Goa ★ 4.80 Apartment in Dabolim 1 bedrooms · 2 beds · 1 bathrooms ₹9,800 for 2 nights | route /rooms/south-goa-c84d17f3-94e1-49d9-bfbc-762776091c38 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Home in South Goa, South Goa ★ 4.80 Home in South Goa 1 bedrooms · 2 beds · 1 bathrooms ₹12,544 for 2 nights | route /rooms/south-goa-569eee7e-ecee-46f5-b099-9f243bcfd8e5 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Superhost ‹ › Flat in Majorda, South Goa ★ 4.80 Flat in Majorda 1 bedrooms · 2 beds · 1 bathrooms ₹3,936 for 2 nights | route /rooms/south-goa-4cfaf38a-9263-4378-b85a-1d929e97e64c | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Varca, South Goa ★ 4.80 Flat in Varca 1 bedrooms · 2 beds · 1 bathrooms ₹6,916 for 2 nights | route /rooms/south-goa-1be34720-1090-4c7c-b528-1ceb150bdddc | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite ‹ › Apartment in Dabolim, South Goa ★ 4.80 Apartment in Dabolim 1 bedrooms · 2 beds · 1 bathrooms ₹11,800 for 2 nights | route /rooms/south-goa-5be155dd-dc34-4471-96d3-884c7adcea3c | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Guest favourite Superhost ‹ › Flat in Varca, South Goa ★ 4.80 Flat in Varca 1 bedrooms · 2 beds · 1 bathrooms ₹11,380 for 2 nights | route /rooms/south-goa-29358890-bc43-42fa-a37d-8298b72d3a3f | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹4,850 | route /rooms/anjuna-sea-breeze-apartment | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹92,000 | route /rooms/candolim-pool-villa | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹5,210 | route /rooms/north-goa-88f23ed2-136e-435b-a086-f219eeda43b6 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹4,850 | route /rooms/north-goa-1286013f-cbca-434e-8821-b64d3b54d712 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹9,100 | route /rooms/north-goa-2f6e1f7c-8810-4028-84c6-19bdab032c70 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹5,205 | route /rooms/north-goa-f7ad4bb5-89f4-44bf-843a-b3e0ce53d604 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹7,500 | route /rooms/north-goa-79854294-166d-4665-9f25-a633b1cb6564 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹9,411 | route /rooms/north-goa-ae4647cb-5c7d-4355-87f7-40d7593e20cb | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹6,500 | route /rooms/north-goa-680feb6c-1ade-4609-84d2-5baac634d6e0 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹7,250 | route /rooms/north-goa-9d82e864-0506-440b-b233-9e15c3428bd6 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹6,381 | route /rooms/south-goa-c0488336-d6a5-4182-852d-4f2fd045e009 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹3,750 | route /rooms/south-goa-89267f47-0375-4f50-b40d-75732d0da85b | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹4,900 | route /rooms/south-goa-c84d17f3-94e1-49d9-bfbc-762776091c38 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹6,272 | route /rooms/south-goa-569eee7e-ecee-46f5-b099-9f243bcfd8e5 | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹1,968 | route /rooms/south-goa-4cfaf38a-9263-4378-b85a-1d929e97e64c | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹3,458 | route /rooms/south-goa-1be34720-1090-4c7c-b528-1ceb150bdddc | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹5,900 | route /rooms/south-goa-5be155dd-dc34-4471-96d3-884c7adcea3c | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | ₹5,690 | route /rooms/south-goa-29358890-bc43-42fa-a37d-8298b72d3a3f | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Zoom in | link # | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | Zoom out | link # | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | OpenStreetMap | external, not followed: https://www.openstreetmap.org/copyright | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/27-listing.png |
| /s/goa | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/27-listing.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Airbnb home | route / | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Anywhere | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Any week | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Add guests | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Search | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Account | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Share | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Save | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Show all photos | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Previous month | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 1 | disabled | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 2 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 3 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 4 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 5 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 6 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 7 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 8 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 9 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 10 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 11 | disabled | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 12 | disabled | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 13 | disabled | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 14 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 15 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 16 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 17 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 18 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 19 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 20 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 21 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 22 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 23 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 24 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 25 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 26 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 27 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 28 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 29 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 30 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | 31 | disabled | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Next month | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Zoom in | link # | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Zoom out | link # | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | OpenStreetMap | external, not followed: https://www.openstreetmap.org/copyright | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Message host | route /messages | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Identity verification | route /account/identity | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Terms apply. | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Claim | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | CHECK-IN Add date | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | CHECKOUT Add date | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | GUESTS 1 guest | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Reserve | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | Report this listing | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [dialog] Close | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [dialog] Living room | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [dialog] Kitchen | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [dialog] Dining area | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [dialog] Bedroom 1 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [dialog] Bedroom 2 | button on this page | docs/pixel-audit/screenshots/map/28-photos.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Airbnb home | route / | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Anywhere | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Any week | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Add guests | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Search | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Become a host | route /host | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Account | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Share | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Save | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Show all photos | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Previous month | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 1 | disabled | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 2 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 3 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 4 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 5 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 6 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 7 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 8 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 9 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 10 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 11 | disabled | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 12 | disabled | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 13 | disabled | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 14 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 15 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 16 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 17 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 18 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 19 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 20 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 21 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 22 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 23 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 24 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 25 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 26 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 27 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 28 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 29 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 30 | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | 31 | disabled | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Next month | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Zoom in | link # | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Zoom out | link # | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | OpenStreetMap | external, not followed: https://www.openstreetmap.org/copyright | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Message host | route /messages | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Identity verification | route /account/identity | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Terms apply. | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Claim | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | CHECK-IN Add date | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | CHECKOUT Add date | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | GUESTS 1 guest | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Enter dates with the keyboard | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Clear dates | disabled | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Close | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Reserve | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Report this listing | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Help Centre | route /info/help-centre | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Get help with a safety issue | route /info/safety | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] AirCover | route /info/aircover | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Anti-discrimination | route /info/anti-discrimination | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Disability support | route /info/disability-support | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Cancellation options | route /info/cancellation | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Report neighbourhood concern | route /info/neighbourhood | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb your home | route /info/host-home | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb your hotel | route /info/host-hotel | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb your experience | route /info/host-experience | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb your service | route /info/host-service | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] AirCover for Hosts | route /info/aircover-hosts | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Hosting resources | route /info/hosting-resources | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Community Centre | route /info/community | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Hosting responsibly | route /info/hosting-responsibly | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Join a free hosting class | route /info/hosting-class | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Find a co-host | route /info/co-host | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Refer a host | route /info/refer-host | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] 2026 Summer Release | route /info/summer-release | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Newsroom | route /info/newsroom | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Careers | route /info/careers | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Investors | route /info/investors | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Refer a friend to try experiences | route /info/refer-experiences | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Refer a friend to try services | route /info/refer-services | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Airbnb.org emergency stays | route /info/emergency-stays | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Privacy | route /info/privacy | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Terms | route /info/terms | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Company details | route /info/company-details | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] English (IN) | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] ₹ INR | button on this page | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Navigate to Facebook | external, not followed: https://www.facebook.com/AirbnbIndia | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Navigate to Twitter | external, not followed: https://twitter.com/airbnb_in | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | [footer] Navigate to Instagram | external, not followed: https://instagram.com/airbnb | docs/pixel-audit/screenshots/map/30-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | listing /rooms/anjuna-sea-breeze-apartment | CLICK FAILED: locator.click: Error: strict mode violation: getByRole('button', { name: 'Next month' }) resolved to 2 elements: |  |
| /rooms/anjuna-sea-breeze-apartment | http://localhost:3000/wishlists | CLICK FAILED: page.goto: Timeout 45000ms exceeded. |  |
| /rooms/anjuna-sea-breeze-apartment | http://localhost:3000/trips | CLICK FAILED: page.goto: Timeout 45000ms exceeded. |  |
| /rooms/anjuna-sea-breeze-apartment | http://localhost:3000/messages | CLICK FAILED: page.goto: Timeout 45000ms exceeded. |  |
| /rooms/anjuna-sea-breeze-apartment | http://localhost:3000/host | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/host |  |
| chrome-error://chromewebdata/ | http://localhost:3000/account/identity | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/account/identity |  |
| chrome-error://chromewebdata/ | /info/help-centre | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/help-centre |  |
| chrome-error://chromewebdata/ | /info/safety | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/safety |  |
| chrome-error://chromewebdata/ | /info/aircover | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/aircover |  |
| chrome-error://chromewebdata/ | /info/anti-discrimination | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/anti-discrimination |  |
| chrome-error://chromewebdata/ | /info/disability-support | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/disability-support |  |
| chrome-error://chromewebdata/ | /info/cancellation | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/cancellation |  |
| chrome-error://chromewebdata/ | /info/neighbourhood | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/neighbourhood |  |
| chrome-error://chromewebdata/ | /info/host-home | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/host-home |  |
| chrome-error://chromewebdata/ | /info/host-hotel | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/host-hotel |  |
| chrome-error://chromewebdata/ | /info/host-experience | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/host-experience |  |
| chrome-error://chromewebdata/ | /info/host-service | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/host-service |  |
| chrome-error://chromewebdata/ | /info/aircover-hosts | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/aircover-hosts |  |
| chrome-error://chromewebdata/ | /info/hosting-resources | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/hosting-resources |  |
| chrome-error://chromewebdata/ | /info/community | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/community |  |
| chrome-error://chromewebdata/ | /info/hosting-responsibly | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/hosting-responsibly |  |
| chrome-error://chromewebdata/ | /info/hosting-class | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/hosting-class |  |
| chrome-error://chromewebdata/ | /info/co-host | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/co-host |  |
| chrome-error://chromewebdata/ | /info/refer-host | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/refer-host |  |
| chrome-error://chromewebdata/ | /info/summer-release | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/summer-release |  |
| chrome-error://chromewebdata/ | /info/newsroom | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/newsroom |  |
| chrome-error://chromewebdata/ | /info/careers | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/careers |  |
| chrome-error://chromewebdata/ | /info/investors | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/investors |  |
| chrome-error://chromewebdata/ | /info/refer-experiences | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/refer-experiences |  |
| chrome-error://chromewebdata/ | /info/refer-services | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/refer-services |  |
| chrome-error://chromewebdata/ | /info/emergency-stays | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/emergency-stays |  |
| chrome-error://chromewebdata/ | /info/privacy | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/privacy |  |
| chrome-error://chromewebdata/ | /info/terms | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/terms |  |
| chrome-error://chromewebdata/ | /info/company-details | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/company-details |  |
| chrome-error://chromewebdata/ | demo switch to hosting | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/ |  |
| chrome-error://chromewebdata/ | http://localhost:3000/host/today | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/host/today |  |
| chrome-error://chromewebdata/ | http://localhost:3000/host/calendar | CLICK FAILED: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/host/calendar |  |
| chrome-error://chromewebdata/ | switch back to traveling and log out | CLICK FAILED: locator.click: Timeout 20000ms exceeded. |  |

## Animations observed

- Home header on scroll: shell height 193px, about 90ms after wheel 97px, settled 97px. Search pill height, radius, shadow, and the round search button move over 0.45s (cubic-bezier 0.2, 0, 0, 1). Tab row opacity fades over 0.175s.
- Tab Homes: URL /homes. Header shell stayed 193px; search pill box 850x66 after 80ms. Tab switch is a state swap (history.pushState), not a full document navigation.
- Tab Experiences: URL /experiences. Header shell stayed 193px; search pill box 850x66 after 80ms. Tab switch is a state swap (history.pushState), not a full document navigation.
- Tab Services: URL /services. Header shell stayed 193px; search pill box 850x66 after 80ms. Tab switch is a state swap (history.pushState), not a full document navigation.
- Tab All: URL /. Header shell stayed 193px; search pill box 850x66 after 80ms. Tab switch is a state swap (history.pushState), not a full document navigation.
- Destination rail Next: first card x 42 to -226 after 400ms (horizontal scroll of the rail).

## Dead or failed controls

| Control | Error |
| --- | --- |
| auth modal | locator.click: Error: strict mode violation: getByRole('button', { name: 'Continue' }) resolved to 3 elements: |
| http://localhost:3000/homes | page.goto: Timeout 45000ms exceeded. |
| listing /rooms/anjuna-sea-breeze-apartment | locator.click: Error: strict mode violation: getByRole('button', { name: 'Next month' }) resolved to 2 elements: |
| http://localhost:3000/wishlists | page.goto: Timeout 45000ms exceeded. |
| http://localhost:3000/trips | page.goto: Timeout 45000ms exceeded. |
| http://localhost:3000/messages | page.goto: Timeout 45000ms exceeded. |
| http://localhost:3000/host | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/host |
| http://localhost:3000/account/identity | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/account/identity |
| /info/help-centre | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/help-centre |
| /info/safety | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/safety |
| /info/aircover | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/aircover |
| /info/anti-discrimination | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/anti-discrimination |
| /info/disability-support | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/disability-support |
| /info/cancellation | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/cancellation |
| /info/neighbourhood | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/neighbourhood |
| /info/host-home | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/host-home |
| /info/host-hotel | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/host-hotel |
| /info/host-experience | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/host-experience |
| /info/host-service | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/host-service |
| /info/aircover-hosts | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/aircover-hosts |
| /info/hosting-resources | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/hosting-resources |
| /info/community | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/community |
| /info/hosting-responsibly | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/hosting-responsibly |
| /info/hosting-class | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/hosting-class |
| /info/co-host | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/co-host |
| /info/refer-host | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/refer-host |
| /info/summer-release | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/summer-release |
| /info/newsroom | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/newsroom |
| /info/careers | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/careers |
| /info/investors | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/investors |
| /info/refer-experiences | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/refer-experiences |
| /info/refer-services | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/refer-services |
| /info/emergency-stays | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/emergency-stays |
| /info/privacy | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/privacy |
| /info/terms | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/terms |
| /info/company-details | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/info/company-details |
| demo switch to hosting | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/ |
| http://localhost:3000/host/today | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/host/today |
| http://localhost:3000/host/calendar | page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://localhost:3000/host/calendar |
| switch back to traveling and log out | locator.click: Timeout 20000ms exceeded. |

## Second pass

| URL | Heading | Screenshot | Notes |
| --- | --- | --- | --- |
| /rooms/anjuna-sea-breeze-apartment |  | docs/pixel-audit/screenshots/map/27b-listing.png | listing top |
| /homes |  | docs/pixel-audit/screenshots/map/20-homes.png | HTTP 500 |
| /wishlists |  | docs/pixel-audit/screenshots/map/34-wishlists.png | HTTP 500 |
| /trips |  | docs/pixel-audit/screenshots/map/35-trips.png | HTTP 500 |
| /messages |  | docs/pixel-audit/screenshots/map/36-messages.png | HTTP 500 |
| /host |  | docs/pixel-audit/screenshots/map/37-host-gate.png | HTTP 500 |
| /account/identity |  | docs/pixel-audit/screenshots/map/38-identity.png | HTTP 500 |
| /host | Listings | docs/pixel-audit/screenshots/map/67-host-dashboard.png | Priya demo host |
| /host/today | Today | docs/pixel-audit/screenshots/map/68-host-today.png | host today |
| /host/calendar | Calendar | docs/pixel-audit/screenshots/map/69-host-calendar.png | host calendar |

| Page | Control | Result | Screenshot |
| --- | --- | --- | --- |
| /rooms/anjuna-sea-breeze-apartment | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/27b-listing.png |
| /rooms/anjuna-sea-breeze-apartment | listing panels | CLICK FAILED: locator.click: Timeout 12000ms exceeded. |  |
| /homes | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/20-homes.png |
| /wishlists | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/34-wishlists.png |
| /trips | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/35-trips.png |
| /messages | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/36-messages.png |
| /host | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/37-host-gate.png |
| /account/identity | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/38-identity.png |
| / | auth role step | CLICK FAILED: locator.click: Timeout 12000ms exceeded. |  |
| /host | [header] Airbnb home | route / | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | [header] Today | route /host/today | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | [header] Calendar | route /host/calendar | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | [header] Listings | route /host | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | [header] Messages | route /messages | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | [header] Account | button on this page | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Create listing | button on this page | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/anjuna-sea-breeze-apartment | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Edit | button on this page | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Delete | button on this page | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/candolim-pool-villa | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/bengaluru-whitefield-garden-home | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/mysore-7b16a8a8-a091-494f-86fd-4085486f8de2 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/mysore-0f96476b-8283-4c41-ac55-5c7ace48fe99 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/madikeri-954f6b4e-a2ae-4723-8ae1-ba910a427252 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/madikeri-8a6f9d18-ae8b-4ffc-a404-8f445aa78eef | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/mangalore-eca9488b-c6af-4cd5-b649-fedfa1bd3cb8 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/mangalore-899eff6d-cb23-4f39-894c-4db47b305754 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/north-goa-88f23ed2-136e-435b-a086-f219eeda43b6 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/north-goa-79854294-166d-4665-9f25-a633b1cb6564 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/wayanad-c6d487e0-19b7-4722-b80d-b047c9cc1a7b | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/wayanad-a5c78d50-ec18-4b8e-abe4-55f0be47db57 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/south-goa-c0488336-d6a5-4182-852d-4f2fd045e009 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/south-goa-4cfaf38a-9263-4378-b85a-1d929e97e64c | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/ooty-13ce6702-21da-4dac-8401-3f42ef9453b5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/ooty-a221f1c7-8f0a-4379-b27c-8778d50426b5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/mumbai-7f1e644e-70e3-4cd0-b8bb-5ac3468231df | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/mumbai-0ce47ec9-d79c-4b38-b9ef-fa5556c8d797 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/dubai-bb4b22b5-62ab-4cbd-9837-7f3ad1b75d85 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/dubai-b0698fe7-1a50-4249-94b2-2e05d06f3117 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/puducherry-ee19dfdf-6a65-4e64-9c92-9192198534e3 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/puducherry-d5294d0e-dc2d-4d55-9a32-0df8d4f90eb8 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/bangkok-bangkok-1 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/bangkok-bangkok-5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/kuala-lumpur-kuala-lumpur-1 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/kuala-lumpur-kuala-lumpur-5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/paris-paris-1 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/paris-paris-5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/tokyo-tokyo-1 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/tokyo-tokyo-5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/osaka-osaka-1 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/osaka-osaka-5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/kyoto-kyoto-1 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/kyoto-kyoto-5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/london-london-1 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/london-london-5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/rome-rome-1 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/rome-rome-5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/barcelona-barcelona-1 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/barcelona-barcelona-5 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/ho-chi-minh-city-ho-chi-minh-city-3 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/ho-chi-minh-city-ho-chi-minh-city-7 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/shinjuku-shinjuku-3 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/shinjuku-shinjuku-7 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/jaipur-jaipur-3 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/jaipur-jaipur-7 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/manali-manali-3 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/manali-manali-7 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/udaipur-udaipur-3 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/udaipur-udaipur-7 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/bengaluru-bengaluru-3 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | Open public page | route /rooms/bengaluru-bengaluru-7 | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| / | Switch to hosting | local demo, no password. Route /host | docs/pixel-audit/screenshots/map/67-host-dashboard.png |
| /host/today | [header] Airbnb home | route / | docs/pixel-audit/screenshots/map/68-host-today.png |
| /host/today | [header] Today | route /host/today | docs/pixel-audit/screenshots/map/68-host-today.png |
| /host/today | [header] Calendar | route /host/calendar | docs/pixel-audit/screenshots/map/68-host-today.png |
| /host/today | [header] Listings | route /host | docs/pixel-audit/screenshots/map/68-host-today.png |
| /host/today | [header] Messages | route /messages | docs/pixel-audit/screenshots/map/68-host-today.png |
| /host/today | [header] Account | button on this page | docs/pixel-audit/screenshots/map/68-host-today.png |
| /host/today | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/68-host-today.png |
| /host/today | Sea-breeze apartment steps from Anjuna beach | route /rooms/anjuna-sea-breeze-apartment | docs/pixel-audit/screenshots/map/68-host-today.png |
| /host/today | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/68-host-today.png |
| /host/calendar | [header] Airbnb home | route / | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | [header] Today | route /host/today | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | [header] Calendar | route /host/calendar | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | [header] Listings | route /host | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | [header] Messages | route /messages | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | [header] Account | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | [header] Main navigation menu | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | Previous month | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | Next month | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 1 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 2 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 3 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 4 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 5 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 6 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 7 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 8 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 9 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 10 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 11 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 12 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 13 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 14 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 15 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 16 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 17 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 18 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 19 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 20 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 21 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 22 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 23 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 24 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 25 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 26 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 27 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 28 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 29 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 30 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | 31 | button on this page | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | [footer] Support, Hosting, Airbnb, Privacy, Terms, Company details, language, currency, social | same footer as /. Social links are external and were not followed. | docs/pixel-audit/screenshots/map/69-host-calendar.png |
| /host/calendar | Switch to traveling | local demo Ananya Shah. Route /host/calendar | docs/pixel-audit/screenshots/map/70-host-menu.png |

## Second-pass failures

| Control | Error |
| --- | --- |
| listing panels | locator.click: Timeout 12000ms exceeded. |
| auth role step | locator.click: Timeout 12000ms exceeded. |


## Third pass

| URL | Heading | Screenshot | Notes |
| --- | --- | --- | --- |
| /rooms/anjuna-sea-breeze-apartment | This page couldn’t load | docs/pixel-audit/screenshots/map/27b-listing.png | listing |
| /homes | Guest favourite homes in North Goa › | docs/pixel-audit/screenshots/map/20-homes.png | page |
| /wishlists | Wishlists | docs/pixel-audit/screenshots/map/34-wishlists.png | page |
| /trips | Trips | docs/pixel-audit/screenshots/map/35-trips.png | page |
| /host | Hosting | docs/pixel-audit/screenshots/map/37-host-gate.png | page |
| /account/identity | Verify your identity | docs/pixel-audit/screenshots/map/38-identity.png | page |
| /info/help-centre | Help Centre | docs/pixel-audit/screenshots/map/39-info-help-centre.png | info |
| /info/safety | Get help with a safety issue | docs/pixel-audit/screenshots/map/40-info-safety.png | info |
| /info/aircover | AirCover | docs/pixel-audit/screenshots/map/41-info-aircover.png | info |
| /info/anti-discrimination | Anti-discrimination | docs/pixel-audit/screenshots/map/42-info-anti-discrimination.png | info |
| /info/disability-support | Disability support | docs/pixel-audit/screenshots/map/43-info-disability-support.png | info |
| /info/cancellation | Cancellation options | docs/pixel-audit/screenshots/map/44-info-cancellation.png | info |
| /info/neighbourhood | Report neighbourhood concern | docs/pixel-audit/screenshots/map/45-info-neighbourhood.png | info |
| /info/host-home | Airbnb your home | docs/pixel-audit/screenshots/map/46-info-host-home.png | info |
| /info/host-hotel | Airbnb your hotel | docs/pixel-audit/screenshots/map/47-info-host-hotel.png | info |
| /info/host-experience | Airbnb your experience | docs/pixel-audit/screenshots/map/48-info-host-experience.png | info |
| /info/host-service | Airbnb your service | docs/pixel-audit/screenshots/map/49-info-host-service.png | info |
| /info/aircover-hosts | AirCover for Hosts | docs/pixel-audit/screenshots/map/50-info-aircover-hosts.png | info |
| /info/hosting-resources | Hosting resources | docs/pixel-audit/screenshots/map/51-info-hosting-resources.png | info |
| /info/community | Community Centre | docs/pixel-audit/screenshots/map/52-info-community.png | info |
| /info/hosting-responsibly | Hosting responsibly | docs/pixel-audit/screenshots/map/53-info-hosting-responsibly.png | info |
| /info/hosting-class | Join a free hosting class | docs/pixel-audit/screenshots/map/54-info-hosting-class.png | info |
| /info/co-host | Find a co-host | docs/pixel-audit/screenshots/map/55-info-co-host.png | info |
| /info/refer-host | Refer a host | docs/pixel-audit/screenshots/map/56-info-refer-host.png | info |
| /info/summer-release | 2026 Summer Release | docs/pixel-audit/screenshots/map/57-info-summer-release.png | info |
| /info/newsroom | Newsroom | docs/pixel-audit/screenshots/map/58-info-newsroom.png | info |
| /info/careers |  | docs/pixel-audit/screenshots/map/59-info-careers.png | info |
| /info/investors |  | docs/pixel-audit/screenshots/map/60-info-investors.png | info |
| /info/refer-experiences |  | docs/pixel-audit/screenshots/map/61-info-refer-experiences.png | info |
| /info/refer-services |  | docs/pixel-audit/screenshots/map/62-info-refer-services.png | info |
| /info/emergency-stays | Airbnb.org emergency stays | docs/pixel-audit/screenshots/map/63-info-emergency-stays.png | info |
| /info/privacy | Privacy | docs/pixel-audit/screenshots/map/64-info-privacy.png | info |
| /info/terms | Terms | docs/pixel-audit/screenshots/map/65-info-terms.png | info |
| /info/company-details | Company details | docs/pixel-audit/screenshots/map/66-info-company-details.png | info |

| Page | Control | Result | Screenshot |
| --- | --- | --- | --- |
| /rooms/anjuna-sea-breeze-apartment | listing | CLICK FAILED: locator.click: Timeout 5000ms exceeded. |  |
| /homes | Previous | button on this page | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | Next | button on this page | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | Guest favourite ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | Guest favourite ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | Guest favourite ♡ Flat in Assagao ₹16,025 for 2 nights · ★ 4.89 | route /s/Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | Guest favourite ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | Guest favourite ♡ Flat in Calangute ₹8,410 for 2 nights · ★ 4.99 | route /s/Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | Guest favourite ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | Guest favourite ♡ Flat in Candolim ₹14,382 for 2 nights · ★ 4.81 | route /s/Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Villa in Mysore ₹10,400 for 2 nights · ★ 4.97 | route /s/Mysore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Mysore ₹15,577 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Mysore ₹11,670 for 2 nights · ★ 4.96 | route /s/Mysore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Mysore ₹5,360 for 2 nights · ★ 4.89 | route /s/Mysore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Kuvempu Nagar ₹12,900 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Mysore ₹7,350 for 2 nights · ★ 5.0 | route /s/Mysore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Mysore ₹9,558 for 2 nights · ★ 4.93 | route /s/Mysore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Mysore ₹9,200 for 2 nights · ★ 4.88 | route /s/Mysore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/Mysore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Farm stay in Cherambane ₹1,808 for 2 nights · ★ 4.9 | route /s/Madikeri | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Madikeri ₹10,400 for 2 nights · ★ 4.92 | route /s/Madikeri | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Madikeri ₹21,560 for 2 nights · ★ 4.88 | route /s/Madikeri | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Madikeri ₹7,800 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Bungalow in Gonikoppal ₹11,600 for 2 nights · ★ 4.87 | route /s/Madikeri | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Kodagu ₹17,218 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Farm stay in Kushalnagar ₹8,700 for 2 nights · ★ 5.0 | route /s/Madikeri | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Madikeri ₹4,230 for 2 nights · ★ 4.82 | route /s/Madikeri | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/Madikeri | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Surathkal ₹44,000 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Apartment in Mangalore ₹8,840 for 2 nights · ★ 4.98 | route /s/Mangalore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Tiny home in Mangalore ₹4,900 for 2 nights · ★ 4.85 | route /s/Mangalore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Mangalore ₹10,000 for 2 nights · ★ 4.93 | route /s/Mangalore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Mangalore ₹6,580 for 2 nights · ★ 4.88 | route /s/Mangalore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Mangalore ₹6,658 for 2 nights · ★ 4.94 | route /s/Mangalore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Room in Mangalore ₹7,254 for 2 nights · ★ 5.0 | route /s/Mangalore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Mangalore ₹13,776 for 2 nights · ★ 4.86 | route /s/Mangalore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/Mangalore | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Calangute ₹10,420 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Calangute ₹9,700 for 2 nights · ★ 4.88 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Arpora ₹18,200 for 2 nights · ★ 4.9 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Apartment in Goa ₹10,410 for 2 nights · ★ 4.96 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Parra ₹15,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Goa ₹18,822 for 2 nights · ★ 4.93 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in North Goa ₹13,000 for 2 nights · ★ 5.0 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Apartment in Candolim ₹14,500 for 2 nights · ★ 4.87 | route /s/North%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/North%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Room in Cherukattoor ₹7,800 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Vayittiri ₹6,080 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Tower in Kalpetta ₹29,700 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Farm stay in Thavinhal ₹9,005 for 2 nights · ★ 4.89 | route /s/Wayanad | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Cabin in Irulam ₹16,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Irulam ₹15,000 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Vayittiri ₹6,770 for 2 nights · ★ 4.86 | route /s/Wayanad | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Chundale ₹8,524 for 2 nights · ★ 5.0 | route /s/Wayanad | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/Wayanad | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Apartment in Benaulim ₹12,763 for 2 nights · ★ 4.92 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Dabolim ₹7,500 for 2 nights · ★ 4.93 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Apartment in Dabolim ₹9,800 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in South Goa ₹12,544 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Majorda ₹3,936 for 2 nights · ★ 4.83 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Varca ₹6,917 for 2 nights · ★ 4.97 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Apartment in Dabolim ₹11,800 for 2 nights · ★ 4.98 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Varca ₹11,381 for 2 nights · ★ 5.0 | route /s/South%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/South%20Goa | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Iduhatty ₹17,360 for 2 nights · ★ 4.78 | route /s/Ooty | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Cottage in Ooty ₹23,876 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Villa in The Nilgiris ₹22,020 for 2 nights · ★ 4.82 | route /s/Ooty | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Villa in Ooty ₹27,895 for 2 nights · ★ 4.97 | route /s/Ooty | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Cottage in Ooty ₹26,402 for 2 nights · ★ 4.84 | route /s/Ooty | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Adikaratti ₹16,063 for 2 nights · ★ 5.0 | route /s/Ooty | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Cottage in Ooty ₹17,655 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Ooty ₹21,250 for 2 nights · ★ 4.86 | route /s/Ooty | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/Ooty | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Andheri ₹21,878 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Bandra East ₹28,998 for 2 nights · ★ 4.94 | route /s/Mumbai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Versova ₹22,999 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Santacruz East ₹19,998 for 2 nights · ★ 4.92 | route /s/Mumbai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Versova ₹20,339 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Andheri ₹22,394 for 2 nights · ★ 5.0 | route /s/Mumbai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Bandra East ₹31,998 for 2 nights · ★ 4.95 | route /s/Mumbai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/Mumbai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Dubai ₹30,659 for 2 nights · ★ 4.77 | route /s/Dubai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Dubai ₹54,145 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Marsa Dubai ₹54,322 for 2 nights · ★ 4.95 | route /s/Dubai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Dubai ₹44,922 for 2 nights · ★ 5.0 | route /s/Dubai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Dubai ₹22,557 for 2 nights · ★ 4.83 | route /s/Dubai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Apartment in Dubai ₹47,074 for 2 nights · ★ 4.86 | route /s/Dubai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Dubai ₹13,093 for 2 nights · ★ 4.89 | route /s/Dubai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Dubai ₹45,234 for 2 nights · ★ 4.97 | route /s/Dubai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/Dubai | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Puducherry ₹11,482 for 2 nights · ★ 4.75 | route /s/Puducherry | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Room in Periyamudaliyar Chavadi ₹2,897 for 2 nights · ★ 4.85 | route /s/Puducherry | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Puducherry ₹29,330 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Puducherry ₹23,999 for 2 nights · ★ 4.92 | route /s/Puducherry | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Home in Periyamudaliyar Chavadi ₹5,780 for 2 nights · ★ 5.0 | route /s/Puducherry | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Puducherry ₹13,000 for 2 nights · ★ 4.94 | route /s/Puducherry | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Puducherry ₹6,600 for 2 nights · ★ 4.88 | route /s/Puducherry | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | ♡ Flat in Puducherry ₹13,189 for 2 nights · ★ 4.9 | route /s/Puducherry | docs/pixel-audit/screenshots/map/20-homes.png |
| /homes | See all | route /s/Puducherry | docs/pixel-audit/screenshots/map/20-homes.png |
| /wishlists | Start exploring | route / | docs/pixel-audit/screenshots/map/34-wishlists.png |
| /trips | View | route /rooms/anjuna-sea-breeze-apartment | docs/pixel-audit/screenshots/map/35-trips.png |
| /trips | http://localhost:3000/messages | CLICK FAILED: page.goto: net::ERR_ABORTED at http://localhost:3000/messages |  |
| /host | Switch to hosting | button on this page | docs/pixel-audit/screenshots/map/37-host-gate.png |
| /account/identity | Aadhaar Passport Driving licence | button on this page | docs/pixel-audit/screenshots/map/38-identity.png |
| /account/identity | Submit | disabled | docs/pixel-audit/screenshots/map/38-identity.png |
| / | auth | CLICK FAILED: locator.click: Timeout 4000ms exceeded. |  |

## Third-pass failures

| Control | Error |
| --- | --- |
| listing | locator.click: Timeout 5000ms exceeded. |
| http://localhost:3000/messages | page.goto: net::ERR_ABORTED at http://localhost:3000/messages |
| auth | locator.click: Timeout 4000ms exceeded. |

## Fourth pass

| Page | Control | Result | Screenshot |
| --- | --- | --- | --- |
| /messages | page | Messages | docs/pixel-audit/screenshots/map/36-messages.png |
| /messages | Explore homes | route / | docs/pixel-audit/screenshots/map/36-messages.png |
| /rooms/anjuna-sea-breeze-apartment | page | Sea-breeze apartment steps from Anjuna beach | docs/pixel-audit/screenshots/map/27b-listing.png |
| /rooms/anjuna-sea-breeze-apartment | Show all photos | photo tour | docs/pixel-audit/screenshots/map/28b-photos.png |
| /rooms/anjuna-sea-breeze-apartment | CHECK-IN | calendar popover | docs/pixel-audit/screenshots/map/30b-checkin.png |
| /rooms/anjuna-sea-breeze-apartment | Close | calendar closed | docs/pixel-audit/screenshots/map/30c-checkin-closed.png |
| /rooms/anjuna-sea-breeze-apartment | GUESTS | guest menu | docs/pixel-audit/screenshots/map/32-guests.png |
| /info/careers | page | Careers | docs/pixel-audit/screenshots/map/59-info-careers.png |
| /info/investors | page | Investors | docs/pixel-audit/screenshots/map/60-info-investors.png |
| /info/refer-experiences | page | Refer a friend to try experiences | docs/pixel-audit/screenshots/map/61-info-refer-experiences.png |
| /info/refer-services | page | Refer a friend to try services | docs/pixel-audit/screenshots/map/62-info-refer-services.png |
| / | Continue empty | Enter a phone number or email. | docs/pixel-audit/screenshots/map/18-auth-empty.png |
| / | Continue with Google | local role step: Continue as | docs/pixel-audit/screenshots/map/19-auth-role.png |

## Fourth-pass failures

None.
