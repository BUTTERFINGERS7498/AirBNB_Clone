from __future__ import annotations

from datetime import date

from fastapi.testclient import TestClient


def test_host_create_edit_delete(client: TestClient, host_id: int, guest_id: int) -> None:
    create_payload = {
        "host_id": host_id,
        "title": "Test Goa studio by the dunes",
        "description": "A temporary listing used by pytest to verify host CRUD behaviour.",
        "property_type": "Apartment",
        "location_city": "Goa",
        "location_area": "Morjim",
        "lat": 15.6300,
        "lng": 73.7300,
        "price_per_night": 3333,
        "cleaning_fee": 400,
        "service_fee_pct": 0.14,
        "max_guests": 2,
        "bedrooms": 1,
        "beds": 1,
        "bathrooms": 1.0,
        "photo_urls": [
            "https://picsum.photos/seed/host-crud-1/1200/800",
            "https://picsum.photos/seed/host-crud-2/1200/800",
        ],
        "amenity_ids": [1, 2],
    }

    created = client.post("/api/host/listings", json=create_payload)
    assert created.status_code == 201, created.text
    listing = created.json()
    listing_id = listing["id"]
    assert listing["title"] == create_payload["title"]
    assert listing["price_per_night"] == 3333
    assert listing["currency"] == "INR"
    assert len(listing["photo_urls"]) == 2

    dashboard = client.get("/api/host/listings", params={"host_id": host_id})
    assert dashboard.status_code == 200
    dash = dashboard.json()
    assert any(item["id"] == listing_id for item in dash["listings"])

    updated = client.put(
        f"/api/host/listings/{listing_id}",
        params={"host_id": host_id},
        json={
            "title": "Updated Goa studio by the dunes",
            "price_per_night": 4444,
            "photo_urls": ["https://picsum.photos/seed/host-crud-3/1200/800"],
        },
    )
    assert updated.status_code == 200, updated.text
    body = updated.json()
    assert body["title"] == "Updated Goa studio by the dunes"
    assert body["price_per_night"] == 4444
    assert body["photo_urls"] == ["https://picsum.photos/seed/host-crud-3/1200/800"]

    detail = client.get(f"/api/listings/{listing_id}")
    assert detail.status_code == 200
    assert detail.json()["title"] == "Updated Goa studio by the dunes"

    from app.database import SessionLocal
    from app.models import Booking, ListingCategory

    db = SessionLocal()
    try:
        db.add(ListingCategory(listing_id=listing_id, slug="beach"))
        db.add(
            Booking(
                listing_id=listing_id,
                guest_id=guest_id,
                check_in=date(2027, 4, 1),
                check_out=date(2027, 4, 4),
                guests=2,
                status="confirmed",
                total_price=10000,
            )
        )
        db.commit()
    finally:
        db.close()

    deleted = client.delete(f"/api/host/listings/{listing_id}", params={"host_id": host_id})
    assert deleted.status_code == 204

    missing = client.get(f"/api/listings/{listing_id}")
    assert missing.status_code == 404

    dashboard_after = client.get("/api/host/listings", params={"host_id": host_id})
    assert all(item["id"] != listing_id for item in dashboard_after.json()["listings"])
