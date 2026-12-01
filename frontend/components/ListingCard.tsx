"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ListingCard as ListingCardType } from "@/lib/types";
import { formatINR, formatRating, formatShortDateRange } from "@/lib/format";
import WishlistButton from "./WishlistButton";

type ListingCardProps = {
  listing: ListingCardType;
  checkIn?: string;
  checkOut?: string;
  nights?: number;
};

export default function ListingCard({
  listing,
  checkIn,
  checkOut,
  nights = 2,
}: ListingCardProps) {
  const photos = listing.photo_urls?.length ? listing.photo_urls : ["/placeholder-listing.svg"];
  const [idx, setIdx] = useState(0);
  const place = listing.location_area
    ? `${listing.location_area}, ${listing.location_city}`
    : listing.location_city;
  const total = listing.price_per_night * Math.max(1, nights);

  function prev(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setIdx((i) => (i - 1 + photos.length) % photos.length);
  }

  function next(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setIdx((i) => (i + 1) % photos.length);
  }

  return (
    <article className="listing-card">
      <Link href={`/rooms/${listing.slug}`} className="listing-card-link">
        <div className="listing-card-media">
          <Image
            src={photos[idx]}
            alt={`${listing.title} — photo ${idx + 1} of ${photos.length}`}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="listing-card-img"
            unoptimized
          />
          {listing.guest_favourite ? <span className="listing-badge">Guest favourite</span> : null}
          {listing.host?.is_superhost ? (
            <span className={`listing-badge superhost${listing.guest_favourite ? " below" : ""}`}>Superhost</span>
          ) : null}
          <WishlistButton listingId={listing.id} hint={listing.location_city} />
          {photos.length > 1 && (
            <>
              <button type="button" className="carousel-btn prev" aria-label="Previous photo" onClick={prev}>
                ‹
              </button>
              <button type="button" className="carousel-btn next" aria-label="Next photo" onClick={next}>
                ›
              </button>
              <div className="carousel-dots" aria-hidden="true">
                {photos.slice(0, 5).map((_, i) => (
                  <span key={i} className={i === idx % 5 ? "on" : ""} />
                ))}
              </div>
            </>
          )}
        </div>
        <div className="listing-card-body">
          <div className="listing-card-top">
            <h3 className="listing-card-type">
              {listing.property_type} in {place}
            </h3>
            <span className="listing-card-rating" aria-label={`${formatRating(listing.rating_avg)} out of 5 average rating, ${listing.review_count} reviews`}>
              ★ {formatRating(listing.rating_avg)}
              {listing.review_count > 0 ? ` (${listing.review_count})` : ""}
            </span>
          </div>
          <p className="listing-card-title">{listing.title}</p>
          <p className="listing-card-meta">
            {listing.bedrooms} bedrooms · {listing.beds} beds · {listing.bathrooms} bathrooms
          </p>
          {checkIn && checkOut && (
            <p className="listing-card-dates">{formatShortDateRange(checkIn, checkOut)}</p>
          )}
          <p className="listing-card-price">
            <strong>{formatINR(total)}</strong>
            <span> for {Math.max(1, nights)} nights</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
