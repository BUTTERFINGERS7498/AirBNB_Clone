"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createReview } from "@/lib/api";
import { actingUserId } from "@/lib/session";
import { formatINR, formatShortDateRange } from "@/lib/format";
import type { Booking, ListingCard } from "@/lib/types";

const CATEGORIES = [
  ["cleanliness", "Cleanliness"],
  ["accuracy", "Accuracy"],
  ["checkin", "Check-in"],
  ["communication", "Communication"],
  ["location", "Location"],
  ["value", "Value"],
] as const;

type Scores = Record<(typeof CATEGORIES)[number][0], number>;

const EMPTY_SCORES: Scores = {
  cleanliness: 0,
  accuracy: 0,
  checkin: 0,
  communication: 0,
  location: 0,
  value: 0,
};

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function Stars({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange?: (next: number) => void;
  label: string;
}) {
  return (
    <span className="review-stars" role={onChange ? "radiogroup" : "img"} aria-label={label}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={star <= value ? "on" : ""}
          aria-label={`${star} star${star === 1 ? "" : "s"}`}
          aria-checked={onChange ? star === value : undefined}
          role={onChange ? "radio" : undefined}
          disabled={!onChange}
          onClick={() => onChange?.(star)}
        >
          ★
        </button>
      ))}
    </span>
  );
}

export default function TripList({ trips }: { trips: Booking[] }) {
  const router = useRouter();
  const today = todayISO();
  const upcoming = trips.filter((trip) => trip.check_out >= today);
  const past = trips.filter((trip) => trip.check_out < today);
  const [open, setOpen] = useState<Booking | null>(null);

  return (
    <>
      {upcoming.length ? (
        <section className="trip-section">
          <h2>Upcoming</h2>
          {upcoming.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </section>
      ) : null}
      {past.length ? (
        <section className="trip-section">
          <h2>Past</h2>
          {past.map((trip) => (
            <TripCard key={trip.id} trip={trip} onReview={() => setOpen(trip)} />
          ))}
        </section>
      ) : null}
      {open ? (
        <ReviewDialog
          trip={open}
          onClose={() => setOpen(null)}
          onSaved={() => {
            setOpen(null);
            router.refresh();
          }}
        />
      ) : null}
    </>
  );
}

function TripCard({ trip, onReview }: { trip: Booking; onReview?: () => void }) {
  const listing = trip.listing as ListingCard;
  const photo = listing?.photo_urls?.[0] ?? "/placeholder-listing.svg";
  const slug = listing?.slug ?? String(trip.listing_id);
  return (
    <article className="trip-card">
      <Image src={photo} alt={listing?.title ?? "Stay"} width={160} height={120} unoptimized />
      <div>
        <h3>{listing?.title ?? `Listing #${trip.listing_id}`}</h3>
        <p className="muted">
          {formatShortDateRange(trip.check_in, trip.check_out)} · {trip.guests} guest{trip.guests === 1 ? "" : "s"}
          {listing?.location_city ? ` · ${listing.location_city}` : ""}
        </p>
        <p className="trip-price">
          <strong>{formatINR(trip.total_price)}</strong> · {trip.status}
        </p>
        {trip.review ? (
          <p className="trip-review">
            <Stars value={Math.round(trip.review.rating)} label={`${trip.review.rating.toFixed(1)} out of 5`} />
            {trip.review.text}
          </p>
        ) : onReview ? (
          <button type="button" className="review-open" onClick={onReview}>
            Write a review
          </button>
        ) : null}
      </div>
      <Link href={`/rooms/${slug}`} className="filter-btn">
        View
      </Link>
    </article>
  );
}

function ReviewDialog({
  trip,
  onClose,
  onSaved,
}: {
  trip: Booking;
  onClose: () => void;
  onSaved: () => void;
}) {
  const listing = trip.listing as ListingCard;
  const [overall, setOverall] = useState(0);
  const [text, setText] = useState("");
  const [scores, setScores] = useState<Scores>(EMPTY_SCORES);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const ready = overall > 0 && text.trim().length >= 10 && CATEGORIES.every(([key]) => scores[key] > 0);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!ready || pending) return;
    setPending(true);
    setError(null);
    try {
      await createReview({
        guest_id: actingUserId(),
        listing_id: trip.listing_id,
        rating: overall,
        text: text.trim(),
        ...scores,
      });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the review");
      setPending(false);
    }
  }

  return (
    <div className="review-layer" role="presentation" onMouseDown={onClose}>
      <form
        className="review-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-title"
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={submit}
      >
        <header>
          <h2 id="review-title">How was your stay?</h2>
          <button type="button" className="review-close" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </header>
        <p className="review-place">{listing?.title}</p>
        <label className="review-block">
          Overall rating
          <Stars value={overall} onChange={setOverall} label="Overall rating" />
        </label>
        <label className="review-block">
          Write a public review
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            minLength={10}
            maxLength={1000}
            rows={4}
            placeholder="Say what stood out about the place and the neighbourhood."
          />
        </label>
        <div className="review-categories">
          {CATEGORIES.map(([key, label]) => (
            <div key={key}>
              <span>{label}</span>
              <Stars
                value={scores[key]}
                label={label}
                onChange={(next) => setScores((current) => ({ ...current, [key]: next }))}
              />
            </div>
          ))}
        </div>
        {error ? (
          <p className="error-banner" role="alert">
            {error}
          </p>
        ) : null}
        <footer>
          <button type="submit" className="review-submit" disabled={!ready || pending}>
            {pending ? "Submitting…" : "Submit"}
          </button>
        </footer>
      </form>
    </div>
  );
}
