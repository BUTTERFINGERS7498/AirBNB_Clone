import SearchPageClient from "@/components/SearchPageClient";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { fetchCategories, fetchListings } from "@/lib/api";
import { deslugifyQuery, nightsBetween } from "@/lib/format";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ query: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function one(v: string | string[] | undefined): string | undefined {
  if (Array.isArray(v)) return v[0];
  return v;
}

export default async function SearchResultsPage({ params, searchParams }: PageProps) {
  const { query } = await params;
  const sp = await searchParams;
  const location = one(sp.location) || deslugifyQuery(query);
  const checkIn = one(sp.check_in);
  const checkOut = one(sp.check_out);
  const guests = one(sp.guests) ? Number(one(sp.guests)) : undefined;
  const page = Number(one(sp.page) || 1);
  const minPrice = one(sp.min_price) ? Number(one(sp.min_price)) : undefined;
  const maxPrice = one(sp.max_price) ? Number(one(sp.max_price)) : undefined;
  const luxe = one(sp.luxe) === "1";
  const propertyType = luxe ? "Luxe" : one(sp.property_type);
  const amenities = one(sp.amenities);
  const place = one(sp.place);
  const minBedrooms = one(sp.min_bedrooms) ? Number(one(sp.min_bedrooms)) : undefined;
  const minBeds = one(sp.min_beds) ? Number(one(sp.min_beds)) : undefined;
  const minBathrooms = one(sp.min_bathrooms) ? Number(one(sp.min_bathrooms)) : undefined;
  const guestFavourite = one(sp.guest_favourite) === "1";
  const category = one(sp.category);

  let data = {
    items: [] as Awaited<ReturnType<typeof fetchListings>>["items"],
    page: 1,
    page_size: 18,
    total: 0,
    total_pages: 0,
  };
  let error: string | null = null;
  let categories: Awaited<ReturnType<typeof fetchCategories>> = [];

  try {
    categories = await fetchCategories();
  } catch {
    categories = [];
  }

  try {
    data = await fetchListings({
      location,
      check_in: checkIn,
      check_out: checkOut,
      guests,
      page,
      page_size: 18,
      min_price: minPrice,
      max_price: maxPrice,
      property_type: propertyType,
      amenities,
      place,
      min_bedrooms: minBedrooms,
      min_beds: minBeds,
      min_bathrooms: minBathrooms,
      guest_favourite: guestFavourite || undefined,
      category,
    });
  } catch (err) {
    error = err instanceof Error ? err.message : "Search failed";
  }

  const nights =
    checkIn && checkOut ? Math.max(1, nightsBetween(checkIn, checkOut)) : 2;

  return (
    <>
      <Header
        compact
        initialWhere={location}
        initialCheckIn={checkIn}
        initialCheckOut={checkOut}
        initialGuests={guests}
      />
      <SearchPageClient
        querySlug={location}
        location={location}
        listings={data.items}
        page={data.page}
        total={data.total}
        totalPages={data.total_pages}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
        nights={nights}
        initialFilters={{
          min_price: minPrice,
          max_price: maxPrice,
          property_type: luxe ? undefined : propertyType,
          amenities: amenities ? amenities.split(",") : [],
          place: place === "room" || place === "entire" ? place : "",
          bedrooms: minBedrooms,
          beds: minBeds,
          bathrooms: minBathrooms,
          guest_favourite: guestFavourite,
          luxe,
        }}
        categories={categories}
        activeCategory={category}
        error={error}
      />
      <Footer />
    </>
  );
}
