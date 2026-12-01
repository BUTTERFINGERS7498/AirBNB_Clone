from __future__ import annotations

from fastapi.testclient import TestClient


def test_search_filters_by_location(client: TestClient) -> None:
    response = client.get("/api/listings", params={"location": "Goa"})
    assert response.status_code == 200
    body = response.json()
    assert body["total"] >= 1
    assert all("Goa" in item["location_city"] or "Goa" in (item["location_area"] or "") for item in body["items"])
    assert all(item["currency"] == "INR" for item in body["items"])


def test_search_filters_by_price_and_guests(client: TestClient) -> None:
    response = client.get(
        "/api/listings",
        params={"location": "Mumbai", "min_price": 5000, "max_price": 6000, "guests": 2},
    )
    assert response.status_code == 200
    body = response.json()
    assert body["total"] >= 1
    for item in body["items"]:
        assert 5000 <= item["price_per_night"] <= 6000
        assert item["max_guests"] >= 2
        assert item["location_city"] == "Mumbai"
