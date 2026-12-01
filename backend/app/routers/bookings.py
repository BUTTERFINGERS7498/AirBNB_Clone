from __future__ import annotations

from datetime import date
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.deps import get_user_or_404
from app.models import Booking, Listing
from app.pricing import dates_overlap, price_breakdown
from app.serializers import booking_dict

router = APIRouter(prefix="/api/bookings", tags=["bookings"])


# --- schemas (beside router) ---


class BookingCreate(BaseModel):
    guest_id: int
    listing_id: int
    check_in: date
    check_out: date
    guests: int = Field(ge=1)


class BookingOut(BaseModel):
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
    price_breakdown: dict | None = None


def _has_overlap(db: Session, listing_id: int, check_in: date, check_out: date) -> bool:
    bookings = db.scalars(
        select(Booking).where(
            Booking.listing_id == listing_id,
            Booking.status.in_(("confirmed", "pending")),
        )
    ).all()
    return any(dates_overlap(check_in, check_out, b.check_in, b.check_out) for b in bookings)


@router.post("", response_model=BookingOut, status_code=201)
def create_booking(payload: BookingCreate, db: Annotated[Session, Depends(get_db)]) -> dict:
    if payload.check_out <= payload.check_in:
        raise HTTPException(status_code=422, detail="check_out must be after check_in")

    listing = db.get(Listing, payload.listing_id)
    if listing is None:
        raise HTTPException(status_code=404, detail="Listing not found")

    guest = get_user_or_404(db, payload.guest_id)

    if payload.guests > listing.max_guests:
        raise HTTPException(
            status_code=422,
            detail=f"guests exceed listing max_guests ({listing.max_guests})",
        )

    if _has_overlap(db, listing.id, payload.check_in, payload.check_out):
        raise HTTPException(status_code=409, detail="Listing is unavailable for the selected dates")

    breakdown = price_breakdown(
        price_per_night=listing.price_per_night,
        cleaning_fee=listing.cleaning_fee,
        service_fee_pct=listing.service_fee_pct,
        check_in=payload.check_in,
        check_out=payload.check_out,
        currency=listing.currency,
    )

    booking = Booking(
        listing_id=listing.id,
        guest_id=guest.id,
        check_in=payload.check_in,
        check_out=payload.check_out,
        guests=payload.guests,
        status="confirmed",
        total_price=breakdown["total"],
    )
    db.add(booking)
    db.commit()

    booking = db.scalars(
        select(Booking)
        .where(Booking.id == booking.id)
        .options(
            selectinload(Booking.listing).selectinload(Listing.photos),
            selectinload(Booking.guest),
        )
    ).one()
    result = booking_dict(booking)
    result["price_breakdown"] = breakdown
    return result
