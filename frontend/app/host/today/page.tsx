import Header from "@/components/Header";
import { HostToday } from "@/components/HostSchedule";
import HostGate from "@/components/HostGate";
import { fetchHostDashboard } from "@/lib/api";
import { HOST_ACCOUNT } from "@/lib/session";
import { readServerSession } from "@/lib/serverSession";

export const dynamic = "force-dynamic";

export default async function HostTodayPage() {
  const session = await readServerSession();
  return (
    <>
      <Header compact />
      {session?.role === "host" ? (
        <HostTodayPageBody />
      ) : (
        <HostGate />
      )}
    </>
  );
}

async function HostTodayPageBody() {
  let bookings: Awaited<ReturnType<typeof fetchHostDashboard>>["bookings"] = [];
  let error: string | null = null;
  try {
    bookings = (await fetchHostDashboard(HOST_ACCOUNT.id)).bookings;
  } catch (err) {
    error = err instanceof Error ? err.message : "Could not load today's reservations";
  }
  return (
    <main className="simple-page">
      <h1>Today</h1>
      {error ? <p role="alert">{error}</p> : <HostToday bookings={bookings} />}
    </main>
  );
}
