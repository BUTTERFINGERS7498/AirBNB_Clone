from __future__ import annotations

import os
from contextlib import asynccontextmanager

from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.database import SessionLocal, init_db
from app.routers import amenities, bookings, host, listings, reviews, trips, uploads, wishlists
from app.seed import ensure_catalog_listings, ensure_listing_categories, ensure_past_stays, seed_if_empty


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    db = SessionLocal()
    try:
        seed_if_empty(db)
        ensure_catalog_listings(db)
        ensure_listing_categories(db)
        ensure_past_stays(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="Airbnb India Clone API",
    version="1.0.0",
    description="FastAPI + SQLite backend for the SDE Airbnb India clone assignment.",
    lifespan=lifespan,
)

_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://airbnb-clone-iota-brown-25.vercel.app",
]
_origins.extend(
    origin.strip()
    for origin in os.environ.get("CORS_ORIGINS", "").split(",")
    if origin.strip()
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_origin_regex=r"https://airbnb-clone.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(listings.router)
app.include_router(bookings.router)
app.include_router(trips.router)
app.include_router(host.router)
app.include_router(uploads.router)
_uploads = (
    Path("/tmp/uploads")
    if os.environ.get("VERCEL")
    else Path(__file__).resolve().parents[1] / "uploads"
)
_uploads.mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(_uploads)), name="uploads")
app.include_router(wishlists.router)
app.include_router(reviews.router)
app.include_router(amenities.router)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "locale": "en-IN", "currency": "INR"}
