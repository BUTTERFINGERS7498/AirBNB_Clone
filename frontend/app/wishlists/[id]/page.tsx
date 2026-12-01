import Header from "@/components/Header";
import ListingGrid from "@/components/ListingGrid";
import { fetchWishlist } from "@/lib/api";
import { GUEST_USER_ID } from "@/lib/constants";
import { readServerSession } from "@/lib/serverSession";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function WishlistDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const wishlistId = Number(id);
  if (!Number.isInteger(wishlistId)) notFound();

  const session = await readServerSession();
  let wishlist: Awaited<ReturnType<typeof fetchWishlist>>;
  try {
    wishlist = await fetchWishlist(wishlistId, session?.id ?? GUEST_USER_ID);
  } catch {
    notFound();
  }

  return (
    <>
      <Header compact />
      <main className="wishlist-page">
        <h1>{wishlist.name}</h1>
        <p className="wishlist-count">{wishlist.saved_count} saved</p>
        {wishlist.listings.length ? (
          <ListingGrid listings={wishlist.listings} />
        ) : (
          <p className="wishlist-count">Nothing saved to this wishlist yet.</p>
        )}
      </main>
    </>
  );
}
