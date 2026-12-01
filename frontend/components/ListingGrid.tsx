import type { ListingCard as ListingCardType } from "@/lib/types";
import ListingCard from "./ListingCard";

type ListingGridProps = {
  listings: ListingCardType[];
  checkIn?: string;
  checkOut?: string;
  nights?: number;
  emptyMessage?: string;
  emptyTitle?: string;
  emptyHint?: string;
};

export default function ListingGrid({
  listings,
  checkIn,
  checkOut,
  nights,
  emptyMessage = "No homes to show yet.",
  emptyTitle,
  emptyHint,
}: ListingGridProps) {
  if (!listings.length) {
    return (
      <div className="empty-state">
        <span className="empty-pin" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="28" height="28">
            <path fill="#222" d="M16 2.5a9 9 0 0 0-9 9c0 6.6 9 18 9 18s9-11.4 9-18a9 9 0 0 0-9-9Zm0 12.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Z" />
          </svg>
        </span>
        <h2>{emptyTitle ?? emptyMessage}</h2>
        {emptyHint ? <p>{emptyHint}</p> : null}
        <a className="account-cta" href="/">Try another destination</a>
      </div>
    );
  }

  return (
    <div className="listing-grid">
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          checkIn={checkIn}
          checkOut={checkOut}
          nights={nights}
        />
      ))}
    </div>
  );
}
