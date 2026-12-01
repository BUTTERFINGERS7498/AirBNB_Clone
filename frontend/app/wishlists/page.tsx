import AccountSplit from "@/components/AccountSplit";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WishlistsClient from "@/components/WishlistsClient";
import { fetchWishlists } from "@/lib/api";
import { GUEST_USER_ID } from "@/lib/constants";
import { readServerSession } from "@/lib/serverSession";

export const dynamic = "force-dynamic";

export default async function WishlistsPage() {
  let lists: Awaited<ReturnType<typeof fetchWishlists>> = [];
  let error: string | null = null;

  try {
    const session = await readServerSession();
    lists = await fetchWishlists(session?.id ?? GUEST_USER_ID);
  } catch (err) {
    error = err instanceof Error ? err.message : "Could not load wishlists";
  }

  if (!lists.length && !error) {
    return (
      <>
        <Header compact />
        <AccountSplit
          title="Wishlists"
          heading="Create your first wishlist"
          body="As you search, tap the heart icon to save your favourite places and experiences to a wishlist."
          action={{ href: "/", label: "Start exploring" }}
          art="wishlist"
        />
      </>
    );
  }

  return (
    <>
      <Header compact />
      <main className="wishlist-page">
        <h1>Wishlists</h1>
        <WishlistsClient lists={lists} error={error} />
      </main>
      <Footer />
    </>
  );
}
