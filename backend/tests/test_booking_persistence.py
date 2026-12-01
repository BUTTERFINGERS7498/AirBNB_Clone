from __future__ import annotations

from datetime import date, timedelta
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker


def test_booking_persists_across_reconnect(
    db_path: Path,
    monkeypatch: pytest.MonkeyPatch,
    tmp_path: Path,
) -> None:
    """Bookings must survive closing the DB connection / app and reopening the same SQLite file."""
    url = f"sqlite:///{db_path.as_posix()}"
    monkeypatch.setenv("DATABASE_URL", url)

    from app import database, main
    from app.database import Base, create_db_engine
    from app.seed import seed_if_empty
    from sqlalchemy import select
    from app.models import Listing, User

    engine = create_db_engine(url)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    monkeypatch.setattr(database, "engine", engine)
    monkeypatch.setattr(database, "SessionLocal", SessionLocal)
    monkeypatch.setattr(main, "SessionLocal", SessionLocal)
    monkeypatch.setattr(main, "init_db", lambda: Base.metadata.create_all(bind=engine))

    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_if_empty(db)
        guest = db.scalars(select(User).where(User.email == "ananya.guest@example.com")).one()
        listing = db.scalars(select(Listing).where(Listing.location_city == "Jaipur")).first()
        assert listing is not None
        guest_id = guest.id
        listing_id = listing.id
    finally:
        db.close()

    check_in = (date.today() + timedelta(days=60)).isoformat()
    check_out = (date.today() + timedelta(days=63)).isoformat()

    with TestClient(main.app) as client:
        created = client.post(
            "/api/bookings",
            json={
                "guest_id": guest_id,
                "listing_id": listing_id,
                "check_in": check_in,
                "check_out": check_out,
                "guests": 2,
            },
        )
        assert created.status_code == 201, created.text
        booking_id = created.json()["id"]
        total_price = created.json()["total_price"]

    # Dispose engine = process reconnect simulation
    engine.dispose()

    engine2 = create_db_engine(url)
    SessionLocal2 = sessionmaker(autocommit=False, autoflush=False, bind=engine2)
    monkeypatch.setattr(database, "engine", engine2)
    monkeypatch.setattr(database, "SessionLocal", SessionLocal2)
    monkeypatch.setattr(main, "SessionLocal", SessionLocal2)

    with TestClient(main.app) as client2:
        trips = client2.get("/api/trips", params={"guest_id": guest_id})
        assert trips.status_code == 200
        ids = {t["id"] for t in trips.json()}
        assert booking_id in ids
        persisted = next(t for t in trips.json() if t["id"] == booking_id)
        assert persisted["check_in"] == check_in
        assert persisted["check_out"] == check_out
        assert persisted["total_price"] == total_price

        # Overlap still blocked after reconnect
        conflict = client2.post(
            "/api/bookings",
            json={
                "guest_id": guest_id,
                "listing_id": listing_id,
                "check_in": check_in,
                "check_out": check_out,
                "guests": 1,
            },
        )
        assert conflict.status_code == 409
