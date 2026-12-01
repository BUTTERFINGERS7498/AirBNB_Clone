"use client";

import { useRouter } from "next/navigation";
import { HOST_ACCOUNT, writeSession } from "@/lib/session";

export default function HostGate() {
  const router = useRouter();

  return (
    <main className="simple-page host-placeholder">
      <h1>Hosting</h1>
      <p>This side is Priya Nair’s hosting tools. Switch over to see Today, Calendar, and Listings.</p>
      <button
        type="button"
        className="account-cta"
        onClick={() => {
          writeSession(HOST_ACCOUNT);
          router.push("/host");
          router.refresh();
        }}
      >
        Switch to hosting
      </button>
    </main>
  );
}
