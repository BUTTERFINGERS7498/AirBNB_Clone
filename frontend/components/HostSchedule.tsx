"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatINR, formatShortDateRange } from "@/lib/format";
import type { Booking } from "@/lib/types";

type Stay = {
  id: number;
  title: string;
  city: string;
  guest: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  total: number;
  status: string;
  href: string;
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function isoDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseIso(value: string) {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

function toStay(booking: Booking): Stay {
  const listing = booking.listing as { title?: string; location_city?: string; slug?: string };
  const guest = booking.guest as { name?: string };
  return {
    id: booking.id,
    title: listing.title ?? "Listing",
    city: listing.location_city ?? "",
    guest: guest.name ?? "Guest",
    href: listing.slug ? `/rooms/${listing.slug}` : "/host",
    checkIn: booking.check_in.slice(0, 10),
    checkOut: booking.check_out.slice(0, 10),
    guests: booking.guests,
    total: booking.total_price,
    status: booking.status,
  };
}

function covers(stay: Stay, day: string) {
  return stay.checkIn <= day && day < stay.checkOut;
}

function StayRow({ stay }: { stay: Stay }) {
  return (
    <article className="schedule-row">
      <div>
        <strong>{stay.guest}</strong>
        <p>
          <Link href={stay.href}>{stay.title}</Link>
          {stay.city ? ` · ${stay.city}` : ""}
        </p>
        <p className="muted">
          {formatShortDateRange(stay.checkIn, stay.checkOut)} · {stay.guests} guests · {stay.status}
        </p>
      </div>
      <div>{formatINR(stay.total)}</div>
    </article>
  );
}

export function HostToday({ bookings }: { bookings: Booking[] }) {
  const today = isoDate(new Date());
  const stays = bookings.map(toStay).filter((stay) => stay.status !== "cancelled");
  const checkingIn = stays.filter((stay) => stay.checkIn === today);
  const checkingOut = stays.filter((stay) => stay.checkOut === today);
  const inHouse = stays.filter((stay) => covers(stay, today));
  const upcoming = stays
    .filter((stay) => stay.checkIn > today)
    .sort((a, b) => a.checkIn.localeCompare(b.checkIn))
    .slice(0, 8);

  return (
    <div className="schedule">
      <p className="muted">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
      <section>
        <h2>Checking in</h2>
        {checkingIn.length ? checkingIn.map((stay) => <StayRow key={stay.id} stay={stay} />) : <p>No check-ins today.</p>}
      </section>
      <section>
        <h2>Checking out</h2>
        {checkingOut.length ? checkingOut.map((stay) => <StayRow key={stay.id} stay={stay} />) : <p>No checkouts today.</p>}
      </section>
      <section>
        <h2>Currently hosting</h2>
        {inHouse.length ? inHouse.map((stay) => <StayRow key={`in-${stay.id}`} stay={stay} />) : <p>No guests in house tonight.</p>}
      </section>
      <section>
        <h2>Upcoming</h2>
        {upcoming.length ? upcoming.map((stay) => <StayRow key={`up-${stay.id}`} stay={stay} />) : <p>No upcoming arrivals.</p>}
      </section>
    </div>
  );
}

export function HostCalendar({ bookings }: { bookings: Booking[] }) {
  const now = new Date();
  const [cursor, setCursor] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const [selected, setSelected] = useState(isoDate(now));
  const stays = useMemo(
    () => bookings.map(toStay).filter((stay) => stay.status !== "cancelled"),
    [bookings],
  );

  const first = new Date(cursor.year, cursor.month, 1);
  const startPad = first.getDay();
  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
  const cells: Array<string | null> = [
    ...Array.from({ length: startPad }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => isoDate(new Date(cursor.year, cursor.month, index + 1))),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const selectedStays = stays.filter((stay) => covers(stay, selected));
  const label = first.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  function shift(delta: number) {
    const next = new Date(cursor.year, cursor.month + delta, 1);
    setCursor({ year: next.getFullYear(), month: next.getMonth() });
  }

  return (
    <div className="schedule">
      <div className="calendar-nav">
        <button type="button" onClick={() => shift(-1)} aria-label="Previous month">
          ‹
        </button>
        <strong>{label}</strong>
        <button type="button" onClick={() => shift(1)} aria-label="Next month">
          ›
        </button>
      </div>
      <div className="calendar-weekdays">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="calendar-grid" role="grid">
        {cells.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} className="calendar-empty" />;
          const booked = stays.some((stay) => covers(stay, day));
          return (
            <button
              key={day}
              type="button"
              className={`calendar-day${booked ? " is-booked" : ""}${day === selected ? " is-selected" : ""}`}
              onClick={() => setSelected(day)}
              aria-pressed={day === selected}
            >
              {Number(day.slice(8))}
            </button>
          );
        })}
      </div>
      <section>
        <h2>{parseIso(selected).toLocaleDateString("en-IN", { day: "numeric", month: "long" })}</h2>
        {selectedStays.length ? selectedStays.map((stay) => <StayRow key={stay.id} stay={stay} />) : <p>This night is open.</p>}
      </section>
    </div>
  );
}
