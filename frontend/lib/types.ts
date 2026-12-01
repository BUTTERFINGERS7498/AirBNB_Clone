export type Amenity = {
  id: number;
  name: string;
  icon: string;
};

export type Category = {
  id: number;
  name: string;
  icon: string;
  slug: string;
};

export type Host = {
  id: number;
  name: string;
  avatar_url: string | null;
  is_superhost: boolean;
  years_hosting: number;
  bio: string | null;
};

export type ListingCard = {
  id: number;
  slug: string;
  title: string;
  property_type: string;
  location_city: string;
  location_area: string | null;
  country: string;
  lat: number;
  lng: number;
  price_per_night: number;
  currency: string;
  cleaning_fee: number;
  service_fee_pct: number;
  max_guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  guest_favourite: boolean;
  photo_urls: string[];
  amenities: Amenity[];
  rating_avg: number | null;
  review_count: number;
  host: Host;
};

export type Review = {
  id: number;
  rating: number;
  text: string;
  created_at: string;
  cleanliness: number;
  accuracy: number;
  checkin: number;
  communication: number;
  location: number;
  value: number;
  author: {
    id: number;
    name: string;
    avatar_url: string | null;
  };
};

export type ListingDetail = ListingCard & {
  description: string;
  host_id: number;
  created_at: string;
  reviews: Review[];
  rating_categories: Record<string, number>;
};

export type PaginatedListings = {
  items: ListingCard[];
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
};

export type PriceBreakdown = {
  currency: string;
  nights: number;
  price_per_night: number;
  nights_subtotal: number;
  cleaning_fee: number;
  service_fee_pct: number;
  service_fee: number;
  total: number;
};

export type AvailabilityOut = {
  listing_id: number;
  month: string;
  days: { date: string; available: boolean }[];
  blocked_ranges: { check_in: string; check_out: string }[];
};

export type Booking = {
  id: number;
  listing_id: number;
  guest_id: number;
  check_in: string;
  check_out: string;
  guests: number;
  status: string;
  total_price: number;
  created_at: string;
  listing: ListingCard | Record<string, unknown>;
  guest: Record<string, unknown>;
  price_breakdown?: PriceBreakdown | null;
  review?: {
    id: number;
    rating: number;
    text: string;
    cleanliness: number;
    accuracy: number;
    checkin: number;
    communication: number;
    location: number;
    value: number;
  } | null;
};

export type WishlistSummary = {
  id: number;
  name: string;
  saved_count: number;
  cover_url: string | null;
  listing_ids: number[];
};

export type WishlistDetail = WishlistSummary & {
  listings: ListingCard[];
};

export type HostDashboard = {
  listings: ListingCard[];
  bookings: Booking[];
};

export type ListingSearchParams = {
  location?: string;
  min_price?: number;
  max_price?: number;
  property_type?: string;
  amenities?: string;
  guests?: number;
  place?: string;
  min_bedrooms?: number;
  min_beds?: number;
  min_bathrooms?: number;
  guest_favourite?: boolean;
  category?: string;
  check_in?: string;
  check_out?: string;
  page?: number;
  page_size?: number;
};

export type HostListingPayload = {
  host_id: number;
  title: string;
  description: string;
  property_type: string;
  location_city: string;
  location_area?: string | null;
  country?: string;
  lat: number;
  lng: number;
  price_per_night: number;
  currency?: string;
  cleaning_fee?: number;
  service_fee_pct?: number;
  max_guests?: number;
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  guest_favourite?: boolean;
  photo_urls?: string[];
  amenity_ids?: number[];
  slug?: string | null;
};
