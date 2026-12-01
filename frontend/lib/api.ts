import { API_URL, GUEST_USER_ID, HOST_USER_ID } from "./constants";
import type {
  Amenity,
  AvailabilityOut,
  Booking,
  Category,
  HostDashboard,
  HostListingPayload,
  ListingCard,
  ListingDetail,
  ListingSearchParams,
  PaginatedListings,
  PriceBreakdown,
  WishlistDetail,
  WishlistSummary,
} from "./types";

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(message: string, status: number, body?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

function buildQuery(params: Record<string, string | number | undefined | null>) {
  const q = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    q.set(key, String(value));
  }
  const s = q.toString();
  return s ? `?${s}` : "";
}

async function request<T>(
  path: string,
  init?: RequestInit & { userId?: number },
): Promise<T> {
  const headers = new Headers(init?.headers);
  if (init?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (init?.userId != null) {
    headers.set("X-User-Id", String(init.userId));
  }

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers,
      cache: "no-store",
    });
  } catch {
    throw new ApiError("Cannot reach API. Is the backend running on :8000?", 0);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!res.ok) {
    const detail =
      typeof data === "object" &&
      data &&
      "detail" in data &&
      (data as { detail: unknown }).detail != null
        ? String((data as { detail: unknown }).detail)
        : `Request failed (${res.status})`;
    throw new ApiError(detail, res.status, data);
  }

  return data as T;
}

export async function fetchListings(
  params: ListingSearchParams = {},
): Promise<PaginatedListings> {
  return request<PaginatedListings>(
    `/api/listings${buildQuery({
      location: params.location,
      min_price: params.min_price,
      max_price: params.max_price,
      property_type: params.property_type,
      amenities: params.amenities,
      guests: params.guests,
      place: params.place,
      min_bedrooms: params.min_bedrooms,
      min_beds: params.min_beds,
      min_bathrooms: params.min_bathrooms,
      guest_favourite: params.guest_favourite ? "true" : undefined,
      category: params.category,
      check_in: params.check_in,
      check_out: params.check_out,
      page: params.page ?? 1,
      page_size: params.page_size ?? 18,
    })}`,
  );
}

export async function fetchListing(
  idOrSlug: string,
): Promise<ListingDetail> {
  return request<ListingDetail>(`/api/listings/${encodeURIComponent(idOrSlug)}`);
}

export async function fetchAvailability(
  listingId: number,
  month: string,
): Promise<AvailabilityOut> {
  return request<AvailabilityOut>(
    `/api/listings/${listingId}/availability${buildQuery({ month })}`,
  );
}

export async function fetchPriceBreakdown(
  listingId: number,
  checkIn: string,
  checkOut: string,
): Promise<PriceBreakdown> {
  return request<PriceBreakdown>(
    `/api/listings/${listingId}/price-breakdown${buildQuery({
      check_in: checkIn,
      check_out: checkOut,
    })}`,
  );
}

export async function createBooking(input: {
  listing_id: number;
  check_in: string;
  check_out: string;
  guests: number;
  guest_id?: number;
}): Promise<Booking> {
  return request<Booking>("/api/bookings", {
    method: "POST",
    body: JSON.stringify({
      guest_id: input.guest_id ?? GUEST_USER_ID,
      listing_id: input.listing_id,
      check_in: input.check_in,
      check_out: input.check_out,
      guests: input.guests,
    }),
  });
}

export async function createReview(input: {
  guest_id: number;
  listing_id: number;
  rating: number;
  text: string;
  cleanliness: number;
  accuracy: number;
  checkin: number;
  communication: number;
  location: number;
  value: number;
}): Promise<NonNullable<Booking["review"]>> {
  return request<NonNullable<Booking["review"]>>("/api/reviews", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function fetchTrips(guestId = GUEST_USER_ID): Promise<Booking[]> {
  return request<Booking[]>(`/api/trips${buildQuery({ guest_id: guestId })}`);
}

export async function fetchCategories(): Promise<Category[]> {
  return request<Category[]>("/api/categories");
}

export async function fetchAmenities(): Promise<Amenity[]> {
  return request<Amenity[]>("/api/amenities");
}

export async function fetchWishlists(userId = GUEST_USER_ID): Promise<WishlistSummary[]> {
  return request<WishlistSummary[]>(`/api/wishlists${buildQuery({ user_id: userId })}`, { userId });
}

export async function fetchWishlist(wishlistId: number, userId = GUEST_USER_ID): Promise<WishlistDetail> {
  return request<WishlistDetail>(`/api/wishlists/${wishlistId}${buildQuery({ user_id: userId })}`, { userId });
}

export async function createWishlist(input: {
  name: string;
  listingId?: number;
  userId?: number;
}): Promise<WishlistSummary> {
  const userId = input.userId ?? GUEST_USER_ID;
  return request<WishlistSummary>("/api/wishlists", {
    method: "POST",
    userId,
    body: JSON.stringify({
      name: input.name,
      user_id: userId,
      listing_id: input.listingId,
    }),
  });
}

export async function addWishlistItem(
  wishlistId: number,
  listingId: number,
  userId = GUEST_USER_ID,
): Promise<WishlistSummary> {
  return request<WishlistSummary>(`/api/wishlists/${wishlistId}/items`, {
    method: "POST",
    userId,
    body: JSON.stringify({ listing_id: listingId, user_id: userId }),
  });
}

export async function removeWishlistItem(
  wishlistId: number,
  listingId: number,
  userId = GUEST_USER_ID,
): Promise<void> {
  return request<void>(`/api/wishlists/${wishlistId}/items/${listingId}`, {
    method: "DELETE",
    userId,
  });
}

export async function fetchHostDashboard(
  hostId = HOST_USER_ID,
): Promise<HostDashboard> {
  return request<HostDashboard>(
    `/api/host/listings${buildQuery({ host_id: hostId })}`,
    { userId: hostId },
  );
}

export async function uploadListingPhoto(file: File, userId = HOST_USER_ID): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch(`${API_URL}/api/host/photos`, {
    method: "POST",
    headers: { "X-User-Id": String(userId) },
    body,
  });
  if (!res.ok) {
    let detail = "Upload failed";
    try {
      const data = await res.json();
      if (typeof data?.detail === "string") detail = data.detail;
    } catch {
      /* keep default */
    }
    throw new ApiError(detail, res.status);
  }
  const data = (await res.json()) as { url: string };
  return data.url;
}

export async function createHostListing(
  payload: HostListingPayload,
): Promise<ListingCard> {
  return request("/api/host/listings", {
    method: "POST",
    userId: payload.host_id,
    body: JSON.stringify(payload),
  });
}

export async function updateHostListing(
  listingId: number,
  hostId: number,
  payload: Partial<HostListingPayload>,
): Promise<ListingCard> {
  return request(`/api/host/listings/${listingId}${buildQuery({ host_id: hostId })}`, {
    method: "PUT",
    userId: hostId,
    body: JSON.stringify(payload),
  });
}

export async function deleteHostListing(
  listingId: number,
  hostId = HOST_USER_ID,
): Promise<void> {
  return request<void>(
    `/api/host/listings/${listingId}${buildQuery({ host_id: hostId })}`,
    { method: "DELETE", userId: hostId },
  );
}
