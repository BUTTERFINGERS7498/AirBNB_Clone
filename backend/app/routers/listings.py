from __future__ import annotations

import calendar
from datetime import date, datetime, timedelta
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.models import Amenity, Booking, Listing, ListingCategory
from app.pricing import price_breakdown
from app.serializers import listing_card, listing_detail, load_listing_query, rating_stats

router = APIRouter(prefix="/api/listings", tags=["listings"])


# --- schemas (beside router) ---


class AmenityOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    icon: str


class HostOut(BaseModel):
    id: int
    name: str
    avatar_url: str | None = None
    is_superhost: bool = False
    years_hosting: int = 0
    bio: str | None = None


class ListingCardOut(BaseModel):
    id: int
    slug: str
    title: str
    property_type: str
    location_city: str
    location_area: str | None = None
    country: str
    lat: float
    lng: float
    price_per_night: int
    currency: str
    cleaning_fee: int
    service_fee_pct: float
    max_guests: int
    bedrooms: int
    beds: int
    bathrooms: float
    guest_favourite: bool
    photo_urls: list[str]
    amenities: list[AmenityOut]
    rating_avg: float | None = None
    review_count: int = 0
    host: HostOut


class ReviewAuthorOut(BaseModel):
    id: int
    name: str
    avatar_url: str | None = None


class ReviewOut(BaseModel):
    id: int
    rating: float
    text: str
    created_at: str
    cleanliness: float
    accuracy: float
    checkin: float
    communication: float
    location: float
    value: float
    author: ReviewAuthorOut


class ListingDetailOut(ListingCardOut):
    description: str
    host_id: int
    created_at: str
    reviews: list[ReviewOut]
    rating_categories: dict[str, float] = Field(default_factory=dict)


class PaginatedListings(BaseModel):
    items: list[ListingCardOut]
    page: int
    page_size: int
    total: int
    total_pages: int


class PriceBreakdownOut(BaseModel):
    currency: str
    nights: int
    price_per_night: int
    nights_subtotal: int
    cleaning_fee: int
    service_fee_pct: float
    service_fee: int
    total: int


class AvailabilityDay(BaseModel):
    date: str
    available: bool


class AvailabilityOut(BaseModel):
    listing_id: int
    month: str
    days: list[AvailabilityDay]
    blocked_ranges: list[dict[str, str]]


def _parse_month(month: str) -> tuple[int, int]:
    try:
        parsed = datetime.strptime(month, "%Y-%m")
        return parsed.year, parsed.month
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="month must be YYYY-MM") from exc


@router.get("", response_model=PaginatedListings)
def search_listings(
    db: Annotated[Session, Depends(get_db)],
    location: str | None = None,
    min_price: int | None = None,
    max_price: int | None = None,
    property_type: str | None = None,
    amenities: str | None = Query(default=None, description="Comma-separated amenity names or ids"),
    guests: int | None = None,
    place: str | None = None,
    min_bedrooms: int | None = None,
    min_beds: int | None = None,
    min_bathrooms: float | None = None,
    guest_favourite: bool | None = None,
    category: str | None = None,
    check_in: date | None = None,
    check_out: date | None = None,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=18, ge=1, le=50),
) -> dict:
    if (check_in is None) ^ (check_out is None):
        raise HTTPException(status_code=422, detail="Provide both check_in and check_out, or neither")
    if check_in and check_out and check_out <= check_in:
        raise HTTPException(status_code=422, detail="check_out must be after check_in")

    stmt = select(Listing.id)

    if location:
        like = f"%{location.strip()}%"
        stmt = stmt.where(
            or_(
                Listing.location_city.ilike(like),
                Listing.location_area.ilike(like),
                Listing.title.ilike(like),
                Listing.country.ilike(like),
            )
        )
    if min_price is not None:
        stmt = stmt.where(Listing.price_per_night >= min_price)
    if max_price is not None:
        stmt = stmt.where(Listing.price_per_night <= max_price)
    if property_type:
        stmt = stmt.where(Listing.property_type.ilike(property_type.strip()))
    if guests is not None:
        stmt = stmt.where(Listing.max_guests >= guests)
    if place == "room":
        stmt = stmt.where(Listing.property_type.ilike("%room%"))
    elif place == "entire":
        stmt = stmt.where(~Listing.property_type.ilike("%room%"))
    if min_bedrooms is not None:
        stmt = stmt.where(Listing.bedrooms >= min_bedrooms)
    if min_beds is not None:
        stmt = stmt.where(Listing.beds >= min_beds)
    if min_bathrooms is not None:
        stmt = stmt.where(Listing.bathrooms >= min_bathrooms)
    if guest_favourite:
        stmt = stmt.where(Listing.guest_favourite.is_(True))
    if category:
        tagged = select(ListingCategory.listing_id).where(ListingCategory.slug == category.strip())
        stmt = stmt.where(Listing.id.in_(tagged))
    if check_in and check_out:
        busy = select(Booking.listing_id).where(
            Booking.status.in_(("confirmed", "pending")),
            Booking.check_in < check_out,
            Booking.check_out > check_in,
        )
        stmt = stmt.where(Listing.id.not_in(busy))

    if amenities:
        tokens = [t.strip() for t in amenities.split(",") if t.strip()]
        if tokens:
            ids = [int(t) for t in tokens if t.isdigit()]
            names = [t for t in tokens if not t.isdigit()]
            amenity_filters = []
            if ids:
                amenity_filters.append(Amenity.id.in_(ids))
            if names:
                amenity_filters.append(Amenity.name.in_(names))
            needed = len(tokens)
            stmt = (
                stmt.join(Listing.amenities)
                .where(or_(*amenity_filters) if amenity_filters else True)
                .group_by(Listing.id)
                .having(func.count(Amenity.id.distinct()) >= needed)
            )

    total = int(db.scalar(select(func.count()).select_from(stmt.subquery())) or 0)
    total_pages = max(1, (total + page_size - 1) // page_size) if total else 0
    start = (page - 1) * page_size
    page_ids = list(db.scalars(stmt.order_by(Listing.id).offset(start).limit(page_size)).all())
    items: list[dict] = []
    if page_ids:
        rows = list(
            db.scalars(
                select(Listing)
                .where(Listing.id.in_(page_ids))
                .options(
                    selectinload(Listing.photos),
                    selectinload(Listing.amenities),
                    selectinload(Listing.host),
                )
            ).unique().all()
        )
        order = {listing_id: index for index, listing_id in enumerate(page_ids)}
        rows.sort(key=lambda row: order[row.id])
        stats = rating_stats(db, page_ids)
        items = [listing_card(db, row, stats.get(row.id, (None, 0))) for row in rows]

    return {
        "items": items,
        "page": page,
        "page_size": page_size,
        "total": total,
        "total_pages": total_pages,
    }


@router.get("/{id_or_slug}", response_model=ListingDetailOut)
def get_listing(id_or_slug: str, db: Annotated[Session, Depends(get_db)]) -> dict:
    stmt = load_listing_query()
    if id_or_slug.isdigit():
        stmt = stmt.where(Listing.id == int(id_or_slug))
    else:
        stmt = stmt.where(Listing.slug == id_or_slug)
    listing = db.scalars(stmt).unique().first()
    if listing is None:
        raise HTTPException(status_code=404, detail="Listing not found")
    return listing_detail(db, listing)


@router.get("/{listing_id}/availability", response_model=AvailabilityOut)
def get_availability(
    listing_id: int,
    db: Annotated[Session, Depends(get_db)],
    month: str = Query(..., description="YYYY-MM"),
) -> dict:
    listing = db.get(Listing, listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="Listing not found")

    year, month_num = _parse_month(month)
    _, last_day = calendar.monthrange(year, month_num)
    month_start = date(year, month_num, 1)
    month_end_exclusive = date(year, month_num, last_day) + timedelta(days=1)

    bookings = db.scalars(
        select(Booking).where(
            Booking.listing_id == listing_id,
            Booking.status.in_(("confirmed", "pending")),
            Booking.check_in < month_end_exclusive,
            Booking.check_out > month_start,
        )
    ).all()

    blocked = [{"check_in": b.check_in.isoformat(), "check_out": b.check_out.isoformat()} for b in bookings]
    days: list[dict] = []
    for day_num in range(1, last_day + 1):
        d = date(year, month_num, day_num)
        available = True
        for b in bookings:
            if b.check_in <= d < b.check_out:
                available = False
                break
        days.append({"date": d.isoformat(), "available": available})

    return {
        "listing_id": listing_id,
        "month": month,
        "days": days,
        "blocked_ranges": blocked,
    }


@router.get("/{listing_id}/price-breakdown", response_model=PriceBreakdownOut)
def get_price_breakdown(
    listing_id: int,
    check_in: date,
    check_out: date,
    db: Annotated[Session, Depends(get_db)],
) -> dict:
    listing = db.get(Listing, listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="Listing not found")
    if check_out <= check_in:
        raise HTTPException(status_code=422, detail="check_out must be after check_in")
    try:
        return price_breakdown(
            price_per_night=listing.price_per_night,
            cleaning_fee=listing.cleaning_fee,
            service_fee_pct=listing.service_fee_pct,
            check_in=check_in,
            check_out=check_out,
            currency=listing.currency,
        )
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
