export type FooterPage = {
  slug: string;
  title: string;
  group: "Support" | "Hosting" | "Airbnb" | "Legal";
  body: string;
};

export const FOOTER_PAGES: FooterPage[] = [
  { slug: "help-centre", title: "Help Centre", group: "Support", body: "Search common questions about bookings, payments, changes, and your account. This clone keeps the help topics on their own pages instead of sending every link to Messages." },
  { slug: "safety", title: "Get help with a safety issue", group: "Support", body: "If something feels unsafe during a stay, contact the host from the trip and use this page to record what happened. Urgent danger still belongs with local emergency services." },
  { slug: "aircover", title: "AirCover", group: "Support", body: "AirCover is the guest protection layer for a booked stay: rebooking help if a host cancels, and a path to report a listing that is not as described." },
  { slug: "anti-discrimination", title: "Anti-discrimination", group: "Support", body: "Hosts and guests are expected to treat each other without discrimination. A report from this page is kept with the trip it belongs to." },
  { slug: "disability-support", title: "Disability support", group: "Support", body: "Ask a host about step-free access, doorway width, and bathroom setup before you book. Listing details in this clone stay on the home page for that stay." },
  { slug: "cancellation", title: "Cancellation options", group: "Support", body: "Each stay uses the cancellation window shown on its booking card. Upcoming trips can be reviewed from Trips; a past stay is already complete." },
  { slug: "neighbourhood", title: "Report neighbourhood concern", group: "Support", body: "Use this page to note a concern about a party, noise, or a listing that does not fit the building. It does not message a host for you." },
  { slug: "host-home", title: "Airbnb your home", group: "Hosting", body: "List a whole place or a private room. The host tools for creating and editing a home are on the Listings page after you switch to hosting." },
  { slug: "host-hotel", title: "Airbnb your hotel", group: "Hosting", body: "Hotels and professional stays use the same listing form, with room type and amenities called out so guests can compare them with homes." },
  { slug: "host-experience", title: "Airbnb your experience", group: "Hosting", body: "Experiences are hosted activities with a time, a meeting point, and a price per guest. The Experiences tab on the homepage shows what guests see." },
  { slug: "host-service", title: "Airbnb your service", group: "Hosting", body: "Services are bookable help such as photography, chefs, and hair. Guests pick a type from the Services search, then browse the matching rail." },
  { slug: "aircover-hosts", title: "AirCover for Hosts", group: "Hosting", body: "Host protection covers damage reported after a stay. This page is the description; a claim is not filed from the demo booking flow." },
  { slug: "hosting-resources", title: "Hosting resources", group: "Hosting", body: "Pricing, photos, and house rules are edited on each listing. The calendar shows which nights are already booked." },
  { slug: "community", title: "Community Centre", group: "Hosting", body: "A place for hosts to compare how they welcome guests, handle cancellations, and write house rules. Nothing here is posted publicly." },
  { slug: "hosting-responsibly", title: "Hosting responsibly", group: "Hosting", body: "Follow local rules for short stays, building rules, and the guest count the home can actually sleep. Those limits are the ones on the listing." },
  { slug: "hosting-class", title: "Join a free hosting class", group: "Hosting", body: "A short walkthrough of creating a listing, setting a nightly price, and blocking dates. The live tools are under Today, Calendar, and Listings." },
  { slug: "co-host", title: "Find a co-host", group: "Hosting", body: "A co-host can answer guests and manage the calendar for a home you own. This demo keeps a single host on each listing." },
  { slug: "refer-host", title: "Refer a host", group: "Hosting", body: "Share the hosting signup with someone who wants to list a place. The host login in this clone signs in as the seeded host account." },
  { slug: "summer-release", title: "2026 Summer Release", group: "Airbnb", body: "The summer product notes for this clone: named wishlists, post-stay reviews, and the services search." },
  { slug: "newsroom", title: "Newsroom", group: "Airbnb", body: "Product notes for the India site stay here. This build uses rupees, English (IN), and the destinations shown on the homepage." },
  { slug: "careers", title: "Careers", group: "Airbnb", body: "Role descriptions would live here. This project is a study clone, so there is no application form." },
  { slug: "investors", title: "Investors", group: "Airbnb", body: "Public company information stays on this page inside the clone. It does not leave the site." },
  { slug: "refer-experiences", title: "Refer a friend to try experiences", group: "Airbnb", body: "Send a friend to the Experiences tab. The rails there are hosted activities in Bengaluru, with a time and a price per guest." },
  { slug: "refer-services", title: "Refer a friend to try services", group: "Airbnb", body: "Send a friend to Services. They can choose photography, chefs, training, make-up, or hair from the search field." },
  { slug: "emergency-stays", title: "Airbnb.org emergency stays", group: "Airbnb", body: "Emergency stays are temporary housing offered through the nonprofit side. This page records that the programme exists; booking still uses the normal stay flow." },
  { slug: "privacy", title: "Privacy", group: "Legal", body: "The demo stores your display name and theme in this browser only. Listing photos you upload as a host are saved on the local API. No payment details are collected." },
  { slug: "terms", title: "Terms", group: "Legal", body: "Bookings in this clone are simulated. A confirmed trip shows on Trips, and a review can be written only after checkout." },
  { slug: "company-details", title: "Company details", group: "Legal", body: "This is an independent study interface modelled on the public India homepage. It is not the Airbnb company site." },
];

export function footerPage(slug: string) {
  return FOOTER_PAGES.find((page) => page.slug === slug) ?? null;
}

export const LANGUAGES: { language: string; region: string }[] = [
  { language: "English", region: "United States" },
  { language: "English", region: "United Kingdom" },
  { language: "हिन्दी", region: "भारत" },
  { language: "ಕನ್ನಡ", region: "ಭಾರತ" },
  { language: "मराठी", region: "भारत" },
  { language: "English", region: "India" },
  { language: "English", region: "Australia" },
  { language: "English", region: "Canada" },
  { language: "English", region: "Singapore" },
  { language: "Deutsch", region: "Deutschland" },
  { language: "Español", region: "España" },
  { language: "Español", region: "México" },
  { language: "Français", region: "France" },
  { language: "Italiano", region: "Italia" },
  { language: "Português", region: "Brasil" },
  { language: "日本語", region: "日本" },
  { language: "한국어", region: "대한민국" },
  { language: "简体中文", region: "中国" },
  { language: "العربية", region: "العالم" },
  { language: "ไทย", region: "ประเทศไทย" },
];

export const CURRENCIES: { name: string; code: string; symbol: string }[] = [
  { name: "Indian rupee", code: "INR", symbol: "₹" },
  { name: "Australian dollar", code: "AUD", symbol: "$" },
  { name: "Brazilian real", code: "BRL", symbol: "R$" },
  { name: "Canadian dollar", code: "CAD", symbol: "$" },
  { name: "Euro", code: "EUR", symbol: "€" },
  { name: "Pound sterling", code: "GBP", symbol: "£" },
  { name: "Japanese yen", code: "JPY", symbol: "¥" },
  { name: "Mexican peso", code: "MXN", symbol: "$" },
  { name: "Singapore dollar", code: "SGD", symbol: "$" },
  { name: "US dollar", code: "USD", symbol: "$" },
  { name: "United Arab Emirates dirham", code: "AED", symbol: "د.إ" },
  { name: "Thai baht", code: "THB", symbol: "฿" },
];
