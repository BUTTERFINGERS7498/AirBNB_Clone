# Airbnb India Clone — Backend

FastAPI + SQLite API for the Airbnb India clone. Locale `en-IN`, currency `INR`. Listing photos are URLs already in `frontend/public`, picsum avatars, or files saved by the host upload endpoint.

## Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## Run

```powershell
uvicorn app.main:app --reload --port 8000
```

- OpenAPI: http://127.0.0.1:8000/docs  
- Health: http://127.0.0.1:8000/api/health  
- CORS allows `http://localhost:3000`  
- On startup, tables are created and seed data is loaded if the DB is empty (`./airbnb_india.db`).

Override DB path:

```powershell
$env:DATABASE_URL = "sqlite:///./custom.db"
uvicorn app.main:app --reload --port 8000
```

## Tests

```powershell
cd backend
pytest -q
```

Graded behaviours covered:

1. Search filters by location  
2. Overlapping bookings return `409`  
3. Bookings persist across SQLite reconnect  
4. Host create / edit / delete listings  

## Schema

| Table | Purpose |
| --- | --- |
| `users` | Guests/hosts (`role`: guest\|host\|both), avatar, superhost |
| `listings` | INR pricing, fees, geo, capacity, slug |
| `listing_photos` | Ordered image URLs |
| `amenities` / `listing_amenities` | Amenity catalog + M2M |
| `reviews` | Overall + category ratings |
| `bookings` | Confirmed stays; overlap enforced in app |
| `wishlists` / `wishlist_items` | Named lists and the listings saved on them |
| `categories` / `listing_categories` | Explore chips and which listings they include |

## Endpoints

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/listings` | Filters: `location`, `place`, `min_price`, `max_price`, `property_type`, `amenities`, `guests`, `min_bedrooms`, `min_beds`, `min_bathrooms`, `guest_favourite`, `category`, `check_in`, `check_out`, `page`, `page_size` (default 18) |
| GET | `/api/listings/{id_or_slug}` | Detail + reviews + host |
| GET | `/api/listings/{id}/availability?month=YYYY-MM` | Day availability + blocked ranges |
| GET | `/api/listings/{id}/price-breakdown` | Nights + cleaning + service fee |
| POST | `/api/bookings` | Body: `guest_id`, `listing_id`, `check_in`, `check_out`, `guests` → `409` on overlap |
| GET | `/api/trips?guest_id=` | Guest bookings |
| GET/POST/PUT/DELETE | `/api/host/listings` | Host dashboard + CRUD (`host_id` query/body). GET returns that host's listings and bookings |
| POST | `/api/host/photos` | Multipart `file`. Requires `X-User-Id`. Returns a URL under `/uploads` |
| GET/POST | `/api/wishlists` | List and create. Header `X-User-Id` must match `user_id` |
| GET | `/api/wishlists/{id}` | One list with its listings |
| POST/DELETE | `/api/wishlists/{id}/items` | Add or remove a listing |
| POST | `/api/reviews` | After a completed stay. Body includes `guest_id`, `listing_id`, `rating`, `text` |
| GET | `/api/amenities` | Amenity list |
| GET | `/api/categories` | Category chips |

Pass `X-User-Id`, or `user_id` / `guest_id` / `host_id`, for the acting person. Seeded ids, in insert order: Priya Nair 1 (`priya.host@example.com`), Arjun Mehta 2, Sneha Kapoor 3, Rohan Desai 4, Ananya Shah 5 (`ananya.guest@example.com`), Kabir Singh 6, Meera Iyer 7. The site logs in as Ananya (guest) or Priya (host).

## Price breakdown

`total = price_per_night * nights + cleaning_fee + round(nights_subtotal * service_fee_pct)`
