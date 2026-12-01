"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export type MapMarker =
  | { lat: number; lng: number; kind: "home" | "balloon" }
  | { lat: number; lng: number; kind: "price"; label: string; href: string };

const DECOR: MapMarker[] = [
  { lat: 26.91, lng: 75.79, kind: "home" },
  { lat: 27.7, lng: 85.32, kind: "balloon" },
  { lat: 23.03, lng: 72.58, kind: "home" },
  { lat: 22.57, lng: 88.36, kind: "home" },
  { lat: 16.84, lng: 96.17, kind: "balloon" },
  { lat: 19.08, lng: 72.88, kind: "home" },
  { lat: 13.08, lng: 80.27, kind: "balloon" },
  { lat: 9.93, lng: 76.26, kind: "home" },
  { lat: 8.52, lng: 76.94, kind: "home" },
  { lat: 30.67, lng: 104.07, kind: "home" },
];

const HOME_SVG =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#222" d="M4 11.2 12 4l8 7.2V20a1 1 0 0 1-1 1h-5.2v-5.4H10.2V21H5a1 1 0 0 1-1-1v-8.8Z"/></svg>';
const BALLOON_SVG =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#222" d="M12 3.2a5.2 5.2 0 0 0-1.7 10.1l.5 2.2h2.4l.5-2.2A5.2 5.2 0 0 0 12 3.2Zm-1.1 13.6.4 3.2h1.4l.4-3.2h-2.2Z"/></svg>';

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    if (char === "&") return "&amp;";
    if (char === "<") return "&lt;";
    if (char === ">") return "&gt;";
    if (char === '"') return "&quot;";
    return "&#39;";
  });
}

export default function PlaceMap({ markers }: { markers?: MapMarker[] }) {
  const host = useRef<HTMLElement>(null);
  const markersRef = useRef(markers);
  markersRef.current = markers;
  const markerKey = markers ? markers.map((m) => `${m.lat},${m.lng},${m.kind}`).join("|") : "decor";

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const pins = markersRef.current ?? DECOR;
    let alive = true;
    let map: import("leaflet").Map | null = null;
    let resizeTimer = 0;

    (async () => {
      const L = (await import("leaflet")).default;
      if (!alive || !host.current) return;
      const created = L.map(host.current, { zoomControl: false, scrollWheelZoom: true });
      created.attributionControl.setPrefix("");
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(created);
      L.control.zoom({ position: "topright" }).addTo(created);

      for (const pin of pins) {
        const icon =
          pin.kind === "price"
            ? L.divIcon({
                className: "map-pin-icon",
                html: `<a class="map-pin" href="${escapeHtml(pin.href)}">${escapeHtml(pin.label)}</a>`,
                iconSize: [88, 34],
                iconAnchor: [44, 17],
              })
            : L.divIcon({
                className: "place-pin-icon",
                html: `<span class="place-pin">${pin.kind === "home" ? HOME_SVG : BALLOON_SVG}</span>`,
                iconSize: [36, 36],
                iconAnchor: [18, 18],
              });
        L.marker([pin.lat, pin.lng], { icon, keyboard: false }).addTo(created);
      }

      const priced = pins.filter((pin) => pin.kind === "price");
      const explicit = markersRef.current;
      if (explicit && explicit.length > 1) {
        created.fitBounds(
          L.latLngBounds(explicit.map((m) => [m.lat, m.lng] as [number, number])),
          { padding: [48, 48], maxZoom: explicit.some((m) => m.kind === "price") ? 12 : 6 },
        );
      } else if (explicit && explicit.length === 1) {
        created.setView([explicit[0].lat, explicit[0].lng], 15);
      } else if (priced.length > 1) {
        created.fitBounds(
          L.latLngBounds(priced.map((m) => [m.lat, m.lng] as [number, number])),
          { padding: [48, 48], maxZoom: 12 },
        );
      } else if (priced.length === 1) {
        created.setView([priced[0].lat, priced[0].lng], 12);
      } else {
        created.setView([23.2, 83.5], 4);
      }

      if (!alive) {
        created.remove();
        return;
      }
      map = created;
      requestAnimationFrame(() => map?.invalidateSize());
      resizeTimer = window.setTimeout(() => map?.invalidateSize(), 200);
    })();

    const observer = new ResizeObserver(() => map?.invalidateSize());
    observer.observe(el);
    return () => {
      alive = false;
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      map?.remove();
    };
  }, [markerKey]);

  return <aside ref={host} className="place-map" aria-label="Map" />;
}
