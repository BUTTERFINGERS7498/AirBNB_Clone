import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { fetchTrips } from "@/lib/api";
import { GUEST_USER_ID } from "@/lib/constants";
import { readServerSession } from "@/lib/serverSession";
import { formatINR, formatShortDateRange } from "@/lib/format";
import type { ListingCard } from "@/lib/types";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookingConfirmationPage({ params }: PageProps) {
  const { id } = await params;
  const bookingId = Number(id);

  let booking = null as Awaited<ReturnType<typeof fetchTrips>>[number] | null;
  let error: string | null = null;

  try {
    const session = await readServerSession();
    const trips = await fetchTrips(session?.id ?? GUEST_USER_ID);
    booking = trips.find((t) => t.id === bookingId) ?? null;
    if (!booking) error = "Booking not found for this guest.";
  } catch (err) {
    error = err instanceof Error ? err.message : "Could not load confirmation";
  }

  const listing = booking?.listing as ListingCard | undefined;

  return (
    <>
      <Header compact />
      <main className="simple-page">
        <h1>Reservation confirmed</h1>
        <p className="muted">Mocked checkout — you won&apos;t be charged.</p>
        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}
        {booking && (
          <div className="confirm-card">
            <p>
              <strong>Confirmation #{booking.id}</strong>
            </p>
            <p>{listing?.title ?? `Listing #${booking.listing_id}`}</p>
            <p>
              {formatShortDateRange(booking.check_in, booking.check_out)} · {booking.guests} guests
            </p>
            <p>
              Total <strong>{formatINR(booking.total_price)}</strong> · {booking.status}
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <Link href="/trips" className="primary-btn" style={{ width: "auto", textAlign: "center" }}>
                View trips
              </Link>
              {listing?.slug && (
                <Link href={`/rooms/${listing.slug}`} className="filter-btn">
                  View listing
                </Link>
              )}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
