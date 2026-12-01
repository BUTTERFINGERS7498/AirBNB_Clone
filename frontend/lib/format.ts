export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRating(rating: number | null | undefined): string {
  if (rating == null || Number.isNaN(rating)) return "New";
  return rating.toFixed(2);
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  const a = new Date(checkIn);
  const b = new Date(checkOut);
  const ms = b.getTime() - a.getTime();
  return Math.max(0, Math.round(ms / (1000 * 60 * 60 * 24)));
}

export function formatShortDateRange(checkIn?: string, checkOut?: string): string {
  if (!checkIn || !checkOut) return "";
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  return `${start.toLocaleDateString("en-IN", opts)} – ${end.toLocaleDateString("en-IN", opts)}`;
}

export function slugifyQuery(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9\-]/g, "")
    .replace(/-+/g, "-");
}

export function deslugifyQuery(value: string): string {
  let current = value.replace(/\+/g, " ");
  for (let i = 0; i < 6 && current.includes("%"); i += 1) {
    try {
      const next = decodeURIComponent(current);
      if (next === current) break;
      current = next;
    } catch {
      break;
    }
  }
  return current.replace(/--/g, ", ").replace(/-/g, " ");
}
