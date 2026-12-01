"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchAvailability } from "@/lib/api";

type DatePickerProps = {
  listingId: number;
  locationLabel: string;
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
};

export default function DatePicker({
  listingId,
  locationLabel,
  checkIn,
  checkOut,
  onChange,
}: DatePickerProps) {
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [blocked, setBlocked] = useState<Set<string>>(new Set());

  const monthKey = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}`;

  useEffect(() => {
    let alive = true;
    fetchAvailability(listingId, monthKey)
      .then((data) => {
        if (!alive) return;
        const next = new Set<string>();
        for (const day of data.days) {
          if (!day.available) next.add(day.date);
        }
        setBlocked(next);
      })
      .catch(() => {
        if (alive) setBlocked(new Set());
      });
    return () => {
      alive = false;
    };
  }, [listingId, monthKey]);

  const days = useMemo(() => buildMonth(cursor), [cursor]);
  const nights =
    checkIn && checkOut
      ? Math.round(
          (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
            (1000 * 60 * 60 * 24),
        )
      : 0;

  function selectDay(iso: string) {
    if (blocked.has(iso)) return;
    if (!checkIn || (checkIn && checkOut)) {
      onChange(iso, "");
      return;
    }
    if (iso <= checkIn) {
      onChange(iso, "");
      return;
    }
    onChange(checkIn, iso);
  }

  return (
    <section className="date-picker" aria-label="Select dates">
      <h2>
        {nights > 0 ? `${nights} nights in ${locationLabel}` : `Select dates in ${locationLabel}`}
      </h2>
      <div className="calendar-nav">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
        >
          ‹
        </button>
        <strong>
          {cursor.toLocaleString("en-IN", { month: "long", year: "numeric" })}
        </strong>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
        >
          ›
        </button>
      </div>
      <div className="calendar-grid" role="grid">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div key={d} className="cal-dow">
            {d}
          </div>
        ))}
        {days.map((cell, index) => {
          if (!cell) return <div key={`pad-${index}`} />;
          const selected =
            cell === checkIn ||
            cell === checkOut ||
            (checkIn && checkOut && cell > checkIn && cell < checkOut);
          const isBlocked = blocked.has(cell);
          return (
            <button
              key={cell}
              type="button"
              className={`cal-day ${selected ? "selected" : ""} ${isBlocked ? "blocked" : ""}`}
              disabled={isBlocked}
              onClick={() => selectDay(cell)}
            >
              {Number(cell.slice(-2))}
            </button>
          );
        })}
      </div>
      <div className="date-inputs">
        <label>
          Check-in
          <input type="date" value={checkIn} onChange={(e) => onChange(e.target.value, checkOut)} />
        </label>
        <label>
          Check-out
          <input type="date" value={checkOut} onChange={(e) => onChange(checkIn, e.target.value)} />
        </label>
      </div>
    </section>
  );
}

function buildMonth(cursor: Date): (string | null)[] {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (string | null)[] = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(
      `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
    );
  }
  return cells;
}
