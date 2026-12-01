"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import CategoryRow from "@/components/CategoryRow";
import FiltersModal, { type FiltersState } from "@/components/FiltersModal";
import ListingGrid from "@/components/ListingGrid";
import MapPanel from "@/components/MapPanel";
import Pagination from "@/components/Pagination";
import type { Category, ListingCard } from "@/lib/types";

type SearchPageClientProps = {
  querySlug: string;
  location: string;
  listings: ListingCard[];
  page: number;
  total: number;
  totalPages: number;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  nights: number;
  initialFilters: FiltersState;
  categories: Category[];
  activeCategory?: string;
  error?: string | null;
};

export default function SearchPageClient({
  querySlug,
  location,
  listings,
  page,
  total,
  totalPages,
  checkIn,
  checkOut,
  guests,
  nights,
  initialFilters,
  categories,
  activeCategory,
  error,
}: SearchPageClientProps) {
  const router = useRouter();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filterSlot, setFilterSlot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setFilterSlot(document.getElementById("header-filters-slot"));
  }, []);

  function makeHref(nextPage: number, filters?: FiltersState) {
    const f = filters ?? initialFilters;
    const params = new URLSearchParams();
    if (checkIn) params.set("check_in", checkIn);
    if (checkOut) params.set("check_out", checkOut);
    if (guests) params.set("guests", String(guests));
    if (f.min_price != null) params.set("min_price", String(f.min_price));
    if (f.max_price != null) params.set("max_price", String(f.max_price));
    if (f.luxe) params.set("luxe", "1");
    else if (f.property_type) params.set("property_type", f.property_type);
    if (f.amenities?.length) params.set("amenities", f.amenities.join(","));
    if (f.place) params.set("place", f.place);
    if (f.bedrooms) params.set("min_bedrooms", String(f.bedrooms));
    if (f.beds) params.set("min_beds", String(f.beds));
    if (f.bathrooms) params.set("min_bathrooms", String(f.bathrooms));
    if (f.guest_favourite) params.set("guest_favourite", "1");
    if (activeCategory) params.set("category", activeCategory);
    params.set("page", String(nextPage));
    return `/s/${encodeURIComponent(querySlug)}?${params.toString()}`;
  }

  const filterCount = [
    initialFilters.min_price != null || initialFilters.max_price != null,
    Boolean(initialFilters.place),
    Boolean(initialFilters.property_type),
    Boolean(initialFilters.amenities?.length),
    Boolean(initialFilters.bedrooms),
    Boolean(initialFilters.beds),
    Boolean(initialFilters.bathrooms),
    Boolean(initialFilters.guest_favourite),
    Boolean(initialFilters.luxe),
  ].filter(Boolean).length;

  const filterButton = (
    <button type="button" className={`header-filters ${filterCount ? "on" : ""}`} onClick={() => setFiltersOpen(true)}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <circle cx="5" cy="4" r="1.5" fill="#fff" stroke="currentColor" />
        <circle cx="11" cy="8" r="1.5" fill="#fff" stroke="currentColor" />
        <circle cx="7" cy="12" r="1.5" fill="#fff" stroke="currentColor" />
      </svg>
      Filters
      {filterCount ? <span className="header-filters-count">{filterCount}</span> : null}
    </button>
  );

  const activeName = categories.find((item) => item.slug === activeCategory)?.name;

  function selectCategory(slug: string | null) {
    const params = new URLSearchParams();
    if (checkIn) params.set("check_in", checkIn);
    if (checkOut) params.set("check_out", checkOut);
    if (guests) params.set("guests", String(guests));
    if (initialFilters.min_price != null) params.set("min_price", String(initialFilters.min_price));
    if (initialFilters.max_price != null) params.set("max_price", String(initialFilters.max_price));
    if (initialFilters.luxe) params.set("luxe", "1");
    else if (initialFilters.property_type) params.set("property_type", initialFilters.property_type);
    if (initialFilters.amenities?.length) params.set("amenities", initialFilters.amenities.join(","));
    if (initialFilters.place) params.set("place", initialFilters.place);
    if (initialFilters.bedrooms) params.set("min_bedrooms", String(initialFilters.bedrooms));
    if (initialFilters.beds) params.set("min_beds", String(initialFilters.beds));
    if (initialFilters.bathrooms) params.set("min_bathrooms", String(initialFilters.bathrooms));
    if (initialFilters.guest_favourite) params.set("guest_favourite", "1");
    if (slug) params.set("category", slug);
    params.set("page", "1");
    router.push(`/s/${encodeURIComponent(querySlug)}?${params.toString()}`);
  }

  return (
    <>
    <div className="search-categories">
      <CategoryRow categories={categories} activeSlug={activeCategory} onSelect={selectCategory} />
    </div>
    <div className="search-layout">
      <section className="search-results">
        <div className="search-toolbar">
          <div>
            <h1>
              {total > 0
                ? `Over ${total.toLocaleString("en-IN")} homes`
                : `Search results for ${location}`}
            </h1>
            <p className="search-sub">Prices include all fees</p>
          </div>
        </div>

        {error ? (
          <div className="error-banner" role="alert">
            {error}
          </div>
        ) : (
          <>
            <ListingGrid
              listings={listings}
              checkIn={checkIn}
              checkOut={checkOut}
              nights={nights}
              emptyTitle={activeName ? `No ${activeName.toLowerCase()} in ${location}` : `No homes found in ${location}`}
              emptyHint="Try another category or clear the filters."
            />
            <Pagination
              page={page}
              totalPages={totalPages}
              makeHref={(p) => makeHref(p)}
            />
          </>
        )}
      </section>
      <MapPanel listings={listings} />

      {filterSlot ? createPortal(filterButton, filterSlot) : null}
      <FiltersModal
        open={filtersOpen}
        initial={initialFilters}
        location={location}
        nights={nights}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
        category={activeCategory}
        onClose={() => setFiltersOpen(false)}
        onApply={(filters) => {
          setFiltersOpen(false);
          router.push(makeHref(1, filters));
        }}
      />
    </div>
    </>
  );
}
