"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createBooking, fetchPriceBreakdown } from "@/lib/api";
import { actingUserId } from "@/lib/session";
import type { ListingDetail, PriceBreakdown } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { DateRangeCalendar } from "./DatePicker";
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
  const [datesOpen, setDatesOpen] = useState(false);
  const [dateFocus, setDateFocus] = useState<"in" | "out">("in");
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!datesOpen) return;
    function onPointer(event: MouseEvent) {
      const node = event.target;
      if (!(node instanceof Node)) return;
      const el = node instanceof Element ? node : node.parentElement;
      if (el?.closest("[data-date-popover]")) return;
      if (cardRef.current?.contains(node)) return;
      setDatesOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setDatesOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [datesOpen]);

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

  function openDates(field: "in" | "out") {
    setGuestsOpen(false);
    setDateFocus(field);
    setDatesOpen(true);
  }

  const selectedNights =
    checkIn && checkOut
      ? Math.round((new Date(`${checkOut}T00:00:00`).getTime() - new Date(`${checkIn}T00:00:00`).getTime()) / 86400000)
      : 0;
  const nights = breakdown?.nights ?? selectedNights;
  const stayPrice = nights > 0 ? listing.price_per_night * nights : listing.price_per_night;
  const headline = claimed ? Math.round(stayPrice * 0.9) : stayPrice;

  return (
    <div className="booking-stack" ref={cardRef}>
      <div className="offer-banner">
        <TagIcon />
        <p>
          <strong>{claimed ? "10% off applied to this stay." : "Take 10% off your next stay."}</strong>
          <button type="button" onClick={() => toast("10% off a stay booked in the next 48 hours. Checkout on this demo does not charge a card.", "info")}>
            Terms apply.
          </button>
        </p>
        <button type="button" className="offer-claim" disabled={claimed} onClick={() => { setClaimed(true); toast("10% off applied", "success"); }}>
          {claimed ? "Claimed" : "Claim"}
        </button>
      </div>
    <aside className="booking-card" aria-label="Booking">
      <div className="booking-price-row">
        {nights > 0 ? (
          <div>
            <strong>{formatINR(headline)}</strong>
            <span>{` for ${nights} night${nights === 1 ? "" : "s"}`}</span>
          </div>
        ) : (
          <button type="button" className="add-dates-link" onClick={() => openDates("in")}>
            Add dates for prices
          </button>
        )}
      </div>

      <div className="booking-fields">
        <button type="button" className={`date-field ${datesOpen && dateFocus === "in" ? "is-active" : ""}`} onClick={() => openDates("in")}>
          <span>CHECK-IN</span>
          <strong>{checkIn ? slashDate(checkIn) : "Add date"}</strong>
        </button>
        <button type="button" className={`date-field ${datesOpen && dateFocus === "out" ? "is-active" : ""}`} onClick={() => openDates("out")}>
          <span>CHECKOUT</span>
          <strong>{checkOut ? slashDate(checkOut) : "Add date"}</strong>
        </button>
        <button
          type="button"
          className="guests-field"
          aria-expanded={guestsOpen}
          onClick={() => {
            setDatesOpen(false);
            setGuestsOpen((open) => !open);
          }}
        >
          <span>GUESTS</span>
          <strong>{guests} guest{guests === 1 ? "" : "s"}</strong>
          <ChevronIcon />
        </button>
        {guestsOpen ? (
          <div className="guest-menu" role="listbox" aria-label="Guests">
            {Array.from({ length: listing.max_guests }, (_, index) => index + 1).map((count) => (
              <button
                key={count}
                type="button"
                role="option"
                aria-selected={count === guests}
                onClick={() => {
                  onGuestsChange(count);
                  setGuestsOpen(false);
                }}
              >
                {count} guest{count === 1 ? "" : "s"}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {datesOpen ? (
        <div className="date-popover" data-date-popover="" onMouseDown={(event) => event.stopPropagation()}>
          <DateRangeCalendar
            listingId={listing.id}
            locationLabel={listing.location_city}
            checkIn={checkIn}
            checkOut={checkOut}
            onChange={onDatesChange}
            showFields
            focus={dateFocus}
            onFocus={setDateFocus}
            onClose={() => setDatesOpen(false)}
          />
        </div>
      ) : null}

      {checkIn ? <p className="free-cancel">Free cancellation before {cancelBefore(checkIn)}</p> : null}

      <button
        type="button"
        className="primary-btn reserve-btn"
        onClick={() => {
          if (!checkIn || !checkOut) {
            openDates("in");
            return;
          }
          void reserve();
        }}
        disabled={busy}
      >
        {busy ? "Reserving…" : checkIn && checkOut ? "Reserve" : "Check availability"}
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
      <button type="button" className="report-listing" onClick={() => toast("Thanks. This listing was reported.", "success")}>
        <FlagIcon />
        Report this listing
      </button>
    </div>
  );
}

function slashDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${month}/${day}/${year}`;
}

function cancelBefore(iso: string) {
  const date = new Date(`${iso}T00:00:00`);
  date.setDate(date.getDate() - 5);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long" });
}

function TagIcon() {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <path fill="#008a05" d="M6 8.5A2.5 2.5 0 0 1 8.5 6H16l10 10-8 8L8 14V8.5Z" />
      <circle cx="12" cy="12" r="1.6" fill="#fff" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg className="guest-chevron" viewBox="0 0 32 32" width="16" height="16" aria-hidden="true">
      <path fill="none" stroke="#222" strokeWidth="3" d="M8 12l8 8 8-8" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg viewBox="0 0 32 32" width="16" height="16" aria-hidden="true">
      <path fill="#222" d="M8 4h2v24H8zM12 6h12l-2.5 5L24 16H12z" />
    </svg>
  );
}
