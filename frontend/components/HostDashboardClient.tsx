"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import HostListingForm from "@/components/HostListingForm";
import {
  createHostListing,
  deleteHostListing,
  updateHostListing,
} from "@/lib/api";
import { HOST_ACCOUNT } from "@/lib/session";
import { formatINR, formatShortDateRange } from "@/lib/format";
import type { Booking, HostListingPayload, ListingCard } from "@/lib/types";
import { useToast } from "@/components/ToastProvider";

type HostDashboardClientProps = {
  initialListings: ListingCard[];
  initialBookings: Booking[];
  error?: string | null;
};

export default function HostDashboardClient({
  initialListings,
  initialBookings,
  error,
}: HostDashboardClientProps) {
  const { toast } = useToast();
  const [listings, setListings] = useState(initialListings);
  const [bookings] = useState(initialBookings);
  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [editing, setEditing] = useState<ListingCard | null>(null);

  async function onCreate(payload: HostListingPayload | Partial<HostListingPayload>) {
    try {
      const created = await createHostListing(payload as HostListingPayload);
      setListings((prev) => [created, ...prev]);
      setMode("list");
      toast("Listing created", "success");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Create failed", "error");
      throw err;
    }
  }

  async function onEdit(payload: HostListingPayload | Partial<HostListingPayload>) {
    if (!editing) return;
    try {
      const updated = await updateHostListing(editing.id, HOST_ACCOUNT.id, payload);
      setListings((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
      setEditing(null);
      setMode("list");
      toast("Listing updated", "success");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Update failed", "error");
      throw err;
    }
  }

  async function onDelete(listing: ListingCard) {
    if (!window.confirm(`Delete “${listing.title}”?`)) return;
    try {
      await deleteHostListing(listing.id, HOST_ACCOUNT.id);
      setListings((prev) => prev.filter((l) => l.id !== listing.id));
      toast("Listing deleted", "success");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Delete failed", "error");
    }
  }

  if (error) {
    return (
      <div className="error-banner" role="alert">
        {error}
      </div>
    );
  }

  if (mode === "create") {
    return (
      <div className="modal" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginTop: 16 }}>
        <HostListingForm mode="create" onSubmit={onCreate} onCancel={() => setMode("list")} />
      </div>
    );
  }

  if (mode === "edit" && editing) {
    return (
      <div className="modal" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginTop: 16 }}>
        <HostListingForm
          mode="edit"
          initial={editing}
          onSubmit={onEdit}
          onCancel={() => {
            setEditing(null);
            setMode("list");
          }}
        />
      </div>
    );
  }

  return (
    <>
      <div style={{ marginTop: 16 }}>
        <button type="button" className="primary-btn" style={{ width: "auto" }} onClick={() => setMode("create")}>
          Create listing
        </button>
      </div>

      <div className="host-list">
        {listings.map((listing) => (
          <article key={listing.id} className="host-card">
            <Image
              src={listing.photo_urls[0] ?? "/placeholder-listing.svg"}
              alt={listing.title}
              width={160}
              height={120}
              unoptimized
            />
            <div>
              <h2 style={{ margin: 0, fontSize: 18 }}>{listing.title}</h2>
              <p className="muted" style={{ margin: "6px 0" }}>
                {listing.property_type} · {listing.location_city} · {formatINR(listing.price_per_night)}/night
              </p>
              <Link href={`/rooms/${listing.slug}`}>Open public page</Link>
            </div>
            <div className="host-actions">
              <button
                type="button"
                onClick={() => {
                  setEditing(listing);
                  setMode("edit");
                }}
              >
                Edit
              </button>
              <button type="button" className="danger-btn" onClick={() => onDelete(listing)}>
                Delete
              </button>
            </div>
          </article>
        ))}
        {!listings.length && <div className="empty-state">No listings yet. Create your first stay.</div>}
      </div>

      <section style={{ marginTop: 36 }}>
        <h2>Bookings on your listings</h2>
        <div className="trip-list">
          {bookings.map((b) => {
            const listing = b.listing as ListingCard;
            return (
              <article key={b.id} className="trip-card">
                <Image
                  src={listing?.photo_urls?.[0] ?? "/placeholder-listing.svg"}
                  alt={listing?.title ?? "Booking"}
                  width={160}
                  height={120}
                  unoptimized
                />
                <div>
                  <strong>{listing?.title ?? `Listing #${b.listing_id}`}</strong>
                  <p className="muted" style={{ margin: "6px 0" }}>
                    {formatShortDateRange(b.check_in, b.check_out)} · {b.guests} guests
                  </p>
                  <p style={{ margin: 0 }}>
                    {formatINR(b.total_price)} · {b.status}
                  </p>
                </div>
              </article>
            );
          })}
          {!bookings.length && <p className="muted">No bookings yet.</p>}
        </div>
      </section>
    </>
  );
}
