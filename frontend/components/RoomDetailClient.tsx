"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import BookingCard from "@/components/BookingCard";
import DatePicker from "@/components/DatePicker";
import PhotoGallery from "@/components/PhotoGallery";
import PlaceMap from "@/components/PlaceMap";
import WishlistButton from "@/components/WishlistButton";
import type { ListingDetail } from "@/lib/types";
import { formatRating } from "@/lib/format";
import { useToast } from "@/components/ToastProvider";

const RATING_LABELS: Record<string, string> = {
  cleanliness: "Cleanliness",
  accuracy: "Accuracy",
  checkin: "Check-in",
  communication: "Communication",
  location: "Location",
  value: "Value",
};

type RoomDetailClientProps = {
  listing: ListingDetail;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
};

export default function RoomDetailClient({
  listing,
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 1,
}: RoomDetailClientProps) {
  const { toast } = useToast();
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [showAmenities, setShowAmenities] = useState(false);
  const place = listing.location_area
    ? `${listing.location_area}, ${listing.location_city}`
    : `${listing.location_city}, ${listing.country}`;

  const shownAmenities = showAmenities ? listing.amenities : listing.amenities.slice(0, 10);
  const bedrooms = Math.max(listing.bedrooms, 1);
  const bedsEach = Math.max(1, Math.round(listing.beds / bedrooms));

  function share() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(
        () => toast("Link copied", "success"),
        () => toast("Could not copy link", "error"),
      );
    } else {
      toast(url || "Share unavailable", "info");
    }
  }

  return (
    <main className="room-page">
      <div className="room-title-row">
        <h1>{listing.title}</h1>
        <div className="room-actions">
          <button type="button" className="ghost-btn" onClick={share}>
            Share
          </button>
          <div style={{ position: "relative", width: 40, height: 40 }}>
            <WishlistButton listingId={listing.id} hint={listing.location_city} />
          </div>
        </div>
      </div>

      <PhotoGallery
        photos={listing.photo_urls}
        title={listing.title}
        bedrooms={listing.bedrooms}
        bathrooms={listing.bathrooms}
        amenities={listing.amenities.map((amenity) => amenity.name)}
        listingId={listing.id}
        saveHint={listing.location_city}
        onShare={share}
      />

      <div className="room-layout">
        <div>
          <h2>
            {listing.property_type} in {place}
          </h2>
          <p className="room-stats">
            {listing.max_guests} guests · {listing.bedrooms} bedrooms · {listing.beds} beds ·{" "}
            {listing.bathrooms} bathrooms
          </p>

          {(listing.guest_favourite || listing.rating_avg != null) && (
            <div className="guest-favourite-box">
              <div>
                <strong>{listing.guest_favourite ? "Guest favourite" : "Rated stays"}</strong>
                <p className="muted" style={{ margin: "4px 0 0" }}>
                  One of the most loved homes on Airbnb, according to guests
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 22, fontWeight: 700 }}>
                  {formatRating(listing.rating_avg)}
                </div>
                <div className="muted">{listing.review_count} reviews</div>
              </div>
            </div>
          )}

          <section className="room-section">
            <ul className="highlight-list">
              {listing.host.is_superhost ? (
                <li>
                  <strong>{listing.host.name.split(" ")[0]} is a Superhost</strong>
                  <p>Superhosts are experienced, highly rated hosts.</p>
                </li>
              ) : null}
              <li>
                <strong>Self check-in</strong>
                <p>Check yourself in with the lockbox.</p>
              </li>
              <li>
                <strong>{listing.location_area ? `In ${listing.location_area}` : `In ${listing.location_city}`}</strong>
                <p>Guests mention the location in their reviews.</p>
              </li>
            </ul>
          </section>

          <section className="room-section">
            <div className="review-author">
              {listing.host.avatar_url && (
                <Image
                  src={listing.host.avatar_url}
                  alt={listing.host.name}
                  width={48}
                  height={48}
                  unoptimized
                />
              )}
              <div>
                <strong>Hosted by {listing.host.name}</strong>
                <p className="muted" style={{ margin: 0 }}>
                  {listing.host.is_superhost ? "Superhost · " : ""}
                  {listing.host.years_hosting} years hosting
                </p>
              </div>
            </div>
          </section>

          <section className="room-section">
            <h2>About this place</h2>
            <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}>{listing.description}</p>
          </section>

          <section className="room-section">
            <h2>What this place offers</h2>
            <ul className="amenities-list">
              {shownAmenities.map((a) => (
                <li key={a.id}>{a.name}</li>
              ))}
            </ul>
            {listing.amenities.length > 10 ? (
              <button type="button" className="text-btn" onClick={() => setShowAmenities((open) => !open)}>
                {showAmenities ? "Show less" : `Show all ${listing.amenities.length} amenities`}
              </button>
            ) : null}
          </section>

          <section className="room-section">
            <h2>Where you&apos;ll sleep</h2>
            <div className="sleep-grid">
              {Array.from({ length: bedrooms }, (_, index) => (
                <article key={index} className="sleep-card">
                  <strong>Bedroom {index + 1}</strong>
                  <p>{bedsEach} {bedsEach === 1 ? "bed" : "beds"}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="room-section">
            <DatePicker
              listingId={listing.id}
              locationLabel={listing.location_city}
              checkIn={checkIn}
              checkOut={checkOut}
              onChange={(ci, co) => {
                setCheckIn(ci);
                setCheckOut(co);
              }}
            />
          </section>

          <section className="room-section">
            <h2>
              ★ {formatRating(listing.rating_avg)} · {listing.review_count} reviews
            </h2>
            {Object.keys(listing.rating_categories || {}).length > 0 && (
              <div className="amenities-list" style={{ marginBottom: 20 }}>
                {Object.entries(listing.rating_categories).map(([key, value]) => (
                  <div key={key}>
                    <strong>{RATING_LABELS[key] ?? key}</strong>: {value.toFixed(1)}
                  </div>
                ))}
              </div>
            )}
            <div className="reviews-grid">
              {listing.reviews.slice(0, 6).map((review) => (
                <article key={review.id} className="review-card">
                  <div className="review-author">
                    {review.author.avatar_url && (
                      <Image
                        src={review.author.avatar_url}
                        alt={review.author.name}
                        width={40}
                        height={40}
                        unoptimized
                      />
                    )}
                    <div>
                      <strong>{review.author.name}</strong>
                      <div className="muted">{new Date(review.created_at).toLocaleDateString("en-IN")}</div>
                    </div>
                  </div>
                  <p style={{ margin: 0 }}>{review.text}</p>
                </article>
              ))}
              {!listing.reviews.length && <p className="muted">No reviews yet.</p>}
            </div>
          </section>

          <section className="room-section">
            <h2>Where you&apos;ll be</h2>
            <p className="muted">The exact address is shared after you book.</p>
            <div className="room-map">
              <PlaceMap markers={[{ lat: listing.lat, lng: listing.lng, kind: "home" }]} />
            </div>
            <p>{place}, {listing.country}</p>
          </section>

          <section className="room-section">
            <h2>Meet your host</h2>
            <div className="meet-host">
              <div className="review-author">
                {listing.host.avatar_url ? (
                  <Image src={listing.host.avatar_url} alt="" width={64} height={64} unoptimized />
                ) : null}
                <div>
                  <strong>{listing.host.name}</strong>
                  <p className="muted">
                    {listing.host.is_superhost ? "Superhost · " : ""}
                    {listing.host.years_hosting} years hosting
                  </p>
                </div>
              </div>
              <p>{listing.host.bio || `${listing.host.name} hosts this ${listing.property_type.toLowerCase()} in ${place}.`}</p>
              <p>Identity verified</p>
              <p className="muted">Response rate: 100% · Responds within an hour</p>
              <div className="meet-host-actions">
                <Link href="/messages" className="text-btn">Message host</Link>
                <Link href="/account/identity" className="text-btn">Identity verification</Link>
              </div>
            </div>
          </section>

          <section className="room-section">
            <h2>Things to know</h2>
            <div className="know-grid">
              <div>
                <h3>House rules</h3>
                <p>Check-in after 2:00 pm</p>
                <p>Checkout before 11:00 am</p>
                <p>{listing.max_guests} guests maximum</p>
              </div>
              <div>
                <h3>Safety &amp; property</h3>
                <p>
                  {listing.amenities.some((item) => /smoke/i.test(item.name))
                    ? "Smoke alarm"
                    : "Smoke alarm not reported"}
                </p>
                <p>Carbon monoxide alarm not reported</p>
                <p>No parties or events</p>
              </div>
              <div>
                <h3>Cancellation policy</h3>
                <p>Free cancellation for 48 hours after booking.</p>
                <p>After that, cancel before check-in for a partial refund. Checkout on this demo does not charge a card.</p>
              </div>
            </div>
          </section>
        </div>

        <BookingCard
          listing={listing}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          onGuestsChange={setGuests}
          onDatesChange={(ci, co) => {
            setCheckIn(ci);
            setCheckOut(co);
          }}
        />
      </div>
    </main>
  );
}
