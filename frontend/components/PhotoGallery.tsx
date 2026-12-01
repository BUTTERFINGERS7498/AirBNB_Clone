"use client";

import Image from "next/image";
import { useState } from "react";

type PhotoGalleryProps = {
  photos: string[];
  title: string;
};

export default function PhotoGallery({ photos, title }: PhotoGalleryProps) {
  const [showAll, setShowAll] = useState(false);
  const list = photos.length ? photos : ["/placeholder-listing.svg"];
  const mosaic = list.slice(0, 5);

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
            Show all photos
          </button>
        )}
      </div>

      {showAll && (
        <div className="modal-backdrop" onClick={() => setShowAll(false)}>
          <div className="modal gallery-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Photos</h2>
              <button type="button" className="icon-btn" aria-label="Close" onClick={() => setShowAll(false)}>
                ×
              </button>
            </div>
            <div className="gallery-all">
              {list.map((url, i) => (
                <div key={`${url}-all-${i}`} className="gallery-all-item">
                  <Image src={url} alt={`${title} photo ${i + 1}`} width={1200} height={800} unoptimized />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
