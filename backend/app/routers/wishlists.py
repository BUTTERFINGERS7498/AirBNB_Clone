from __future__ import annotations

from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.deps import get_user_or_404, require_user_id
from app.models import Listing, Wishlist, WishlistItem
from app.serializers import listing_card, load_listing_query

router = APIRouter(prefix="/api/wishlists", tags=["wishlists"])


class WishlistCreate(BaseModel):
    name: str = Field(min_length=1, max_length=50)
    user_id: int | None = None
    listing_id: int | None = None


class WishlistItemAdd(BaseModel):
    listing_id: int
    user_id: int | None = None


class WishlistOut(BaseModel):
    id: int
    name: str
    saved_count: int
    cover_url: str | None
    listing_ids: list[int]


def _summary(wishlist: Wishlist) -> dict:
    cover = None
    if wishlist.items and wishlist.items[0].listing is not None:
        photos = sorted(wishlist.items[0].listing.photos, key=lambda photo: photo.sort_order)
        if photos:
            cover = photos[0].url
    return {
        "id": wishlist.id,
        "name": wishlist.name,
        "saved_count": len(wishlist.items),
        "cover_url": cover,
        "listing_ids": [item.listing_id for item in wishlist.items],
    }


def _owned(db: Session, wishlist_id: int, user_id: int) -> Wishlist:
    wishlist = db.scalar(
        select(Wishlist)
        .where(Wishlist.id == wishlist_id, Wishlist.user_id == user_id)
        .options(
            selectinload(Wishlist.items).selectinload(WishlistItem.listing).selectinload(Listing.photos)
        )
    )
    if wishlist is None:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    return wishlist


def _match_user(body_user_id: int | None, auth_user_id: int) -> int:
    user_id = body_user_id or auth_user_id
    if user_id != auth_user_id:
        raise HTTPException(status_code=403, detail="user_id must match authenticated user")
    return user_id


@router.get("", response_model=list[WishlistOut])
def list_wishlists(
    db: Annotated[Session, Depends(get_db)],
    user_id: int = Query(...),
) -> list[dict]:
    get_user_or_404(db, user_id)
    rows = db.scalars(
        select(Wishlist)
        .where(Wishlist.user_id == user_id)
        .options(selectinload(Wishlist.items).selectinload(WishlistItem.listing).selectinload(Listing.photos))
        .order_by(Wishlist.created_at.desc(), Wishlist.id.desc())
    ).all()
    return [_summary(row) for row in rows]


@router.post("", response_model=WishlistOut, status_code=201)
def create_wishlist(
    payload: WishlistCreate,
    db: Annotated[Session, Depends(get_db)],
    auth_user_id: Annotated[int, Depends(require_user_id)],
) -> dict:
    user_id = _match_user(payload.user_id, auth_user_id)
    get_user_or_404(db, user_id)
    name = payload.name.strip()
    if not name:
        raise HTTPException(status_code=422, detail="Name is required")
    wishlist = Wishlist(user_id=user_id, name=name[:50])
    db.add(wishlist)
    db.flush()
    if payload.listing_id is not None:
        listing = db.get(Listing, payload.listing_id)
        if listing is None:
            raise HTTPException(status_code=404, detail="Listing not found")
        db.add(WishlistItem(wishlist_id=wishlist.id, listing_id=listing.id))
    db.commit()
    return _summary(_owned(db, wishlist.id, user_id))


@router.get("/{wishlist_id}")
def get_wishlist(
    wishlist_id: int,
    db: Annotated[Session, Depends(get_db)],
    user_id: int = Query(...),
) -> dict:
    get_user_or_404(db, user_id)
    wishlist = _owned(db, wishlist_id, user_id)
    listings = []
    for item in wishlist.items:
        listing = db.scalars(load_listing_query().where(Listing.id == item.listing_id)).unique().first()
        if listing is not None:
            listings.append(listing_card(db, listing))
    return {**_summary(wishlist), "listings": listings}


@router.post("/{wishlist_id}/items", response_model=WishlistOut)
def add_item(
    wishlist_id: int,
    payload: WishlistItemAdd,
    db: Annotated[Session, Depends(get_db)],
    auth_user_id: Annotated[int, Depends(require_user_id)],
) -> dict:
    user_id = _match_user(payload.user_id, auth_user_id)
    get_user_or_404(db, user_id)
    wishlist = _owned(db, wishlist_id, user_id)
    if db.get(Listing, payload.listing_id) is None:
        raise HTTPException(status_code=404, detail="Listing not found")
    already = any(item.listing_id == payload.listing_id for item in wishlist.items)
    if not already:
        db.add(WishlistItem(wishlist_id=wishlist.id, listing_id=payload.listing_id))
        db.commit()
        wishlist = _owned(db, wishlist_id, user_id)
    return _summary(wishlist)


@router.delete("/{wishlist_id}/items/{listing_id}", status_code=204)
def remove_item(
    wishlist_id: int,
    listing_id: int,
    db: Annotated[Session, Depends(get_db)],
    user_id: Annotated[int, Depends(require_user_id)],
) -> None:
    get_user_or_404(db, user_id)
    wishlist = _owned(db, wishlist_id, user_id)
    item = next((row for row in wishlist.items if row.listing_id == listing_id), None)
    if item is None:
        raise HTTPException(status_code=404, detail="Wishlist item not found")
    db.delete(item)
    db.commit()
