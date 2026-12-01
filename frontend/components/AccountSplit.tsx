import Link from "next/link";
import type { ReactNode } from "react";
import PlaceMap, { type MapMarker } from "./PlaceMap";

type AccountSplitProps = {
  title: string;
  heading: string;
  body: string;
  action: { href: string; label: string };
  art: "trip" | "wishlist" | "message";
  children?: ReactNode;
  markers?: MapMarker[];
};

export default function AccountSplit({ title, heading, body, action, art, children, markers }: AccountSplitProps) {
  return (
    <div className="account-split">
      <section className="account-pane">
        <h1>{title}</h1>
        {children ? (
          <div className="account-filled">{children}</div>
        ) : (
          <div className="account-empty">
            <div className="account-art" aria-hidden="true">
              {art === "trip" ? <TripArt /> : art === "wishlist" ? <WishlistArt /> : <MessageArt />}
            </div>
            <h2>{heading}</h2>
            <p>{body}</p>
            <Link href={action.href} className="account-cta">
              {action.label}
            </Link>
          </div>
        )}
      </section>
      <PlaceMap markers={markers} />
    </div>
  );
}

function TripArt() {
  return (
    <svg viewBox="0 0 220 160" width="220" height="160">
      <path d="M28 118c18-8 40-6 62 2 22 8 48 8 70-2l8 16c-24 12-52 12-78 2-24-8-46-10-70-2l8-16Z" fill="#f3efe6" stroke="#d9d1c3" />
      <path d="M46 112c16-28 40-48 62-48 10 0 18 4 24 12" fill="none" stroke="#cfc6b6" strokeWidth="8" strokeLinecap="round" />
      <rect x="92" y="62" width="46" height="36" rx="4" fill="#f7f4ee" stroke="#c8bfb0" />
      <path d="M88 64 115 46l27 18" fill="none" stroke="#e07a3d" strokeWidth="4" strokeLinejoin="round" />
      <rect x="108" y="78" width="14" height="20" rx="2" fill="#e7d7c4" />
      <circle cx="70" cy="48" r="16" fill="#ff5a5f" />
      <path d="M70 64c8 10 8 18 0 28-8-10-8-18 0-28Z" fill="#ffb4a2" />
      <path d="M148 28c8 2 14 10 12 18-6 2-16-2-20-10 0-6 2-8 8-8Z" fill="#ff385c" />
    </svg>
  );
}

function WishlistArt() {
  return (
    <svg viewBox="0 0 220 160" width="220" height="160">
      <rect x="58" y="36" width="104" height="96" rx="12" fill="#fff" stroke="#ddd" />
      <path d="M110 58c8-12 28-10 28 8 0 16-28 32-28 32s-28-16-28-32c0-18 20-20 28-8Z" fill="#ff385c" />
    </svg>
  );
}

function MessageArt() {
  return (
    <svg viewBox="0 0 220 160" width="220" height="160">
      <rect x="48" y="40" width="124" height="80" rx="16" fill="#fff" stroke="#ddd" />
      <path d="M72 104 64 124l28-16" fill="#fff" stroke="#ddd" />
      <circle cx="92" cy="80" r="5" fill="#222" />
      <circle cx="110" cy="80" r="5" fill="#222" />
      <circle cx="128" cy="80" r="5" fill="#222" />
    </svg>
  );
}
