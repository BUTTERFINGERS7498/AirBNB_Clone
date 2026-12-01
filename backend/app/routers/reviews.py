from __future__ import annotations

from datetime import date
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.deps import get_user_or_404
from app.models import Booking, Listing, Review

router = APIRouter(prefix="/api/reviews", tags=["reviews"])


class ReviewIn(BaseModel):
    guest_id: int
    listing_id: int
    rating: float = Field(ge=1, le=5)
    text: str = Field(min_length=10, max_length=1000)
    cleanliness: float = Field(default=5, ge=1, le=5)
    accuracy: float = Field(default=5, ge=1, le=5)
    checkin: float = Field(default=5, ge=1, le=5)
    communication: float = Field(default=5, ge=1, le=5)
    location: float = Field(default=5, ge=1, le=5)
    value: float = Field(default=5, ge=1, le=5)


class ReviewOut(BaseModel):
    id: int
    listing_id: int
    rating: float
    text: str
    cleanliness: float
    accuracy: float
    checkin: float
    communication: float
    location: float
    value: float


@router.post("", response_model=ReviewOut)
def create_review(body: ReviewIn, db: Annotated[Session, Depends(get_db)]) -> Review:
    get_user_or_404(db, body.guest_id)
    listing = db.get(Listing, body.listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="Listing not found")

    stayed = db.scalar(
        select(Booking).where(
            Booking.guest_id == body.guest_id,
            Booking.listing_id == body.listing_id,
            Booking.status == "confirmed",
            Booking.check_out <= date.today(),
        )
    )
    if stayed is None:
        raise HTTPException(status_code=400, detail="You can review a place after the stay ends")

    existing = db.scalar(
        select(Review).where(Review.listing_id == body.listing_id, Review.author_id == body.guest_id)
    )
    if existing is not None:
        raise HTTPException(status_code=409, detail="You already reviewed this stay")

    review = Review(
        listing_id=body.listing_id,
        author_id=body.guest_id,
        rating=body.rating,
        text=body.text.strip(),
        cleanliness=body.cleanliness,
        accuracy=body.accuracy,
        checkin=body.checkin,
        communication=body.communication,
        location=body.location,
        value=body.value,
    )
    db.add(review)
    db.commit()
    db.refresh(review)
    return review
