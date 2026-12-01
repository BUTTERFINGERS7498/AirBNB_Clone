import HostDashboardClient from "@/components/HostDashboardClient";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HostGate from "@/components/HostGate";
import { fetchHostDashboard } from "@/lib/api";
import { HOST_ACCOUNT } from "@/lib/session";
import { readServerSession } from "@/lib/serverSession";

export const dynamic = "force-dynamic";

export default async function HostPage() {
  const session = await readServerSession();
  if (session?.role !== "host") {
    return (
      <>
        <Header compact />
        <HostGate />
        <Footer />
      </>
    );
  }

  let dashboard: Awaited<ReturnType<typeof fetchHostDashboard>> = {
    listings: [],
    bookings: [],
  };
  let error: string | null = null;

  try {
    dashboard = await fetchHostDashboard(HOST_ACCOUNT.id);
  } catch (err) {
    error = err instanceof Error ? err.message : "Could not load host dashboard";
  }

  return (
    <>
      <Header compact />
      <main className="simple-page">
        <h1>Listings</h1>
        <p className="muted">Priya Nair · {dashboard.listings.length} listings</p>
        <HostDashboardClient
          initialListings={dashboard.listings}
          initialBookings={dashboard.bookings}
          error={error}
        />
      </main>
      <Footer />
    </>
  );
}
