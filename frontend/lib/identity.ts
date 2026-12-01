export const IDENTITY_KEY = "airbnb-clone-identity";

export type IdentityRecord = {
  status: "verified";
  legalName: string;
  idType: string;
  verifiedAt: string;
};

export function readIdentity(): IdentityRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(IDENTITY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as IdentityRecord;
    if (parsed?.status !== "verified" || !parsed.legalName) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeIdentity(record: IdentityRecord | null) {
  if (record) window.localStorage.setItem(IDENTITY_KEY, JSON.stringify(record));
  else window.localStorage.removeItem(IDENTITY_KEY);
}
