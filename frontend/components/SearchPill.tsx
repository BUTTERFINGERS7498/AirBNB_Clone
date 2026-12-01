"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type SearchPillProps = {
  compact?: boolean;
  serviceMode?: boolean;
  initialWhere?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
};

type Panel = "where" | "when" | "who" | null;

type Place = { city: string; detail: string; query: string };

const PLACES: Place[] = [
  { city: "Nearby", detail: "Find what’s around you", query: "Bengaluru" },
  { city: "Bengaluru, Karnataka", detail: "For sights like Lalbagh Botanical Garden", query: "Bengaluru" },
  { city: "North Goa, Goa", detail: "Popular beach destination", query: "North Goa" },
  { city: "Mysore, Karnataka", detail: "Great for a weekend getaway", query: "Mysore" },
  { city: "Puducherry, Puducherry", detail: "For sights like Sri Aurobindo Ashram", query: "Puducherry" },
  { city: "South Goa, Goa", detail: "For nature lovers", query: "South Goa" },
  { city: "Ooty, Tamil Nadu", detail: "Great for a weekend getaway", query: "Ooty" },
  { city: "Madikeri, Karnataka", detail: "Great for a weekend getaway", query: "Madikeri" },
  { city: "Mangalore, Karnataka", detail: "For its seaside allure", query: "Mangalore" },
  { city: "Mumbai, Maharashtra", detail: "For sights like Gateway of India", query: "Mumbai" },
  { city: "Wayanad, Kerala", detail: "Great for a weekend getaway", query: "Wayanad" },
  { city: "Dubai, United Arab Emirates", detail: "For its bustling nightlife", query: "Dubai" },
  { city: "Bangkok, Thailand", detail: "For sights like Grand Palace", query: "Bangkok" },
  { city: "Jaipur, Rajasthan", detail: "For its palaces and bazaars", query: "Jaipur" },
  { city: "Udaipur, Rajasthan", detail: "For its lakes", query: "Udaipur" },
  { city: "Manali, Himachal Pradesh", detail: "Great for a weekend getaway", query: "Manali" },
];

const SERVICES = [
  "Photography",
  "Chefs",
  "Massage",
  "Prepared meals",
  "Training",
  "Make-up",
  "Hair",
  "Spa treatments",
  "Catering",
];

const FLEX_DAYS = [
  { id: "exact", label: "Exact dates" },
  { id: "1", label: "± 1 day" },
  { id: "2", label: "± 2 days" },
  { id: "3", label: "± 3 days" },
  { id: "7", label: "± 7 days" },
  { id: "14", label: "± 14 days" },
];

export default function SearchPill({
  compact = false,
  serviceMode = false,
  initialWhere = "",
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 0,
}: SearchPillProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [open, setOpen] = useState<Panel>(null);
  const [whereText, setWhereText] = useState(initialWhere);
  const [whereQuery, setWhereQuery] = useState(initialWhere);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [flex, setFlex] = useState("exact");
  const [whenMode, setWhenMode] = useState<"dates" | "flexible">("dates");
  const [stayLength, setStayLength] = useState("");
  const [adults, setAdults] = useState(initialGuests);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [pets, setPets] = useState(0);
  const [service, setService] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  useEffect(() => {
    setWhereText(initialWhere);
    setWhereQuery(initialWhere);
    setCheckIn(initialCheckIn);
    setCheckOut(initialCheckOut);
    setAdults(initialGuests);
  }, [initialWhere, initialCheckIn, initialCheckOut, initialGuests]);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!formRef.current?.contains(event.target as Node)) {
        setOpen(null);
        if (compact) setExpanded(false);
      }
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [compact]);

  function openPanel(panel: Panel) {
    setExpanded(true);
    setOpen(panel);
  }

  const guestCount = adults + children;
  const whenLabel = stayLength
    ? stayLength
    : checkIn && checkOut
      ? `${shortDate(checkIn)} – ${shortDate(checkOut)}${flex === "exact" ? "" : ` (${FLEX_DAYS.find((item) => item.id === flex)?.label})`}`
      : checkIn
        ? shortDate(checkIn)
        : "";
  const whoLabel = serviceMode
    ? service
    : guestParts(guestCount, infants, pets);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (serviceMode) {
      const params = new URLSearchParams();
      if (service) params.set("service", service);
      if (whereQuery.trim()) params.set("where", whereQuery.trim());
      if (checkIn) params.set("check_in", checkIn);
      if (checkOut) params.set("check_out", checkOut);
      const qs = params.toString();
      router.push(`/services${qs ? `?${qs}` : ""}`);
      setOpen(null);
      return;
    }
    const q = whereQuery.trim() || whereText.trim() || "homes";
    const params = new URLSearchParams();
    if (checkIn) params.set("check_in", checkIn);
    if (checkOut) params.set("check_out", checkOut);
    if (guestCount > 0) params.set("guests", String(guestCount));
    const qs = params.toString();
    router.push(`/s/${encodeURIComponent(q)}${qs ? `?${qs}` : ""}`);
    setOpen(null);
  }

  function pickPlace(place: Place) {
    setWhereText(place.city === "Nearby" ? "Nearby" : place.query);
    setWhereQuery(place.query);
    setOpen("when");
  }

  function pickDay(iso: string) {
    setStayLength("");
    if (!checkIn || checkOut) {
      setCheckIn(iso);
      setCheckOut("");
      return;
    }
    if (iso <= checkIn) {
      setCheckIn(iso);
      setCheckOut("");
      return;
    }
    setCheckOut(iso);
  }

  const filteredPlaces = PLACES.filter((place) => {
    const q = whereText.trim().toLowerCase();
    const chosen =
      !q ||
      PLACES.some((item) => item.query.toLowerCase() === q || (item.city === "Nearby" && q === "nearby"));
    if (chosen) return true;
    return `${place.city} ${place.detail} ${place.query}`.toLowerCase().includes(q);
  });

  if (compact && !expanded) {
    return (
      <form ref={formRef} className="search-pill search-pill-compact" onSubmit={onSubmit} role="search">
        <button type="button" className="compact-seg" onClick={() => openPanel("where")}>
          {whereText || "Anywhere"}
        </button>
        <span className="dot" aria-hidden="true" />
        <button type="button" className={`compact-seg ${whenLabel ? "" : "muted"}`} onClick={() => openPanel("when")}>
          {whenLabel || "Any week"}
        </button>
        <span className="dot" aria-hidden="true" />
        <button type="button" className={`compact-seg ${whoLabel ? "" : "muted"}`} onClick={() => openPanel("who")}>
          {whoLabel || (serviceMode ? "Add service" : "Add guests")}
        </button>
        <button type="submit" className="search-circle" aria-label="Search">
          <span className="search-circle-face">
            <SearchIcon />
          </span>
        </button>
      </form>
    );
  }

  return (
    <form ref={formRef} className={`search-pill ${open ? "is-open" : ""}`} onSubmit={onSubmit} role="search">
      <div className="pill-full">
        <label className={`search-field where ${open === "where" ? "is-active" : ""}`}>
          <span className="field-label">Where</span>
          <input
            placeholder="Search destinations"
            value={whereText}
            onChange={(e) => {
              setWhereText(e.target.value);
              setWhereQuery(e.target.value);
              setOpen("where");
            }}
            onFocus={() => setOpen("where")}
            aria-label="Where"
            aria-expanded={open === "where"}
          />
        </label>
        <span className="search-divider" aria-hidden="true" />
        <button
          type="button"
          className={`search-field when ${open === "when" ? "is-active" : ""}`}
          aria-expanded={open === "when"}
          onClick={() => setOpen(open === "when" ? null : "when")}
        >
          <span className="field-label">When</span>
          <span className={`field-placeholder ${whenLabel ? "has-value" : ""}`}>{whenLabel || "Add dates"}</span>
        </button>
        <span className="search-divider" aria-hidden="true" />
        <button
          type="button"
          className={`search-field who ${open === "who" ? "is-active" : ""}`}
          aria-expanded={open === "who"}
          onClick={() => setOpen(open === "who" ? null : "who")}
        >
          <span className="field-label">{serviceMode ? "Type of service" : "Who"}</span>
          <span className={`field-placeholder ${whoLabel ? "has-value" : ""}`}>
            {whoLabel || (serviceMode ? "Add service" : "Add guests")}
          </span>
        </button>
      </div>
      <button type="submit" className="search-circle" aria-label="Search">
        <span className="search-circle-face">
          <SearchIcon />
          {open ? <span className="search-word">Search</span> : null}
        </span>
      </button>
      <button
        type="button"
        className="pill-mini"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <img src={serviceMode ? "/airbnb/tab-services-still.png" : "/airbnb/tab-homes-still.png"} alt="" width={32} height={32} />
        <span className="compact-seg">{whereText || "Anywhere"}</span>
        <span className="mini-rule" />
        <span className={`compact-seg ${whenLabel ? "" : "muted"}`}>{whenLabel || "Anytime"}</span>
        <span className="mini-rule" />
        <span className={`compact-seg ${whoLabel ? "" : "muted"}`}>{whoLabel || (serviceMode ? "Add service" : "Add guests")}</span>
      </button>

      {open === "where" ? (
        <div className="search-pop search-pop-where" role="listbox" aria-label="Suggested destinations">
          <p className="search-pop-title">Suggested destinations</p>
          {filteredPlaces.length === 0 ? (
            <p className="search-empty">No places match that search.</p>
          ) : (
            filteredPlaces.map((place) => (
              <button key={place.city} type="button" className="place-row" role="option" onClick={() => pickPlace(place)}>
                <span className="place-icon" aria-hidden="true">
                  {place.city === "Nearby" ? <NearbyIcon /> : <PinIcon />}
                </span>
                <span>
                  <strong>{place.city}</strong>
                  <span>{place.detail}</span>
                </span>
              </button>
            ))
          )}
        </div>
      ) : null}

      {open === "when" ? (
        <div className="search-pop search-pop-where search-pop-when">
          <p className="search-pop-title">When</p>
          <div className="when-switch" role="tablist">
            <button type="button" className={whenMode === "dates" ? "on" : ""} onClick={() => setWhenMode("dates")}>
              Dates
            </button>
            <button type="button" className={whenMode === "flexible" ? "on" : ""} onClick={() => setWhenMode("flexible")}>
              Flexible
            </button>
          </div>
          {whenMode === "dates" ? (
            <>
              <div className="when-months">
                <MonthView
                  cursor={month}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  onPick={pickDay}
                  onPrev={() => setMonth(addMonths(month, -1))}
                  showPrev
                />
                <MonthView
                  cursor={addMonths(month, 1)}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  onPick={pickDay}
                  onNext={() => setMonth(addMonths(month, 1))}
                  showNext
                />
              </div>
              <div className="flex-chips">
                {FLEX_DAYS.map((item) => (
                  <button key={item.id} type="button" className={flex === item.id ? "on" : ""} onClick={() => setFlex(item.id)}>
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="flex-stay">
              <p>How long would you like to stay?</p>
              <div className="flex-chips">
                {["Weekend", "Week", "Month"].map((length) => (
                  <button
                    key={length}
                    type="button"
                    className={stayLength === length ? "on" : ""}
                    onClick={() => {
                      setStayLength(length);
                      setCheckIn("");
                      setCheckOut("");
                    }}
                  >
                    {length}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : null}

      {open === "who" && serviceMode ? (
        <div className="search-pop search-pop-where search-pop-who" role="listbox" aria-label="Type of service">
          <p className="search-pop-title">Type of service</p>
          {SERVICES.map((name) => (
            <button
              key={name}
              type="button"
              role="option"
              aria-selected={service === name}
              className={`place-row ${service === name ? "on" : ""}`}
              onClick={() => {
                setService(name);
                setOpen(null);
              }}
            >
              <span className="place-icon" aria-hidden="true">
                <PinIcon />
              </span>
              <span>
                <strong>{name}</strong>
              </span>
            </button>
          ))}
        </div>
      ) : null}

      {open === "who" && !serviceMode ? (
        <div className="search-pop search-pop-where search-pop-who" aria-label="Guests">
          <p className="search-pop-title">Who</p>
          <Stepper label="Adults" hint="Ages 13 or above" value={adults} onChange={setAdults} />
          <Stepper label="Children" hint="Ages 2–12" value={children} onChange={setChildren} />
          <Stepper label="Infants" hint="Under 2" value={infants} onChange={setInfants} />
          <Stepper label="Pets" hint="Bringing a service animal?" value={pets} onChange={setPets} />
        </div>
      ) : null}
    </form>
  );
}

function Stepper({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="guest-row">
      <div>
        <strong>{label}</strong>
        <span>{hint}</span>
      </div>
      <div className="stepper">
        <button type="button" aria-label={`Remove ${label}`} disabled={value === 0} onClick={() => onChange(value - 1)}>
          –
        </button>
        <span>{value}</span>
        <button type="button" aria-label={`Add ${label}`} disabled={value >= 16} onClick={() => onChange(value + 1)}>
          +
        </button>
      </div>
    </div>
  );
}

function MonthView({
  cursor,
  checkIn,
  checkOut,
  onPick,
  onPrev,
  onNext,
  showPrev,
  showNext,
}: {
  cursor: Date;
  checkIn: string;
  checkOut: string;
  onPick: (iso: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  showPrev?: boolean;
  showNext?: boolean;
}) {
  const cells = buildMonth(cursor);
  const today = isoDate(new Date());
  return (
    <div className="when-month">
      <div className="when-month-head">
        {showPrev ? (
          <button type="button" aria-label="Previous month" onClick={onPrev}>
            ‹
          </button>
        ) : (
          <span />
        )}
        <strong>{cursor.toLocaleString("en-IN", { month: "long", year: "numeric" })}</strong>
        {showNext ? (
          <button type="button" aria-label="Next month" onClick={onNext}>
            ›
          </button>
        ) : (
          <span />
        )}
      </div>
      <div className="calendar-grid">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
          <div key={`${day}-${index}`} className="cal-dow">
            {day}
          </div>
        ))}
        {cells.map((cell, index) => {
          if (!cell) return <div key={`pad-${index}`} />;
          const past = cell < today;
          const start = cell === checkIn;
          const end = cell === checkOut;
          const mid = Boolean(checkIn && checkOut && cell > checkIn && cell < checkOut);
          return (
            <button
              key={cell}
              type="button"
              disabled={past}
              className={`cal-day ${start || end ? "selected" : ""} ${mid ? "in-range" : ""} ${past ? "blocked" : ""}`}
              onClick={() => onPick(cell)}
            >
              {Number(cell.slice(-2))}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function guestParts(guests: number, infants: number, pets: number) {
  const parts: string[] = [];
  if (guests > 0) parts.push(`${guests} guest${guests === 1 ? "" : "s"}`);
  if (infants > 0) parts.push(`${infants} infant${infants === 1 ? "" : "s"}`);
  if (pets > 0) parts.push(`${pets} pet${pets === 1 ? "" : "s"}`);
  return parts.join(", ");
}

function shortDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function isoDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function addMonths(date: Date, count: number) {
  return new Date(date.getFullYear(), date.getMonth() + count, 1);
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

function SearchIcon() {
  return (
    <svg viewBox="0 0 32 32" width="16" height="16" aria-hidden="true" fill="#fff">
      <path d="M13 3a10 10 0 1 0 6.32 17.74l6.47 6.47 1.41-1.41-6.47-6.47A10 10 0 0 0 13 3Zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5c0 4.7 6.5 12.5 6.5 12.5s6.5-7.8 6.5-12.5A6.5 6.5 0 0 0 12 2.5Zm0 8.8a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Z" />
    </svg>
  );
}

function NearbyIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <path d="M14.5 3.2 4.2 7.4a1 1 0 0 0 .1 1.9l6.2 1.8 1.8 6.2a1 1 0 0 0 1.9.1l4.2-10.3a1 1 0 0 0-1.3-1.3l-2.6-.6Z" />
    </svg>
  );
}
