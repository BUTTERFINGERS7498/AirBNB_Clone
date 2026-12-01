from __future__ import annotations

from sqlalchemy import func, select
from sqlalchemy.orm import Session, selectinload

from app.models import Booking, Listing, Review


def avg_rating(db: Session, listing_id: int) -> float | None:
    value = db.scalar(select(func.avg(Review.rating)).where(Review.listing_id == listing_id))
    return round(float(value), 2) if value is not None else None


def review_count(db: Session, listing_id: int) -> int:
    return int(db.scalar(select(func.count()).select_from(Review).where(Review.listing_id == listing_id)) or 0)


def rating_stats(db: Session, listing_ids: list[int]) -> dict[int, tuple[float | None, int]]:
    if not listing_ids:
        return {}
    rows = db.execute(
        select(Review.listing_id, func.avg(Review.rating), func.count())
        .where(Review.listing_id.in_(listing_ids))
        .group_by(Review.listing_id)
    ).all()
    return {row[0]: (round(float(row[1]), 2), int(row[2])) for row in rows}


def listing_card(
    db: Session,
    listing: Listing,
    rating: tuple[float | None, int] | None = None,
) -> dict:
    photos = sorted(listing.photos, key=lambda p: p.sort_order)
    if rating is None:
        rating_avg = avg_rating(db, listing.id)
        reviews = review_count(db, listing.id)
    else:
        rating_avg, reviews = rating
    return {
        "id": listing.id,
        "slug": listing.slug,
        "title": listing.title,
        "property_type": listing.property_type,
        "location_city": listing.location_city,
        "location_area": listing.location_area,
        "country": listing.country,
        "lat": listing.lat,
        "lng": listing.lng,
        "price_per_night": listing.price_per_night,
        "currency": listing.currency,
        "cleaning_fee": listing.cleaning_fee,
        "service_fee_pct": listing.service_fee_pct,
        "max_guests": listing.max_guests,
        "bedrooms": listing.bedrooms,
        "beds": listing.beds,
        "bathrooms": listing.bathrooms,
        "guest_favourite": listing.guest_favourite,
        "photo_urls": [p.url for p in photos],
        "amenities": [{"id": a.id, "name": a.name, "icon": a.icon} for a in listing.amenities],
        "rating_avg": rating_avg,
        "review_count": reviews,
        "host": {
            "id": listing.host.id,
            "name": listing.host.name,
            "avatar_url": listing.host.avatar_url,
            "is_superhost": listing.host.is_superhost,
            "years_hosting": listing.host.years_hosting,
            "bio": listing.host.bio,
        },
    }


def listing_detail(db: Session, listing: Listing) -> dict:
    card = listing_card(db, listing)
    reviews = sorted(listing.reviews, key=lambda r: r.created_at, reverse=True)
    category_avgs = {}
    if reviews:
        for field in ("cleanliness", "accuracy", "checkin", "communication", "location", "value"):
            category_avgs[field] = round(sum(getattr(r, field) for r in reviews) / len(reviews), 2)
    card.update(
        {
            "description": listing.description,
            "host_id": listing.host_id,
            "created_at": listing.created_at.isoformat(),
            "reviews": [
                {
                    "id": r.id,
                    "rating": r.rating,
                    "text": r.text,
                    "created_at": r.created_at.isoformat(),
                    "cleanliness": r.cleanliness,
                    "accuracy": r.accuracy,
                    "checkin": r.checkin,
                    "communication": r.communication,
                    "location": r.location,
                    "value": r.value,
                    "author": {
                        "id": r.author.id,
                        "name": r.author.name,
                        "avatar_url": r.author.avatar_url,
                    },
                }
                for r in reviews
            ],
            "rating_categories": category_avgs,
        }
    )
    return card


def load_listing_query():
    return select(Listing).options(
        selectinload(Listing.photos),
        selectinload(Listing.amenities),
        selectinload(Listing.host),
        selectinload(Listing.reviews).selectinload(Review.author),
    )


def booking_dict(booking: Booking) -> dict:
    return {
        "id": booking.id,
        "listing_id": booking.listing_id,
        "guest_id": booking.guest_id,
        "check_in": booking.check_in.isoformat(),
        "check_out": booking.check_out.isoformat(),
        "guests": booking.guests,
        "status": booking.status,
        "total_price": booking.total_price,
        "created_at": booking.created_at.isoformat(),
        "listing": {
            "id": booking.listing.id,
            "slug": booking.listing.slug,
            "title": booking.listing.title,
            "location_city": booking.listing.location_city,
            "location_area": booking.listing.location_area,
            "photo_urls": [p.url for p in sorted(booking.listing.photos, key=lambda x: x.sort_order)],
            "price_per_night": booking.listing.price_per_night,
            "currency": booking.listing.currency,
            "lat": booking.listing.lat,
            "lng": booking.listing.lng,
        },
        "guest": {
            "id": booking.guest.id,
            "name": booking.guest.name,
            "email": booking.guest.email,
            "avatar_url": booking.guest.avatar_url,
        },
    }
