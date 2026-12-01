import Link from "next/link";
import type { WishlistSummary } from "@/lib/types";

export default function WishlistsClient({
  lists,
  error,
}: {
  lists: WishlistSummary[];
  error?: string | null;
}) {
  if (error) {
    return (
      <div className="error-banner" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="wishlist-grid">
      {lists.map((list) => (
        <Link key={list.id} href={`/wishlists/${list.id}`} className="wishlist-card">
          {list.cover_url ? (
            <img src={list.cover_url} alt="" width={280} height={280} />
          ) : (
            <span className="wishlist-cover" />
          )}
          <strong>{list.name}</strong>
          <span>
            {list.saved_count} saved
          </span>
        </Link>
      ))}
    </div>
  );
}
