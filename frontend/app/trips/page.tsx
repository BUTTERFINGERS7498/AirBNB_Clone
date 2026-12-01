import AccountSplit from "@/components/AccountSplit";
import Header from "@/components/Header";
import TripList from "@/components/TripList";
import type { MapMarker } from "@/components/PlaceMap";
import { fetchTrips } from "@/lib/api";
import { GUEST_USER_ID } from "@/lib/constants";
import { readServerSession } from "@/lib/serverSession";
import type { ListingCard } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function TripsPage() {
  let trips: Awaited<ReturnType<typeof fetchTrips>> = [];
  let error: string | null = null;

  try {
    const session = await readServerSession();
    trips = await fetchTrips(session?.id ?? GUEST_USER_ID);
  } catch (err) {
    error = err instanceof Error ? err.message : "Could not load trips";
  }

  const filled = Boolean(error || trips.length);
  const markers: MapMarker[] = [];
  const seen = new Set<string>();
  for (const trip of trips) {
    const listing = trip.listing as ListingCard;
    if (typeof listing?.lat !== "number" || typeof listing?.lng !== "number") continue;
    const key = `${listing.lat},${listing.lng}`;
    if (seen.has(key)) continue;
    seen.add(key);
    markers.push({ lat: listing.lat, lng: listing.lng, kind: "home" });
  }

  return (
    <>
      <Header compact />
      <AccountSplit
        title="Trips"
        heading="Map out your next trip"
        body="After you book a trip, experience or service, come back here to see details, explore the map and save places to visit."
        action={{ href: "/", label: "Get started" }}
        art="trip"
        markers={markers.length ? markers : undefined}
      >
        {filled ? (
          <>
            {error ? (
              <div className="error-banner" role="alert">
                {error}
              </div>
            ) : null}
            <div className="trip-list">
              <TripList trips={trips} />
            </div>
          </>
        ) : null}
      </AccountSplit>
    </>
  );
}
