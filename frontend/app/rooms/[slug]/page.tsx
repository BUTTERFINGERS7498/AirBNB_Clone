import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RoomDetailClient from "@/components/RoomDetailClient";
import { fetchListing } from "@/lib/api";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function one(v: string | string[] | undefined): string | undefined {
  if (Array.isArray(v)) return v[0];
  return v;
}

export default async function RoomPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const sp = await searchParams;

  let listing = null;
  let error: string | null = null;
  try {
    listing = await fetchListing(slug);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Listing not found";
    if (message.toLowerCase().includes("not found")) notFound();
    error = message;
  }

  if (!listing) {
    return (
      <>
        <Header compact />
        <main className="room-page">
          <div className="error-banner">{error ?? "Listing unavailable"}</div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header compact />
      <RoomDetailClient
        listing={listing}
        initialCheckIn={one(sp.check_in) ?? ""}
        initialCheckOut={one(sp.check_out) ?? ""}
        initialGuests={Number(one(sp.guests) || 1)}
      />
      <Footer />
    </>
  );
}
