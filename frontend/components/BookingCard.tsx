"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createBooking, fetchPriceBreakdown } from "@/lib/api";
import { actingUserId } from "@/lib/session";
import type { ListingDetail, PriceBreakdown } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { useToast } from "./ToastProvider";

type BookingCardProps = {
  listing: ListingDetail;
  checkIn: string;
  checkOut: string;
  guests: number;
  onGuestsChange: (n: number) => void;
  onDatesChange: (checkIn: string, checkOut: string) => void;
};

export default function BookingCard({
  listing,
  checkIn,
  checkOut,
  guests,
  onGuestsChange,
  onDatesChange,
}: BookingCardProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [breakdown, setBreakdown] = useState<PriceBreakdown | null>(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!checkIn || !checkOut) {
      setBreakdown(null);
      return;
    }
    let alive = true;
    setLoading(true);
    fetchPriceBreakdown(listing.id, checkIn, checkOut)
      .then((data) => {
        if (alive) setBreakdown(data);
      })
      .catch(() => {
        if (alive) setBreakdown(null);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [listing.id, checkIn, checkOut]);

  async function reserve() {
    if (!checkIn || !checkOut) {
      toast("Select check-in and check-out dates", "error");
      return;
    }
    if (guests < 1 || guests > listing.max_guests) {
      toast(`Guests must be between 1 and ${listing.max_guests}`, "error");
      return;
    }
    setBusy(true);
    try {
      const booking = await createBooking({
        listing_id: listing.id,
        check_in: checkIn,
        check_out: checkOut,
        guests,
        guest_id: actingUserId(),
      });
      toast("Reservation confirmed", "success");
      router.push(`/bookings/confirmation/${booking.id}`);
    } catch (err) {
      toast(err instanceof Error ? err.message : "Booking failed", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <aside className="booking-card" aria-label="Booking">
      <div className="booking-price-row">
        <div>
          <strong>{formatINR(listing.price_per_night)}</strong>
          <span> night</span>
        </div>
        {listing.rating_avg != null && (
          <span className="muted">★ {listing.rating_avg.toFixed(2)} · {listing.review_count} reviews</span>
        )}
      </div>

      <div className="booking-fields">
        <label>
          Check-in
          <input
            type="date"
            value={checkIn}
            onChange={(e) => onDatesChange(e.target.value, checkOut)}
          />
        </label>
        <label>
          Check-out
          <input
            type="date"
            value={checkOut}
            onChange={(e) => onDatesChange(checkIn, e.target.value)}
          />
        </label>
        <label className="guests-field">
          Guests
          <input
            type="number"
            min={1}
            max={listing.max_guests}
            value={guests}
            onChange={(e) => onGuestsChange(Number(e.target.value) || 1)}
          />
        </label>
      </div>

      <button type="button" className="primary-btn reserve-btn" onClick={reserve} disabled={busy}>
        {busy ? "Reserving…" : "Reserve"}
      </button>
      <p className="charge-note">You won&apos;t be charged yet</p>

      {loading && <p className="muted">Calculating total…</p>}
      {breakdown && (
        <div className="price-breakdown">
          <div>
            <span>
              {formatINR(breakdown.price_per_night)} × {breakdown.nights} nights
            </span>
            <span>{formatINR(breakdown.nights_subtotal)}</span>
          </div>
          <div>
            <span>Cleaning fee</span>
            <span>{formatINR(breakdown.cleaning_fee)}</span>
          </div>
          <div>
            <span>Airbnb service fee</span>
            <span>{formatINR(breakdown.service_fee)}</span>
          </div>
          <div className="total">
            <span>Total</span>
            <span>{formatINR(breakdown.total)}</span>
          </div>
        </div>
      )}
    </aside>
  );
}
