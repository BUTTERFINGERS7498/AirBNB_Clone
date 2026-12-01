from __future__ import annotations

from datetime import date, timedelta

from fastapi.testclient import TestClient


def test_availability_overlap_rejected(client: TestClient, guest_id: int) -> None:
    listings = client.get("/api/listings", params={"location": "Goa"}).json()["items"]
    listing_id = listings[0]["id"]

    check_in = (date.today() + timedelta(days=40)).isoformat()
    check_out = (date.today() + timedelta(days=43)).isoformat()

    first = client.post(
        "/api/bookings",
        json={
            "guest_id": guest_id,
            "listing_id": listing_id,
            "check_in": check_in,
            "check_out": check_out,
            "guests": 1,
        },
    )
    assert first.status_code == 201, first.text

    overlap = client.post(
        "/api/bookings",
        json={
            "guest_id": guest_id,
            "listing_id": listing_id,
            "check_in": (date.today() + timedelta(days=41)).isoformat(),
            "check_out": (date.today() + timedelta(days=44)).isoformat(),
            "guests": 1,
        },
    )
    assert overlap.status_code == 409
    assert "unavailable" in overlap.json()["detail"].lower()

    month = (date.today() + timedelta(days=40)).strftime("%Y-%m")
    availability = client.get(f"/api/listings/{listing_id}/availability", params={"month": month})
    assert availability.status_code == 200
    blocked = availability.json()["blocked_ranges"]
    assert any(r["check_in"] == check_in and r["check_out"] == check_out for r in blocked)
