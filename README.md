# Airbnb Clone (India)

Browse, search, book, and host listings in an Airbnb-style UI for English (IN) and ₹ INR. Checkout does not charge a card. Bookings and blocked dates are saved in SQLite.

## Stack

- `frontend/` — Next.js 16, React 19, TypeScript
- `backend/` — FastAPI, SQLite (`backend/airbnb_india.db`)

Run the API first, then the site. They are two processes.

## Setup

### Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

- App docs: http://127.0.0.1:8000/docs
- Health: http://127.0.0.1:8000/api/health

The database file is already seeded. If `airbnb_india.db` is missing, startup creates the tables and loads the seed.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Site: http://localhost:3000

`frontend/.env.local` should contain:

```
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Copy `frontend/.env.example` if that file is not there.

## Accounts

Open the menu and choose **Log in or sign up**, then **Switch to hosting** for the host tools. The UI uses these seeded people:

| Who | Id | Role | What it opens |
| --- | --- | --- | --- |
| Ananya Shah | 5 | Guest | Trips, wishlists, messages |
| Priya Nair | 1 | Host | Today, Calendar, Listings |

Other seeded hosts are Arjun Mehta (2), Sneha Kapoor (3), and Rohan Desai (4). Other guests are Kabir Singh (6) and Meera Iyer (7). API calls that need a person send `X-User-Id` with that id.

## What the site does

- Homepage rails for homes, experiences, and services, plus **Inspiration for future getaways**
- Search by place, dates, and guests, with category chips, filters, and pagination
- Listing page: gallery, highlights, amenities, calendar, reviews, map, host, house rules, and a price breakdown
- Reserve on the listing. Overlapping dates are rejected. The trip shows under **Trips**, and those nights stay blocked
- Wishlists and toasts
- Host listings: create, edit, delete, and a bookings list. **Today** and **Calendar** read those bookings
- Photo upload on a listing form: `POST /api/host/photos` (JPEG, PNG, WebP, or GIF, up to 8 MB), served from `/uploads`

## Mocked

- No card payment. Reserve goes to a confirmation page.
- Messages is an empty inbox.
- Map pins are the listing coordinates, not live Airbnb prices.
- Identity verification (`/account/identity`) is stored in this browser. The ID photo is not uploaded.

## Tests

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
pytest -q
```

Covers location search, booking overlap, booking persistence, and host create / edit / delete.

Endpoint and schema detail: `backend/README.md`.
