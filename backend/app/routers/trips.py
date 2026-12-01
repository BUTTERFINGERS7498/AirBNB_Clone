from __future__ import annotations

from datetime import date
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.deps import get_user_or_404
from app.models import Booking, Listing, Review
from app.serializers import booking_dict

router = APIRouter(prefix="/api/trips", tags=["trips"])


# --- schemas (beside router) ---


class TripReview(BaseModel):
    id: int
    rating: float
    text: str
    cleanliness: float
    accuracy: float
    checkin: float
    communication: float
    location: float
    value: float


class TripOut(BaseModel):
    id: int
    listing_id: int
    guest_id: int
    check_in: str
    check_out: str
    guests: int
    status: str
    total_price: int
    created_at: str
    listing: dict
    guest: dict
    review: TripReview | None = None


@router.get("", response_model=list[TripOut])
def list_trips(
    db: Annotated[Session, Depends(get_db)],
    guest_id: int = Query(..., description="Guest user id"),
) -> list[dict]:
    get_user_or_404(db, guest_id)
    bookings = db.scalars(
        select(Booking)
        .where(Booking.guest_id == guest_id)
        .options(
            selectinload(Booking.listing).selectinload(Listing.photos),
            selectinload(Booking.guest),
        )
        .order_by(Booking.check_in.desc())
    ).all()
    rows = []
    for booking in bookings:
        row = booking_dict(booking)
        review = None
        if booking.check_out <= date.today():
            review = db.scalar(
                select(Review)
                .where(Review.listing_id == booking.listing_id, Review.author_id == booking.guest_id)
                .order_by(Review.id.desc())
            )
        row["review"] = (
            None
            if review is None
            else {
                "id": review.id,
                "rating": review.rating,
                "text": review.text,
                "cleanliness": review.cleanliness,
                "accuracy": review.accuracy,
                "checkin": review.checkin,
                "communication": review.communication,
                "location": review.location,
                "value": review.value,
            }
        )
        rows.append(row)
    return rows
