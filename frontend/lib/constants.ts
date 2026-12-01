export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

/** Seed host — Priya Nair */
export const HOST_USER_ID = 1;

/** Seed guest / wishlist user — Arjun Mehta (role: both) */
export const GUEST_USER_ID = 2;

export const BRAND = {
  coral: "#FF385C",
  text: "#222222",
  muted: "#6A6A6A",
  border: "#DDDDDD",
  bg: "#FFFFFF",
  soft: "#F7F7F7",
} as const;

export const PROPERTY_TYPES = [
  "Entire apartment",
  "Entire home",
  "Entire villa",
  "Entire cabin",
  "Private room",
  "Hotel room",
] as const;
