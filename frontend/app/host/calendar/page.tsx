import Header from "@/components/Header";
import { HostCalendar } from "@/components/HostSchedule";
import HostGate from "@/components/HostGate";
import { fetchHostDashboard } from "@/lib/api";
import { HOST_ACCOUNT } from "@/lib/session";
import { readServerSession } from "@/lib/serverSession";

export const dynamic = "force-dynamic";

export default async function HostCalendarPage() {
  const session = await readServerSession();
  return (
    <>
      <Header compact />
      {session?.role === "host" ? (
        <HostCalendarPageBody />
      ) : (
        <HostGate />
      )}
    </>
  );
}

async function HostCalendarPageBody() {
  let bookings: Awaited<ReturnType<typeof fetchHostDashboard>>["bookings"] = [];
  let error: string | null = null;
  try {
    bookings = (await fetchHostDashboard(HOST_ACCOUNT.id)).bookings;
  } catch (err) {
    error = err instanceof Error ? err.message : "Could not load the calendar";
  }
  return (
    <main className="simple-page">
      <h1>Calendar</h1>
      <p className="muted">Booked nights for Priya Nair’s listings. Check-out morning is open.</p>
      {error ? <p role="alert">{error}</p> : <HostCalendar bookings={bookings} />}
    </main>
  );
}
