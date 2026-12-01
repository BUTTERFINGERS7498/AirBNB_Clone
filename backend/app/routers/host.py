from __future__ import annotations

import re
from datetime import datetime, timezone
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, Field
from sqlalchemy import delete as sql_delete
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.deps import get_user_or_404, require_host
from app.models import (
    Amenity,
    Booking,
    Listing,
    ListingAmenity,
    ListingCategory,
    ListingPhoto,
    Review,
    WishlistItem,
)
from app.serializers import booking_dict, listing_card, load_listing_query, rating_stats

router = APIRouter(prefix="/api/host/listings", tags=["host"])


# --- schemas (beside router) ---


class HostListingCreate(BaseModel):
    host_id: int
    title: str = Field(min_length=3, max_length=255)
    description: str = Field(min_length=10)
    property_type: str
    location_city: str
    location_area: str | None = None
    country: str = "India"
    lat: float
    lng: float
    price_per_night: int = Field(gt=0)
    currency: str = "INR"
    cleaning_fee: int = Field(ge=0, default=0)
    service_fee_pct: float = Field(ge=0, le=1, default=0.14)
    max_guests: int = Field(ge=1, default=2)
    bedrooms: int = Field(ge=0, default=1)
    beds: int = Field(ge=1, default=1)
    bathrooms: float = Field(gt=0, default=1.0)
    guest_favourite: bool = False
    photo_urls: list[str] = Field(default_factory=list)
    amenity_ids: list[int] = Field(default_factory=list)
    slug: str | None = None


class HostListingUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    property_type: str | None = None
    location_city: str | None = None
    location_area: str | None = None
    country: str | None = None
    lat: float | None = None
    lng: float | None = None
    price_per_night: int | None = Field(default=None, gt=0)
    cleaning_fee: int | None = Field(default=None, ge=0)
    service_fee_pct: float | None = Field(default=None, ge=0, le=1)
    max_guests: int | None = Field(default=None, ge=1)
    bedrooms: int | None = None
    beds: int | None = None
    bathrooms: float | None = None
    guest_favourite: bool | None = None
    photo_urls: list[str] | None = None
    amenity_ids: list[int] | None = None


class HostDashboardOut(BaseModel):
    listings: list[dict]
    bookings: list[dict]


def _slugify(title: str) -> str:
    base = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    return base or "listing"


def _unique_slug(db: Session, title: str, preferred: str | None = None) -> str:
    base = preferred or _slugify(title)
    candidate = base
    i = 2
    while db.scalar(select(Listing.id).where(Listing.slug == candidate)):
        candidate = f"{base}-{i}"
        i += 1
    return candidate


def _set_photos(listing: Listing, urls: list[str]) -> None:
    listing.photos.clear()
    for i, url in enumerate(urls):
        listing.photos.append(ListingPhoto(url=url, sort_order=i))


def _set_amenities(db: Session, listing: Listing, amenity_ids: list[int]) -> None:
    if not amenity_ids:
        listing.amenities = []
        return
    amenities = list(db.scalars(select(Amenity).where(Amenity.id.in_(amenity_ids))).all())
    if len(amenities) != len(set(amenity_ids)):
        raise HTTPException(status_code=422, detail="One or more amenity_ids are invalid")
    listing.amenities = amenities


def _owned_listing(db: Session, listing_id: int, host_id: int) -> Listing:
    listing = db.scalars(
        load_listing_query().where(Listing.id == listing_id)
    ).unique().first()
    if listing is None:
        raise HTTPException(status_code=404, detail="Listing not found")
    if listing.host_id != host_id:
        raise HTTPException(status_code=403, detail="Not the owner of this listing")
    return listing


@router.get("")
def list_host_dashboard(
    db: Annotated[Session, Depends(get_db)],
    host_id: int = Query(...),
) -> dict:
    host = get_user_or_404(db, host_id)
    require_host(host)

    listings = list(
        db.scalars(load_listing_query().where(Listing.host_id == host_id)).unique().all()
    )
    listing_ids = [lst.id for lst in listings]
    bookings: list[Booking] = []
    if listing_ids:
        bookings = list(
            db.scalars(
                select(Booking)
                .where(Booking.listing_id.in_(listing_ids))
                .options(
                    selectinload(Booking.listing).selectinload(Listing.photos),
                    selectinload(Booking.guest),
                )
                .order_by(Booking.check_in.desc())
            ).all()
        )

    stats = rating_stats(db, listing_ids)
    return {
        "listings": [listing_card(db, lst, stats.get(lst.id, (None, 0))) for lst in listings],
        "bookings": [booking_dict(b) for b in bookings],
    }


@router.post("", status_code=201)
def create_listing(payload: HostListingCreate, db: Annotated[Session, Depends(get_db)]) -> dict:
    host = get_user_or_404(db, payload.host_id)
    require_host(host)

    listing = Listing(
        host_id=host.id,
        slug=_unique_slug(db, payload.title, payload.slug),
        title=payload.title,
        description=payload.description,
        property_type=payload.property_type,
        location_city=payload.location_city,
        location_area=payload.location_area,
        country=payload.country,
        lat=payload.lat,
        lng=payload.lng,
        price_per_night=payload.price_per_night,
        currency=payload.currency or "INR",
        cleaning_fee=payload.cleaning_fee,
        service_fee_pct=payload.service_fee_pct,
        max_guests=payload.max_guests,
        bedrooms=payload.bedrooms,
        beds=payload.beds,
        bathrooms=payload.bathrooms,
        guest_favourite=payload.guest_favourite,
        created_at=datetime.now(timezone.utc),
    )
    _set_photos(listing, payload.photo_urls)
    _set_amenities(db, listing, payload.amenity_ids)
    db.add(listing)
    db.commit()

    listing = db.scalars(load_listing_query().where(Listing.id == listing.id)).unique().one()
    return listing_card(db, listing)


@router.put("/{listing_id}")
def update_listing(
    listing_id: int,
    payload: HostListingUpdate,
    db: Annotated[Session, Depends(get_db)],
    host_id: int = Query(...),
) -> dict:
    host = get_user_or_404(db, host_id)
    require_host(host)
    listing = _owned_listing(db, listing_id, host_id)

    data = payload.model_dump(exclude_unset=True)
    photo_urls = data.pop("photo_urls", None)
    amenity_ids = data.pop("amenity_ids", None)
    for key, value in data.items():
        setattr(listing, key, value)
    if photo_urls is not None:
        _set_photos(listing, photo_urls)
    if amenity_ids is not None:
        _set_amenities(db, listing, amenity_ids)

    db.commit()
    listing = db.scalars(load_listing_query().where(Listing.id == listing_id)).unique().one()
    return listing_card(db, listing)


@router.delete("/{listing_id}", status_code=204)
def delete_listing(
    listing_id: int,
    db: Annotated[Session, Depends(get_db)],
    host_id: int = Query(...),
) -> None:
    host = get_user_or_404(db, host_id)
    require_host(host)
    listing = _owned_listing(db, listing_id, host_id)
    owned_id = listing.id
    # Category links have no ORM cascade, and SQLite rejects the parent delete
    # while bookings, reviews, or wishlist rows still reference the listing.
    db.expunge_all()
    for model in (ListingPhoto, ListingAmenity, ListingCategory, Review, Booking, WishlistItem):
        db.execute(sql_delete(model).where(model.listing_id == owned_id))
    db.execute(sql_delete(Listing).where(Listing.id == owned_id))
    db.commit()
