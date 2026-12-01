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

type FocusField = "in" | "out";

export default function DatePicker({
  listingId,
  locationLabel,
  checkIn,
  checkOut,
  onChange,
}: DatePickerProps) {
  return (
    <section className="date-picker" aria-label="Select dates">
      <DateRangeCalendar
        listingId={listingId}
        locationLabel={locationLabel}
        checkIn={checkIn}
        checkOut={checkOut}
        onChange={onChange}
        showFields={false}
      />
    </section>
  );
}

export function DateRangeCalendar({
  listingId,
  locationLabel,
  checkIn,
  checkOut,
  onChange,
  showFields,
  focus = "in",
  onFocus,
  onClose,
}: DatePickerProps & {
  showFields: boolean;
  focus?: FocusField;
  onFocus?: (field: FocusField) => void;
  onClose?: () => void;
}) {
  const [cursor, setCursor] = useState(() => {
    const base = checkIn ? new Date(`${checkIn}T00:00:00`) : new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const [blocked, setBlocked] = useState<Set<string>>(new Set());

  const nextMonth = useMemo(
    () => new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1),
    [cursor],
  );
  const keys = [monthKey(cursor), monthKey(nextMonth)];

  useEffect(() => {
    let alive = true;
    Promise.all(keys.map((key) => fetchAvailability(listingId, key)))
      .then((months) => {
        if (!alive) return;
        const next = new Set<string>();
        for (const data of months) {
          for (const day of data.days) {
            if (!day.available) next.add(day.date);
          }
        }
        setBlocked(next);
      })
      .catch(() => {
        if (alive) setBlocked(new Set());
      });
    return () => {
      alive = false;
    };
  }, [listingId, keys[0], keys[1]]);

  const nights =
    checkIn && checkOut
      ? Math.round((new Date(`${checkOut}T00:00:00`).getTime() - new Date(`${checkIn}T00:00:00`).getTime()) / 86400000)
      : 0;

  function selectDay(iso: string) {
    if (blocked.has(iso) || iso < isoDate(new Date())) return;
    if (focus === "out" && checkIn && iso > checkIn) {
      onChange(checkIn, iso);
      return;
    }
    if (!checkIn || checkOut || iso <= checkIn) {
      onChange(iso, "");
      onFocus?.("out");
      return;
    }
    onChange(checkIn, iso);
  }

  return (
    <div className="stay-cal">
      <div className="stay-cal-head">
        <div>
          <h2 className="stay-cal-nights">
            {nights > 0
              ? `${nights} night${nights === 1 ? "" : "s"}${showFields ? "" : ` in ${locationLabel}`}`
              : showFields
                ? "Select dates"
                : `Select dates in ${locationLabel}`}
          </h2>
          <p className="stay-cal-range">
            {checkIn && checkOut
              ? `${longDate(checkIn)} - ${longDate(checkOut)}`
              : "Add your travel dates for exact pricing"}
          </p>
        </div>
        {showFields ? (
          <div className="stay-cal-fields">
            <DateField
              label="CHECK-IN"
              value={checkIn}
              active={focus === "in"}
              onActivate={() => onFocus?.("in")}
              onClear={() => {
                onChange("", "");
                onFocus?.("in");
              }}
            />
            <DateField
              label="CHECKOUT"
              value={checkOut}
              active={focus === "out"}
              onActivate={() => onFocus?.("out")}
              onClear={() => {
                onChange(checkIn, "");
                onFocus?.("out");
              }}
            />
          </div>
        ) : null}
      </div>

      <div className="stay-cal-months">
        <button type="button" className="stay-cal-arrow stay-cal-arrow-prev" aria-label="Previous month" onClick={() => setCursor(addMonths(cursor, -1))}>
          ‹
        </button>
        <MonthGrid cursor={cursor} checkIn={checkIn} checkOut={checkOut} blocked={blocked} onPick={selectDay} />
        <MonthGrid cursor={nextMonth} checkIn={checkIn} checkOut={checkOut} blocked={blocked} onPick={selectDay} />
        <button type="button" className="stay-cal-arrow stay-cal-arrow-next" aria-label="Next month" onClick={() => setCursor(addMonths(cursor, 1))}>
          ›
        </button>
      </div>

      {showFields ? (
        <div className="stay-cal-foot">
          <button type="button" className="stay-cal-key" aria-label="Enter dates with the keyboard" onClick={() => onFocus?.(focus)}>
            <KeyboardIcon />
          </button>
          <button
            type="button"
            className="stay-cal-clear"
            disabled={!checkIn && !checkOut}
            onClick={() => {
              onChange("", "");
              onFocus?.("in");
            }}
          >
            Clear dates
          </button>
          <button type="button" className="stay-cal-close" onClick={onClose}>
            Close
          </button>
        </div>
      ) : null}
    </div>
  );
}

function DateField({
  label,
  value,
  active,
  onActivate,
  onClear,
}: {
  label: string;
  value: string;
  active: boolean;
  onActivate: () => void;
  onClear: () => void;
}) {
  return (
    <div className={`stay-cal-field ${active ? "is-active" : ""}`}>
      <button type="button" className="stay-cal-field-main" onClick={onActivate}>
        <span>{label}</span>
        <strong>{value ? slashDate(value) : "Add date"}</strong>
      </button>
      {value ? (
        <button type="button" className="stay-cal-x" aria-label={`Clear ${label}`} onClick={onClear}>
          ×
        </button>
      ) : null}
    </div>
  );
}

function MonthGrid({
  cursor,
  checkIn,
  checkOut,
  blocked,
  onPick,
}: {
  cursor: Date;
  checkIn: string;
  checkOut: string;
  blocked: Set<string>;
  onPick: (iso: string) => void;
}) {
  const today = isoDate(new Date());
  return (
    <div className="stay-cal-month">
      <strong>{cursor.toLocaleString("en-IN", { month: "long", year: "numeric" })}</strong>
      <div className="stay-cal-grid">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
          <div key={`${day}-${index}`} className="stay-cal-dow">
            {day}
          </div>
        ))}
        {buildMonth(cursor).map((cell, index) => {
          if (!cell) return <div key={`pad-${index}`} />;
          const past = cell < today;
          const isBlocked = blocked.has(cell) || past;
          const start = cell === checkIn;
          const end = cell === checkOut;
          const mid = Boolean(checkIn && checkOut && cell > checkIn && cell < checkOut);
          return (
            <div key={cell} className={`stay-cal-cell ${start ? "is-start" : ""} ${end ? "is-end" : ""} ${mid ? "is-mid" : ""}`}>
              <button
                type="button"
                disabled={isBlocked}
                data-date={cell}
                className={`stay-cal-day ${start ? "is-start" : ""} ${end ? "is-end" : ""}`}
                onMouseDown={(event) => event.stopPropagation()}
                onClick={() => onPick(cell)}
              >
                {Number(cell.slice(-2))}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function KeyboardIcon() {
  return (
    <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true">
      <rect x="4" y="8" width="24" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 13h2M13 13h2M18 13h2M23 13h1M8 18h2M13 18h6M21 18h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function buildMonth(cursor: Date): (string | null)[] {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (string | null)[] = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(isoDate(new Date(year, month, day)));
  return cells;
}

function monthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function isoDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function addMonths(date: Date, count: number) {
  return new Date(date.getFullYear(), date.getMonth() + count, 1);
}

function slashDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${month}/${day}/${year}`;
}

function longDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
