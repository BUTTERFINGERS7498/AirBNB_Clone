"use client";

import { useEffect, useState } from "react";
import { fetchAmenities, fetchListings } from "@/lib/api";
import type { Amenity } from "@/lib/types";

export type FiltersState = {
  min_price?: number;
  max_price?: number;
  property_type?: string;
  amenities?: string[];
  place?: "" | "room" | "entire";
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  guest_favourite?: boolean;
  luxe?: boolean;
};

type FiltersModalProps = {
  open: boolean;
  initial: FiltersState;
  location: string;
  nights: number;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  category?: string;
  onClose: () => void;
  onApply: (filters: FiltersState) => void;
};

const RECOMMENDED = [
  { label: "Washing machine", amenity: "Washer" },
  { label: "Kitchen", amenity: "Kitchen" },
  { label: "Free parking", amenity: "Free parking" },
  { label: "Pool", amenity: "Pool" },
];

const PROPERTY_TYPES = ["Apartment", "Flat", "Home", "Villa", "House", "Cottage", "Cabin", "Room", "Homestay", "Farm stay", "Loft"];

const AMENITY_FIRST = ["Wifi", "Air conditioning", "TV", "Gym", "Kitchen", "Free parking"];

export default function FiltersModal({
  open,
  initial,
  location,
  nights,
  checkIn,
  checkOut,
  guests,
  category,
  onClose,
  onApply,
}: FiltersModalProps) {
  const [minPrice, setMinPrice] = useState(initial.min_price?.toString() ?? "");
  const [maxPrice, setMaxPrice] = useState(initial.max_price?.toString() ?? "");
  const [priceMode, setPriceMode] = useState<"trip" | "nightly">("nightly");
  const [place, setPlace] = useState<"" | "room" | "entire">(initial.place ?? "");
  const [propertyType, setPropertyType] = useState(initial.property_type ?? "");
  const [selected, setSelected] = useState<string[]>(initial.amenities ?? []);
  const [bedrooms, setBedrooms] = useState(initial.bedrooms ?? 0);
  const [beds, setBeds] = useState(initial.beds ?? 0);
  const [bathrooms, setBathrooms] = useState(initial.bathrooms ?? 0);
  const [guestFavourite, setGuestFavourite] = useState(Boolean(initial.guest_favourite));
  const [luxe, setLuxe] = useState(Boolean(initial.luxe));
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [showMore, setShowMore] = useState(false);
  const [showTypes, setShowTypes] = useState(Boolean(initial.property_type));
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setMinPrice(initial.min_price?.toString() ?? "");
    setMaxPrice(initial.max_price?.toString() ?? "");
    setPlace(initial.place ?? "");
    setPropertyType(initial.property_type && initial.property_type !== "Luxe" ? initial.property_type : "");
    setSelected(initial.amenities ?? []);
    setBedrooms(initial.bedrooms ?? 0);
    setBeds(initial.beds ?? 0);
    setBathrooms(initial.bathrooms ?? 0);
    setGuestFavourite(Boolean(initial.guest_favourite));
    setLuxe(Boolean(initial.luxe));
  }, [open, initial]);

  useEffect(() => {
    if (!open) return;
    fetchAmenities().then(setAmenities).catch(() => setAmenities([]));
  }, [open]);

  const draft = currentFilters();

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      fetchListings({
        location,
        check_in: checkIn,
        check_out: checkOut,
        guests,
        page: 1,
        page_size: 1,
        min_price: draft.min_price,
        max_price: draft.max_price,
        property_type: draft.luxe ? "Luxe" : draft.property_type,
        amenities: draft.amenities?.join(","),
        place: draft.place || undefined,
        min_bedrooms: draft.bedrooms || undefined,
        min_beds: draft.beds || undefined,
        min_bathrooms: draft.bathrooms || undefined,
        guest_favourite: draft.guest_favourite,
        category,
      })
        .then((data) => {
          if (!cancelled) setCount(data.total);
        })
        .catch(() => {
          if (!cancelled) setCount(null);
        });
    }, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [open, location, nights, checkIn, checkOut, guests, category, minPrice, maxPrice, priceMode, place, propertyType, selected, bedrooms, beds, bathrooms, guestFavourite, luxe]);

  function currentFilters(): FiltersState {
    const nightsSafe = Math.max(1, nights);
    const rawMin = minPrice.trim() === "" ? undefined : Number(minPrice);
    const rawMax = maxPrice.trim() === "" ? undefined : Number(maxPrice);
    const toNightly = (value: number | undefined) => {
      if (value == null || Number.isNaN(value)) return undefined;
      return priceMode === "trip" ? Math.round(value / nightsSafe) : value;
    };
    return {
      min_price: toNightly(rawMin),
      max_price: toNightly(rawMax),
      property_type: propertyType || undefined,
      amenities: selected,
      place,
      bedrooms,
      beds,
      bathrooms,
      guest_favourite: guestFavourite || undefined,
      luxe: luxe || undefined,
    };
  }

  function toggleAmenity(name: string) {
    setSelected((prev) => (prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]));
  }

  if (!open) return null;

  const ordered = [
    ...AMENITY_FIRST.filter((name) => amenities.some((item) => item.name === name)),
    ...amenities.map((item) => item.name).filter((name) => !AMENITY_FIRST.includes(name)),
  ];
  const visibleAmenities = showMore ? ordered : ordered.slice(0, 6);
  const showLabel =
    count == null ? "Show places" : count === 0 ? "No places" : count > 1000 ? "Show 1,000+ places" : `Show ${count.toLocaleString("en-IN")} place${count === 1 ? "" : "s"}`;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="filters-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="filters-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="filters-head">
          <button type="button" className="filters-close" aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 32 32" width="16" height="16" aria-hidden="true">
              <path d="M6 6l20 20M26 6 6 26" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            </svg>
          </button>
          <h2 id="filters-title">Filters</h2>
        </header>

        <div className="filters-body">
          <section>
            <h3>Recommended for you</h3>
            <div className="filters-recommend">
              {RECOMMENDED.map((item) => (
                <button
                  key={item.amenity}
                  type="button"
                  className={`filters-tile ${selected.includes(item.amenity) ? "on" : ""}`}
                  onClick={() => toggleAmenity(item.amenity)}
                >
                  <AmenityMark name={item.amenity} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="filters-sub">Type of place</h3>
            <div className="filters-place" role="radiogroup" aria-label="Type of place">
              {([
                ["", "Any type"],
                ["room", "Room"],
                ["entire", "Entire home"],
              ] as const).map(([value, label]) => (
                <button
                  key={label}
                  type="button"
                  role="radio"
                  aria-checked={place === value}
                  className={place === value ? "on" : ""}
                  onClick={() => setPlace(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3>Price</h3>
            <div className="filters-price-mode">
              <button type="button" className={priceMode === "trip" ? "on" : ""} onClick={() => setPriceMode("trip")}>
                Trip price
              </button>
              <button type="button" className={priceMode === "nightly" ? "on" : ""} onClick={() => setPriceMode("nightly")}>
                Nightly price
              </button>
            </div>
            <div className="filters-price-fields">
              <label>
                Minimum
                <span>
                  <span aria-hidden="true">₹</span>
                  <input inputMode="numeric" value={minPrice} onChange={(event) => setMinPrice(event.target.value.replace(/[^\d]/g, ""))} />
                </span>
              </label>
              <label>
                Maximum
                <span>
                  <span aria-hidden="true">₹</span>
                  <input inputMode="numeric" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value.replace(/[^\d]/g, ""))} />
                </span>
              </label>
            </div>
          </section>

          <section>
            <h3>Rooms and beds</h3>
            <Stepper label="Bedrooms" value={bedrooms} onChange={setBedrooms} />
            <Stepper label="Beds" value={beds} onChange={setBeds} />
            <Stepper label="Bathrooms" value={bathrooms} onChange={setBathrooms} />
          </section>

          <section>
            <h3>Amenities</h3>
            <div className="filters-pills">
              {visibleAmenities.map((name) => (
                <button key={name} type="button" className={`filters-pill ${selected.includes(name) ? "on" : ""}`} onClick={() => toggleAmenity(name)}>
                  {name}
                </button>
              ))}
            </div>
            {ordered.length > 6 ? (
              <button type="button" className="filters-more" onClick={() => setShowMore((value) => !value)}>
                {showMore ? "Show less" : "Show more"}
              </button>
            ) : null}
          </section>

          <section>
            <h3>Booking options</h3>
            <div className="filters-pills">
              <button type="button" className="filters-pill">
                Instant Book
              </button>
              <button type="button" className={`filters-pill ${selected.includes("Pet friendly") ? "on" : ""}`} onClick={() => toggleAmenity("Pet friendly")}>
                Allows pets
              </button>
            </div>
          </section>

          <section>
            <h3>Standout stays</h3>
            <div className="filters-standout">
              <button type="button" className={guestFavourite ? "on" : ""} onClick={() => setGuestFavourite((value) => !value)}>
                <strong>Guest favourite</strong>
                <span>The most loved homes on Airbnb</span>
              </button>
              <button type="button" className={luxe ? "on" : ""} onClick={() => setLuxe((value) => !value)}>
                <strong>Luxe</strong>
                <span>Luxury homes with elevated design</span>
              </button>
            </div>
          </section>

          <section>
            <button type="button" className="filters-disclosure" aria-expanded={showTypes} onClick={() => setShowTypes((value) => !value)}>
              <h3>Property type</h3>
              <span aria-hidden="true">{showTypes ? "⌃" : "⌄"}</span>
            </button>
            {showTypes ? (
              <div className="filters-pills">
                {PROPERTY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`filters-pill ${propertyType === type ? "on" : ""}`}
                    onClick={() => setPropertyType((current) => (current === type ? "" : type))}
                  >
                    {type}
                  </button>
                ))}
              </div>
            ) : null}
          </section>
        </div>

        <footer className="filters-foot">
          <button
            type="button"
            className="filters-clear"
            onClick={() => {
              setMinPrice("");
              setMaxPrice("");
              setPlace("");
              setPropertyType("");
              setSelected([]);
              setBedrooms(0);
              setBeds(0);
              setBathrooms(0);
              setGuestFavourite(false);
              setLuxe(false);
            }}
          >
            Clear all
          </button>
          <button type="button" className="filters-show" onClick={() => onApply(currentFilters())}>
            {showLabel}
          </button>
        </footer>
      </div>
    </div>
  );
}

function Stepper({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <div className="filters-stepper">
      <span>{label}</span>
      <div>
        <button type="button" aria-label={`Decrease ${label}`} disabled={value === 0} onClick={() => onChange(Math.max(0, value - 1))}>
          −
        </button>
        <span>{value === 0 ? "Any" : value}</span>
        <button type="button" aria-label={`Increase ${label}`} onClick={() => onChange(value + 1)}>
          +
        </button>
      </div>
    </div>
  );
}

function AmenityMark({ name }: { name: string }) {
  const path =
    name === "Pool"
      ? "M4 14c2 2 4 2 6 0s4-2 6 0 4 2 6 0M4 18c2 2 4 2 6 0s4-2 6 0 4 2 6 0"
      : name === "Free parking"
        ? "M6 18V6h7a4 4 0 0 1 0 8H6"
        : name === "Washer"
          ? "M7 4h10v16H7zM9 8h6M12 16a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
          : "M5 10h14M7 10V8a5 5 0 0 1 10 0v2M6 10l1 12h10l1-12";
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path d={path} fill="none" stroke="#222" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
