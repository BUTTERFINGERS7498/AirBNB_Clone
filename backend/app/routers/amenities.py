from __future__ import annotations

from typing import Annotated

from fastapi import APIRouter, Depends
from pydantic import BaseModel, ConfigDict
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Amenity, Category

router = APIRouter(prefix="/api", tags=["meta"])


# --- schemas (beside router) ---


class AmenityOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    icon: str


class CategoryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    icon: str
    slug: str


@router.get("/amenities", response_model=list[AmenityOut])
def list_amenities(db: Annotated[Session, Depends(get_db)]) -> list[Amenity]:
    return list(db.scalars(select(Amenity).order_by(Amenity.name)).all())


@router.get("/categories", response_model=list[CategoryOut])
def list_categories(db: Annotated[Session, Depends(get_db)]) -> list[Category]:
    return list(db.scalars(select(Category).order_by(Category.id)).all())
