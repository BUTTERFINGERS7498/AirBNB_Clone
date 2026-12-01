"use client";

import { useState, type DragEvent, type FormEvent } from "react";
import { uploadListingPhoto } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import { PROPERTY_TYPES } from "@/lib/constants";
import { HOST_ACCOUNT } from "@/lib/session";
import type { HostListingPayload, ListingCard } from "@/lib/types";

type HostListingFormProps = {
  initial?: ListingCard | null;
  onSubmit: (payload: HostListingPayload | Partial<HostListingPayload>) => Promise<void>;
  onCancel: () => void;
  mode: "create" | "edit";
};

export default function HostListingForm({
  initial,
  onSubmit,
  onCancel,
  mode,
}: HostListingFormProps) {
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(
    initial ? `Updated listing for ${initial.title}. Spacious stay with local charm.` : "",
  );
  const [propertyType, setPropertyType] = useState(
    initial?.property_type ?? PROPERTY_TYPES[0],
  );
  const [city, setCity] = useState(initial?.location_city ?? "Goa");
  const [area, setArea] = useState(initial?.location_area ?? "");
  const [price, setPrice] = useState(initial?.price_per_night ?? 4500);
  const [maxGuests, setMaxGuests] = useState(initial?.max_guests ?? 2);
  const [bedrooms, setBedrooms] = useState(initial?.bedrooms ?? 1);
  const [beds, setBeds] = useState(initial?.beds ?? 1);
  const [bathrooms, setBathrooms] = useState(initial?.bathrooms ?? 1);
  const [lat, setLat] = useState(initial?.lat ?? 15.5732);
  const [lng, setLng] = useState(initial?.lng ?? 73.763);
  const [photoUrls, setPhotoUrls] = useState<string[]>(
    initial?.photo_urls?.length
      ? initial.photo_urls
      : ["https://picsum.photos/seed/new-host-listing/1200/800"],
  );

  async function addPhotos(files: File[]) {
    if (!files.length) return;
    setBusy(true);
    try {
      const uploaded = await Promise.all(files.map((file) => uploadListingPhoto(file, HOST_ACCOUNT.id)));
      setPhotoUrls((current) => [...current, ...uploaded]);
      toast(uploaded.length === 1 ? "Photo stored" : `${uploaded.length} photos stored`, "success");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Upload failed", "error");
    } finally {
      setBusy(false);
    }
  }

  function onDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    void addPhotos([...(event.dataTransfer.files ?? [])]);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const urls = photoUrls.map((url) => url.trim()).filter(Boolean);
      if (mode === "create") {
        const payload: HostListingPayload = {
          host_id: HOST_ACCOUNT.id,
          title,
          description: description.length >= 10 ? description : `${description} Comfortable stay.`,
          property_type: propertyType,
          location_city: city,
          location_area: area || null,
          country: "India",
          lat,
          lng,
          price_per_night: price,
          currency: "INR",
          cleaning_fee: 500,
          max_guests: maxGuests,
          bedrooms,
          beds,
          bathrooms,
          photo_urls: urls,
          amenity_ids: [1, 2, 3],
        };
        await onSubmit(payload);
      } else {
        await onSubmit({
          title,
          description,
          property_type: propertyType,
          location_city: city,
          location_area: area || null,
          lat,
          lng,
          price_per_night: price,
          max_guests: maxGuests,
          bedrooms,
          beds,
          bathrooms,
          photo_urls: urls,
        });
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="host-form" onSubmit={handleSubmit}>
      <h2>{mode === "create" ? "Create listing" : "Edit listing"}</h2>
      <label>
        Title
        <input required minLength={3} value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>
        Description
        <textarea required minLength={10} rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <label>
        Property type
        <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <div className="form-row">
        <label>
          City
          <input required value={city} onChange={(e) => setCity(e.target.value)} />
        </label>
        <label>
          Area
          <input value={area} onChange={(e) => setArea(e.target.value)} />
        </label>
      </div>
      <div className="form-row">
        <label>
          Price / night (₹)
          <input type="number" min={1} required value={price} onChange={(e) => setPrice(Number(e.target.value))} />
        </label>
        <label>
          Max guests
          <input type="number" min={1} value={maxGuests} onChange={(e) => setMaxGuests(Number(e.target.value))} />
        </label>
      </div>
      <div className="form-row">
        <label>
          Bedrooms
          <input type="number" min={0} value={bedrooms} onChange={(e) => setBedrooms(Number(e.target.value))} />
        </label>
        <label>
          Beds
          <input type="number" min={1} value={beds} onChange={(e) => setBeds(Number(e.target.value))} />
        </label>
        <label>
          Bathrooms
          <input type="number" min={0.5} step={0.5} value={bathrooms} onChange={(e) => setBathrooms(Number(e.target.value))} />
        </label>
      </div>
      <div className="form-row">
        <label>
          Lat
          <input type="number" step="any" value={lat} onChange={(e) => setLat(Number(e.target.value))} />
        </label>
        <label>
          Lng
          <input type="number" step="any" value={lng} onChange={(e) => setLng(Number(e.target.value))} />
        </label>
      </div>
      <label className="photo-drop" onDragOver={(event) => event.preventDefault()} onDrop={onDrop}>
        Photos
        <span>Drop JPEG, PNG, WebP, or GIF files, or choose them. They are stored on the API and served back as listing photos.</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          onChange={(event) => {
            const files = [...(event.target.files ?? [])];
            event.target.value = "";
            void addPhotos(files);
          }}
        />
      </label>
      {photoUrls.length ? (
        <div className="upload-preview">
          {photoUrls.map((url) => (
            <figure key={url}>
              <img src={url} alt="" />
              <button
                type="button"
                onClick={() => setPhotoUrls((current) => current.filter((item) => item !== url))}
              >
                Remove
              </button>
            </figure>
          ))}
        </div>
      ) : null}
      <div className="form-actions">
        <button type="button" className="text-btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="primary-btn" disabled={busy}>
          {busy ? "Saving…" : mode === "create" ? "Create" : "Save"}
        </button>
      </div>
    </form>
  );
}
