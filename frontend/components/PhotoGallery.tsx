"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import WishlistButton from "./WishlistButton";

type PhotoGalleryProps = {
  photos: string[];
  title: string;
  bedrooms?: number;
  bathrooms?: number;
  amenities?: string[];
  listingId?: number;
  saveHint?: string;
  onShare?: () => void;
};

type RoomGroup = {
  id: string;
  label: string;
  photos: string[];
};

export default function PhotoGallery({
  photos,
  title,
  bedrooms = 1,
  bathrooms = 1,
  amenities = [],
  listingId,
  saveHint = "",
  onShare,
}: PhotoGalleryProps) {
  const [showAll, setShowAll] = useState(false);
  const list = photos.length ? photos : ["/placeholder-listing.svg"];
  const mosaic = list.slice(0, 5);
  const rooms = roomGroups(list, bedrooms, bathrooms, amenities);

  useEffect(() => {
    if (!showAll) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setShowAll(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [showAll]);

  function jumpTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="photo-gallery" aria-label="Listing photos">
      <div className={`gallery-mosaic ${mosaic.length === 1 ? "single" : ""}`}>
        {mosaic.map((url, i) => (
          <button
            key={`${url}-${i}`}
            type="button"
            className={`gallery-cell cell-${i}`}
            onClick={() => setShowAll(true)}
          >
            <Image
              src={url}
              alt={`${title} photo ${i + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="gallery-img"
              unoptimized
              priority={i === 0}
            />
          </button>
        ))}
        {list.length > 1 && (
          <button type="button" className="show-all-photos" onClick={() => setShowAll(true)}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path fill="#222" d="M1 1h6v6H1V1zm8 0h6v6H9V1zM1 9h6v6H1V9zm8 0h6v6H9V9z" />
            </svg>
            Show all photos
          </button>
        )}
      </div>

      {showAll &&
        createPortal(
          <div className="photo-tour" role="dialog" aria-modal="true" aria-label="Photo tour">
            <div className="photo-tour-bar">
              <button type="button" className="photo-tour-back" onClick={() => setShowAll(false)} aria-label="Close">
                <svg viewBox="0 0 32 32" width="16" height="16" aria-hidden="true">
                  <path d="M20 28 8 16 20 4" fill="none" stroke="#222" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <div className="photo-tour-body">
              <div className="photo-tour-head">
                <h2>Photo tour</h2>
                <div className="photo-tour-actions">
                  <button type="button" className="tour-action" onClick={onShare}>
                    <svg viewBox="0 0 32 32" width="16" height="16" aria-hidden="true">
                      <path d="M16 4v16M10 10l6-6 6 6" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M6 18v8h20v-8" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Share
                  </button>
                  {listingId != null ? <WishlistButton listingId={listingId} hint={saveHint} variant="label" /> : null}
                </div>
              </div>
              <div className="photo-tour-thumbs">
                {rooms.map((room) => (
                  <button key={room.id} type="button" className="photo-tour-thumb" onClick={() => jumpTo(room.id)}>
                    <Image src={room.photos[0]} alt="" width={144} height={96} unoptimized />
                    <span>{room.label}</span>
                  </button>
                ))}
              </div>
              {rooms.map((room) => (
                <section key={`${room.id}-section`} id={room.id} className="photo-tour-section">
                  <h3>{room.label}</h3>
                  <div className="photo-tour-shots">
                    {room.photos.map((url, index) => (
                      <Image
                        key={`${room.id}-${index}`}
                        src={url}
                        alt={`${title} — ${room.label}${room.photos.length > 1 ? ` ${index + 1}` : ""}`}
                        width={1200}
                        height={800}
                        unoptimized
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}

function roomGroups(photos: string[], bedrooms: number, bathrooms: number, amenities: string[]): RoomGroup[] {
  const has = (pattern: RegExp) => amenities.some((name) => pattern.test(name));
  const names = ["Living room", has(/kitchen/i) ? "Kitchen" : "Kitchenette", "Dining area"];
  const bedroomCount = Math.max(1, bedrooms);
  for (let index = 1; index <= bedroomCount; index += 1) {
    names.push(bedroomCount === 1 ? "Bedroom" : `Bedroom ${index}`);
  }
  const fullBaths = Math.max(1, Math.floor(bathrooms));
  const halfBath = bathrooms - Math.floor(bathrooms) >= 0.5;
  if (fullBaths === 1 && !halfBath) names.push("Full bathroom");
  else {
    for (let index = 1; index <= fullBaths; index += 1) names.push(`Full bathroom ${index}`);
    if (halfBath) names.push("Half bathroom");
  }
  names.push(has(/pool|garden|beach/i) ? "Back garden" : "Exterior");

  if (photos.length <= names.length) {
    return photos.map((url, index) => ({
      id: `photo-room-${index}`,
      label: names[index],
      photos: [url],
    }));
  }

  const groups: RoomGroup[] = names.map((label, index) => ({
    id: `photo-room-${index}`,
    label,
    photos: [photos[index]],
  }));
  groups.push({
    id: "photo-room-more",
    label: "Additional photos",
    photos: photos.slice(names.length),
  });
  return groups;
}
