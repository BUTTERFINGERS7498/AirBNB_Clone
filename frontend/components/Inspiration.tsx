"use client";

import Link from "next/link";
import { useState } from "react";

type Idea = { place: string; note: string; href: string };

const TABS: { id: string; label: string; items: Idea[] }[] = [
  {
    id: "popular",
    label: "Popular",
    items: [
      { place: "Goa", note: "Beach stays", href: "/s/Goa" },
      { place: "Jaipur", note: "Haveli homes", href: "/s/Jaipur" },
      { place: "Manali", note: "Mountain cabins", href: "/s/Manali" },
      { place: "Udaipur", note: "Lake views", href: "/s/Udaipur" },
      { place: "Mumbai", note: "City flats", href: "/s/Mumbai" },
      { place: "Bengaluru", note: "Neighbourhood stays", href: "/s/Bengaluru" },
      { place: "Dubai", note: "Prime beach spot", href: "/s/Dubai" },
      { place: "Bangkok", note: "Vibrant nightlife", href: "/s/Bangkok" },
      { place: "Kuala Lumpur", note: "Petronas Towers", href: "/s/Kuala%20Lumpur" },
      { place: "Paris", note: "Epic architecture", href: "/s/Paris" },
      { place: "Tokyo", note: "World-class dining", href: "/s/Tokyo" },
      { place: "London", note: "World-class dining", href: "/s/London" },
      { place: "Rome", note: "For a trip abroad", href: "/s/Rome" },
      { place: "Barcelona", note: "Prime beach spot", href: "/s/Barcelona" },
      { place: "Kyoto", note: "Epic architecture", href: "/s/Kyoto" },
      { place: "Osaka", note: "Vibrant nightlife", href: "/s/Osaka" },
      { place: "Delhi", note: "City breaks", href: "/s/Delhi" },
      { place: "Kochi", note: "Coastal stays", href: "/s/Kochi" },
    ],
  },
  {
    id: "arts",
    label: "Arts & culture",
    items: [
      { place: "Jaipur", note: "Palaces and havelis", href: "/s/Jaipur" },
      { place: "Udaipur", note: "Lake palaces", href: "/s/Udaipur" },
      { place: "Delhi", note: "Old city lanes", href: "/s/Delhi" },
      { place: "Agra", note: "Mughal architecture", href: "/s/Agra" },
      { place: "Varanasi", note: "Ghats and temples", href: "/s/Varanasi" },
      { place: "Kolkata", note: "Colonial streets", href: "/s/Kolkata" },
      { place: "Paris", note: "Museums and boulevards", href: "/s/Paris" },
      { place: "Rome", note: "Ancient streets", href: "/s/Rome" },
      { place: "Kyoto", note: "Temples and lanes", href: "/s/Kyoto" },
      { place: "London", note: "Galleries and parks", href: "/s/London" },
      { place: "Mumbai", note: "Art deco and film", href: "/s/Mumbai" },
      { place: "Bengaluru", note: "Galleries and cafes", href: "/s/Bengaluru" },
    ],
  },
  {
    id: "beach",
    label: "Beach",
    items: [
      { place: "Goa", note: "North and South beaches", href: "/s/Goa" },
      { place: "Mumbai", note: "Arabian Sea", href: "/s/Mumbai" },
      { place: "Pondicherry", note: "Promenade stays", href: "/s/Pondicherry" },
      { place: "Gokarna", note: "Quiet coves", href: "/s/Gokarna" },
      { place: "Varkala", note: "Cliff beaches", href: "/s/Varkala" },
      { place: "Andaman", note: "Island stays", href: "/s/Andaman" },
      { place: "Dubai", note: "Prime beach spot", href: "/s/Dubai" },
      { place: "Barcelona", note: "City beaches", href: "/s/Barcelona" },
      { place: "Phuket", note: "Andaman coast", href: "/s/Phuket" },
      { place: "Bali", note: "Rice fields and surf", href: "/s/Bali" },
      { place: "Kochi", note: "Backwaters nearby", href: "/s/Kochi" },
      { place: "Chennai", note: "Bay of Bengal", href: "/s/Chennai" },
    ],
  },
  {
    id: "mountains",
    label: "Mountains",
    items: [
      { place: "Manali", note: "Cedar forests", href: "/s/Manali" },
      { place: "Shimla", note: "Ridge walks", href: "/s/Shimla" },
      { place: "Mussoorie", note: "Hill station", href: "/s/Mussoorie" },
      { place: "Darjeeling", note: "Tea gardens", href: "/s/Darjeeling" },
      { place: "Leh", note: "High desert", href: "/s/Leh" },
      { place: "Gangtok", note: "Himalayan views", href: "/s/Gangtok" },
      { place: "Munnar", note: "Tea hills", href: "/s/Munnar" },
      { place: "Ooty", note: "Nilgiri hills", href: "/s/Ooty" },
      { place: "Nainital", note: "Lake and ridges", href: "/s/Nainital" },
      { place: "Rishikesh", note: "River valley", href: "/s/Rishikesh" },
      { place: "Coorg", note: "Coffee hills", href: "/s/Coorg" },
      { place: "Srinagar", note: "Valley stays", href: "/s/Srinagar" },
    ],
  },
  {
    id: "outdoors",
    label: "Outdoors",
    items: [
      { place: "Rishikesh", note: "River and trails", href: "/s/Rishikesh" },
      { place: "Coorg", note: "Plantation walks", href: "/s/Coorg" },
      { place: "Wayanad", note: "Forest stays", href: "/s/Wayanad" },
      { place: "Hampi", note: "Boulder landscape", href: "/s/Hampi" },
      { place: "Lonavala", note: "Weekend ghats", href: "/s/Lonavala" },
      { place: "Munnar", note: "Hill walks", href: "/s/Munnar" },
      { place: "Manali", note: "Valley trails", href: "/s/Manali" },
      { place: "Goa", note: "Beach and hinterland", href: "/s/Goa" },
      { place: "Udaipur", note: "Lakes and hills", href: "/s/Udaipur" },
      { place: "Spiti", note: "High villages", href: "/s/Spiti" },
      { place: "Andaman", note: "Reef and jungle", href: "/s/Andaman" },
      { place: "Ooty", note: "Lake circuit", href: "/s/Ooty" },
    ],
  },
  {
    id: "things",
    label: "Things to do",
    items: [
      { place: "Goa", note: "Cooking and beaches", href: "/experiences" },
      { place: "Jaipur", note: "Markets and forts", href: "/s/Jaipur" },
      { place: "Mumbai", note: "Food walks", href: "/s/Mumbai" },
      { place: "Bengaluru", note: "Cafes and parks", href: "/s/Bengaluru" },
      { place: "Manali", note: "River and snow", href: "/s/Manali" },
      { place: "Udaipur", note: "Boat and palaces", href: "/s/Udaipur" },
      { place: "Delhi", note: "Old and new city", href: "/s/Delhi" },
      { place: "Varanasi", note: "Morning boat ride", href: "/s/Varanasi" },
      { place: "Kochi", note: "Fort Kochi walks", href: "/s/Kochi" },
      { place: "Tokyo", note: "Neighbourhood food", href: "/s/Tokyo" },
      { place: "Bangkok", note: "Night markets", href: "/s/Bangkok" },
      { place: "Paris", note: "Neighbourhood walks", href: "/s/Paris" },
    ],
  },
];

export default function Inspiration() {
  const [tab, setTab] = useState(TABS[0].id);
  const [open, setOpen] = useState(false);
  const current = TABS.find((item) => item.id === tab) ?? TABS[0];
  const visible = open ? current.items : current.items.slice(0, 12);

  return (
    <section className="inspiration" aria-label="Inspiration for future getaways">
      <h2>Inspiration for future getaways</h2>
      <div className="inspiration-tabs" role="tablist">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === tab}
            className={item.id === tab ? "active" : undefined}
            onClick={() => {
              setTab(item.id);
              setOpen(false);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="inspiration-grid">
        {visible.map((item) => (
          <Link key={`${current.id}-${item.place}`} href={item.href}>
            <strong>{item.place}</strong>
            <span>{item.note}</span>
          </Link>
        ))}
      </div>
      {current.items.length > 12 ? (
        <button type="button" className="inspiration-more" onClick={() => setOpen((value) => !value)}>
          {open ? "Show less" : "Show more"}
        </button>
      ) : null}
    </section>
  );
}
