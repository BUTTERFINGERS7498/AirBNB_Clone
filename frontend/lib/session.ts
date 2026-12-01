export type SessionRole = "guest" | "host";

export type SessionUser = {
  name: string;
  role: SessionRole;
  id: number;
};

/** Ananya Shah — seeded guest with upcoming trips. */
export const GUEST_ACCOUNT: SessionUser = {
  id: 5,
  name: "Ananya Shah",
  role: "guest",
};

/** Priya Nair — seeded host who owns the Goa listings. */
export const HOST_ACCOUNT: SessionUser = {
  id: 1,
  name: "Priya Nair",
  role: "host",
};

const STORAGE_KEY = "airbnb-clone-user";

export function accountForRole(role: SessionRole, name?: string): SessionUser {
  if (role === "host") return HOST_ACCOUNT;
  const trimmed = name?.trim();
  return trimmed ? { ...GUEST_ACCOUNT, name: trimmed } : GUEST_ACCOUNT;
}

export function parseSession(raw: string | null | undefined): SessionUser | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as Partial<SessionUser> & { name?: string };
    if (!parsed.name) return null;
    if (parsed.role === "host") return HOST_ACCOUNT;
    if (parsed.role === "guest" && typeof parsed.id === "number") {
      return { name: parsed.name, role: "guest", id: parsed.id };
    }
    return accountForRole("guest", parsed.name);
  } catch {
    return null;
  }
}

export function readSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  return parseSession(window.localStorage.getItem(STORAGE_KEY));
}

export function writeSession(user: SessionUser | null) {
  if (typeof window === "undefined") return;
  if (user) {
    const raw = JSON.stringify(user);
    window.localStorage.setItem(STORAGE_KEY, raw);
    document.cookie = `${STORAGE_KEY}=${encodeURIComponent(raw)}; path=/; max-age=31536000; samesite=lax`;
  } else {
    window.localStorage.removeItem(STORAGE_KEY);
    document.cookie = `${STORAGE_KEY}=; path=/; max-age=0; samesite=lax`;
  }
}

export function actingUserId(): number {
  return readSession()?.id ?? 2;
}
