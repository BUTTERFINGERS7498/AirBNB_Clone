"use client";

import dynamic from "next/dynamic";
import type { ListingCard } from "@/lib/types";
import { formatINR } from "@/lib/format";

const PlaceMap = dynamic(() => import("@/components/PlaceMap"), {
  ssr: false,
  loading: () => <div className="place-map" />,
});

type MapPanelProps = {
  listings: ListingCard[];
};

export default function MapPanel({ listings }: MapPanelProps) {
  if (!listings.length) return <PlaceMap />;
  return (
    <PlaceMap
      markers={listings.map((listing) => ({
        lat: listing.lat,
        lng: listing.lng,
        kind: "price" as const,
        label: formatINR(listing.price_per_night),
        href: `/rooms/${listing.slug}`,
      }))}
    />
  );
}
