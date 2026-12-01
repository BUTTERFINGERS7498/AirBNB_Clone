from __future__ import annotations

import re
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

from sqlalchemy import delete, func, select
from sqlalchemy.orm import Session, selectinload

from app.models import (
    Amenity,
    Booking,
    Category,
    Listing,
    ListingCategory,
    ListingPhoto,
    Review,
    User,
)
from app.pricing import price_breakdown


AMENITIES = [
    ("Wifi", "wifi"),
    ("Kitchen", "kitchen"),
    ("Air conditioning", "snowflake"),
    ("Pool", "pool"),
    ("Free parking", "car"),
    ("Washer", "washer"),
    ("TV", "tv"),
    ("Workspace", "desk"),
    ("Pet friendly", "paw"),
    ("Beach access", "umbrella"),
    ("Mountain view", "mountain"),
    ("Hot water", "droplet"),
    ("Garden", "tree"),
    ("Elevator", "elevator"),
    ("Gym", "dumbbell"),
]

CATEGORIES = [
    ("Beach", "umbrella", "beach"),
    ("Cabins", "cabin", "cabins"),
    ("Iconic cities", "city", "iconic-cities"),
    ("Amazing views", "view", "amazing-views"),
    ("Mansions", "mansion", "mansions"),
    ("Tropical", "palm", "tropical"),
    ("Countryside", "farm", "countryside"),
    ("Lakefront", "lake", "lakefront"),
    ("Design", "design", "design"),
    ("Historical homes", "castle", "historical-homes"),
]

HOSTS = [
    {
        "name": "Priya Nair",
        "email": "priya.host@example.com",
        "role": "host",
        "avatar_url": "https://picsum.photos/seed/host-priya/200",
        "is_superhost": True,
        "years_hosting": 6,
        "bio": "Goa beach homes with sunrise coffee on the verandah.",
    },
    {
        "name": "Arjun Mehta",
        "email": "arjun.host@example.com",
        "role": "both",
        "avatar_url": "https://picsum.photos/seed/host-arjun/200",
        "is_superhost": True,
        "years_hosting": 4,
        "bio": "Jaipur heritage stays near the Pink City forts.",
    },
    {
        "name": "Sneha Kapoor",
        "email": "sneha.host@example.com",
        "role": "host",
        "avatar_url": "https://picsum.photos/seed/host-sneha/200",
        "is_superhost": False,
        "years_hosting": 2,
        "bio": "Himalayan cabins and Udaipur lake views.",
    },
    {
        "name": "Rohan Desai",
        "email": "rohan.host@example.com",
        "role": "both",
        "avatar_url": "https://picsum.photos/seed/host-rohan/200",
        "is_superhost": True,
        "years_hosting": 8,
        "bio": "Mumbai apartments and Bengaluru work-friendly flats.",
    },
]

GUESTS = [
    {
        "name": "Ananya Shah",
        "email": "ananya.guest@example.com",
        "role": "guest",
        "avatar_url": "https://picsum.photos/seed/guest-ananya/200",
        "is_superhost": False,
        "years_hosting": 0,
        "bio": "Weekend explorer across India.",
    },
    {
        "name": "Kabir Singh",
        "email": "kabir.guest@example.com",
        "role": "guest",
        "avatar_url": "https://picsum.photos/seed/guest-kabir/200",
        "is_superhost": False,
        "years_hosting": 0,
        "bio": "Food trails and heritage walks.",
    },
    {
        "name": "Meera Iyer",
        "email": "meera.guest@example.com",
        "role": "guest",
        "avatar_url": "https://picsum.photos/seed/guest-meera/200",
        "is_superhost": False,
        "years_hosting": 0,
        "bio": "Mountain escapes whenever possible.",
    },
]


def _photo(seed: str, w: int = 1200, h: int = 800) -> str:
    return f"https://picsum.photos/seed/{seed}/{w}/{h}"


LISTINGS_SPEC = [
    {
        "slug": "anjuna-sea-breeze-apartment",
        "title": "Sea-breeze apartment steps from Anjuna beach",
        "description": (
            "Wake up to Arabian Sea air in this bright entire apartment in Anjuna. "
            "Open kitchen, shaded balcony, and a five-minute walk to the beach shacks. "
            "Ideal for couples and small families exploring North Goa."
        ),
        "property_type": "Apartment",
        "location_city": "Goa",
        "location_area": "Anjuna",
        "lat": 15.5736,
        "lng": 73.7407,
        "price_per_night": 4850,
        "cleaning_fee": 650,
        "service_fee_pct": 0.14,
        "max_guests": 4,
        "bedrooms": 2,
        "beds": 2,
        "bathrooms": 2.0,
        "guest_favourite": True,
        "host_email": "priya.host@example.com",
        "amenity_names": ["Wifi", "Kitchen", "Air conditioning", "Beach access", "Free parking"],
        "photo_seeds": ["goa-anjuna-1", "goa-anjuna-2", "goa-anjuna-3", "goa-anjuna-4", "goa-anjuna-5"],
    },
    {
        "slug": "candolim-pool-villa",
        "title": "Candolim villa with private plunge pool",
        "description": (
            "Tropical villa tucked behind the Candolim palms. Private plunge pool, outdoor dining, "
            "and a quiet lane that still reaches the beach in ten minutes by scooter."
        ),
        "property_type": "Villa",
        "location_city": "Goa",
        "location_area": "Candolim",
        "lat": 15.5180,
        "lng": 73.7630,
        "price_per_night": 9200,
        "cleaning_fee": 1200,
        "service_fee_pct": 0.14,
        "max_guests": 6,
        "bedrooms": 3,
        "beds": 4,
        "bathrooms": 3.0,
        "guest_favourite": True,
        "host_email": "priya.host@example.com",
        "amenity_names": ["Wifi", "Kitchen", "Pool", "Air conditioning", "Free parking", "Pet friendly"],
        "photo_seeds": ["goa-candolim-1", "goa-candolim-2", "goa-candolim-3", "goa-candolim-4", "goa-candolim-5"],
    },
    {
        "slug": "jaipur-haveli-suite",
        "title": "Pink City haveli suite near City Palace",
        "description": (
            "Restored haveli suite with hand-painted arches, a courtyard breakfast nook, "
            "and rooftop views of Jaipur's skyline. Walk to bazaars and forts."
        ),
        "property_type": "House",
        "location_city": "Jaipur",
        "location_area": "Old City",
        "lat": 26.9239,
        "lng": 75.8267,
        "price_per_night": 5600,
        "cleaning_fee": 700,
        "service_fee_pct": 0.14,
        "max_guests": 3,
        "bedrooms": 1,
        "beds": 2,
        "bathrooms": 1.0,
        "guest_favourite": True,
        "host_email": "arjun.host@example.com",
        "amenity_names": ["Wifi", "Air conditioning", "Workspace", "Hot water", "Garden"],
        "photo_seeds": ["jaipur-haveli-1", "jaipur-haveli-2", "jaipur-haveli-3", "jaipur-haveli-4", "jaipur-haveli-5"],
    },
    {
        "slug": "amer-fort-view-cottage",
        "title": "Cottage with Amer Fort sunrise views",
        "description": (
            "Quiet hillside cottage overlooking Amer. Morning chai on the terrace, "
            "desert breezes by evening, and a short drive into Jaipur's markets."
        ),
        "property_type": "Cottage",
        "location_city": "Jaipur",
        "location_area": "Amer",
        "lat": 26.9855,
        "lng": 75.8513,
        "price_per_night": 4100,
        "cleaning_fee": 500,
        "service_fee_pct": 0.12,
        "max_guests": 4,
        "bedrooms": 2,
        "beds": 2,
        "bathrooms": 1.5,
        "guest_favourite": False,
        "host_email": "arjun.host@example.com",
        "amenity_names": ["Wifi", "Kitchen", "Free parking", "Mountain view", "Garden"],
        "photo_seeds": ["jaipur-amer-1", "jaipur-amer-2", "jaipur-amer-3", "jaipur-amer-4", "jaipur-amer-5"],
    },
    {
        "slug": "manali-cedar-cabin",
        "title": "Cedar cabin above Old Manali",
        "description": (
            "Warm cedar cabin with mountain views, a wood stove corner, and trails that start "
            "at the gate. Perfect base for Solang and Rohtang day trips."
        ),
        "property_type": "Cabin",
        "location_city": "Manali",
        "location_area": "Old Manali",
        "lat": 32.2507,
        "lng": 77.1768,
        "price_per_night": 3800,
        "cleaning_fee": 450,
        "service_fee_pct": 0.14,
        "max_guests": 3,
        "bedrooms": 1,
        "beds": 2,
        "bathrooms": 1.0,
        "guest_favourite": True,
        "host_email": "sneha.host@example.com",
        "amenity_names": ["Wifi", "Kitchen", "Mountain view", "Hot water", "Free parking"],
        "photo_seeds": ["manali-cedar-1", "manali-cedar-2", "manali-cedar-3", "manali-cedar-4", "manali-cedar-5"],
    },
    {
        "slug": "manali-riverside-homestay",
        "title": "Riverside homestay near Beas",
        "description": (
            "Family-run homestay with river soundtrack and home-cooked Himachali dinners on request. "
            "Two bedrooms open onto a shared garden."
        ),
        "property_type": "Homestay",
        "location_city": "Manali",
        "location_area": "Vashisht",
        "lat": 32.2660,
        "lng": 77.1880,
        "price_per_night": 2900,
        "cleaning_fee": 350,
        "service_fee_pct": 0.12,
        "max_guests": 5,
        "bedrooms": 2,
        "beds": 3,
        "bathrooms": 2.0,
        "guest_favourite": False,
        "host_email": "sneha.host@example.com",
        "amenity_names": ["Wifi", "Kitchen", "Mountain view", "Garden", "Pet friendly"],
        "photo_seeds": ["manali-river-1", "manali-river-2", "manali-river-3", "manali-river-4", "manali-river-5"],
    },
    {
        "slug": "udaipur-lake-view-apartment",
        "title": "Lake Pichola view apartment",
        "description": (
            "Floor-to-ceiling windows face Lake Pichola and the City Palace lights. "
            "Walkable to ghats, cafes, and boat launches."
        ),
        "property_type": "Apartment",
        "location_city": "Udaipur",
        "location_area": "Lake Pichola",
        "lat": 24.5760,
        "lng": 73.6800,
        "price_per_night": 6500,
        "cleaning_fee": 800,
        "service_fee_pct": 0.14,
        "max_guests": 3,
        "bedrooms": 1,
        "beds": 1,
        "bathrooms": 1.0,
        "guest_favourite": True,
        "host_email": "sneha.host@example.com",
        "amenity_names": ["Wifi", "Air conditioning", "Kitchen", "TV", "Elevator"],
        "photo_seeds": ["udaipur-lake-1", "udaipur-lake-2", "udaipur-lake-3", "udaipur-lake-4", "udaipur-lake-5"],
    },
    {
        "slug": "udaipur-courtyard-haveli",
        "title": "Courtyard haveli near Gangaur Ghat",
        "description": (
            "Traditional Rajasthani haveli with frescoed walls, a central courtyard, "
            "and three guest rooms sharing a rooftop lounge."
        ),
        "property_type": "House",
        "location_city": "Udaipur",
        "location_area": "Gangaur Ghat",
        "lat": 24.5795,
        "lng": 73.6825,
        "price_per_night": 7200,
        "cleaning_fee": 900,
        "service_fee_pct": 0.14,
        "max_guests": 6,
        "bedrooms": 3,
        "beds": 4,
        "bathrooms": 3.0,
        "guest_favourite": False,
        "host_email": "arjun.host@example.com",
        "amenity_names": ["Wifi", "Air conditioning", "Kitchen", "Washer", "Garden"],
        "photo_seeds": ["udaipur-haveli-1", "udaipur-haveli-2", "udaipur-haveli-3", "udaipur-haveli-4", "udaipur-haveli-5"],
    },
    {
        "slug": "mumbai-bandra-studio",
        "title": "Bandra studio near Linking Road",
        "description": (
            "Compact design studio in Bandra West with fast wifi, a work desk, "
            "and cafes downstairs. Great for solo travellers and remote work."
        ),
        "property_type": "Apartment",
        "location_city": "Mumbai",
        "location_area": "Bandra West",
        "lat": 19.0596,
        "lng": 72.8295,
        "price_per_night": 5400,
        "cleaning_fee": 600,
        "service_fee_pct": 0.14,
        "max_guests": 2,
        "bedrooms": 1,
        "beds": 1,
        "bathrooms": 1.0,
        "guest_favourite": True,
        "host_email": "rohan.host@example.com",
        "amenity_names": ["Wifi", "Workspace", "Air conditioning", "TV", "Elevator", "Gym"],
        "photo_seeds": ["mumbai-bandra-1", "mumbai-bandra-2", "mumbai-bandra-3", "mumbai-bandra-4", "mumbai-bandra-5"],
    },
    {
        "slug": "mumbai-colaba-seaface-flat",
        "title": "Colaba seaface flat with harbour breeze",
        "description": (
            "Two-bedroom flat a short stroll from the Gateway of India. "
            "Harbour views, high ceilings, and classic South Mumbai character."
        ),
        "property_type": "Apartment",
        "location_city": "Mumbai",
        "location_area": "Colaba",
        "lat": 18.9210,
        "lng": 72.8347,
        "price_per_night": 7800,
        "cleaning_fee": 950,
        "service_fee_pct": 0.14,
        "max_guests": 4,
        "bedrooms": 2,
        "beds": 2,
        "bathrooms": 2.0,
        "guest_favourite": False,
        "host_email": "rohan.host@example.com",
        "amenity_names": ["Wifi", "Kitchen", "Air conditioning", "Washer", "TV", "Elevator"],
        "photo_seeds": ["mumbai-colaba-1", "mumbai-colaba-2", "mumbai-colaba-3", "mumbai-colaba-4", "mumbai-colaba-5"],
    },
    {
        "slug": "bengaluru-indiranagar-loft",
        "title": "Indiranagar loft for work and weekends",
        "description": (
            "Bright loft with a standing desk, espresso machine, and a balcony overlooking "
            "tree-lined Indiranagar lanes. Walk to cafes and 12th Main."
        ),
        "property_type": "Loft",
        "location_city": "Bengaluru",
        "location_area": "Indiranagar",
        "lat": 12.9784,
        "lng": 77.6408,
        "price_per_night": 4200,
        "cleaning_fee": 550,
        "service_fee_pct": 0.14,
        "max_guests": 3,
        "bedrooms": 1,
        "beds": 2,
        "bathrooms": 1.0,
        "guest_favourite": True,
        "host_email": "rohan.host@example.com",
        "amenity_names": ["Wifi", "Workspace", "Kitchen", "Air conditioning", "Washer", "Gym"],
        "photo_seeds": ["blr-indir-1", "blr-indir-2", "blr-indir-3", "blr-indir-4", "blr-indir-5"],
    },
    {
        "slug": "bengaluru-whitefield-garden-home",
        "title": "Whitefield garden home with cowork corner",
        "description": (
            "Calm garden home near Whitefield IT parks. Two bedrooms, outdoor seating, "
            "and reliable fibre for hybrid work trips."
        ),
        "property_type": "House",
        "location_city": "Bengaluru",
        "location_area": "Whitefield",
        "lat": 12.9698,
        "lng": 77.7500,
        "price_per_night": 3600,
        "cleaning_fee": 500,
        "service_fee_pct": 0.12,
        "max_guests": 5,
        "bedrooms": 2,
        "beds": 3,
        "bathrooms": 2.0,
        "guest_favourite": False,
        "host_email": "priya.host@example.com",
        "amenity_names": ["Wifi", "Workspace", "Kitchen", "Free parking", "Garden", "Pet friendly"],
        "photo_seeds": ["blr-white-1", "blr-white-2", "blr-white-3", "blr-white-4", "blr-white-5"],
    },
]

REVIEW_TEXTS = [
    "Spotless stay and the host replied within minutes. Would book again.",
    "Exact location as described — loved the neighbourhood cafes.",
    "Great value for the price; mornings on the balcony were perfect.",
    "Check-in was smooth and the amenities matched the listing photos.",
    "Quiet nights and thoughtful touches throughout the home.",
]


def seed_if_empty(db: Session) -> None:
    count = db.scalar(select(func.count()).select_from(Listing))
    if count and count > 0:
        return

    amenities_by_name: dict[str, Amenity] = {}
    for name, icon in AMENITIES:
        amenity = Amenity(name=name, icon=icon)
        db.add(amenity)
        amenities_by_name[name] = amenity

    for name, icon, slug in CATEGORIES:
        db.add(Category(name=name, icon=icon, slug=slug))

    users_by_email: dict[str, User] = {}
    for spec in HOSTS + GUESTS:
        user = User(**spec)
        db.add(user)
        users_by_email[user.email] = user

    db.flush()

    listings: list[Listing] = []
    for spec in LISTINGS_SPEC:
        host = users_by_email[spec["host_email"]]
        listing = Listing(
            host_id=host.id,
            slug=spec["slug"],
            title=spec["title"],
            description=spec["description"],
            property_type=spec["property_type"],
            location_city=spec["location_city"],
            location_area=spec["location_area"],
            country="India",
            lat=spec["lat"],
            lng=spec["lng"],
            price_per_night=spec["price_per_night"],
            currency="INR",
            cleaning_fee=spec["cleaning_fee"],
            service_fee_pct=spec["service_fee_pct"],
            max_guests=spec["max_guests"],
            bedrooms=spec["bedrooms"],
            beds=spec["beds"],
            bathrooms=spec["bathrooms"],
            guest_favourite=spec["guest_favourite"],
            created_at=datetime.now(timezone.utc),
        )
        listing.amenities = [amenities_by_name[n] for n in spec["amenity_names"]]
        for i, seed in enumerate(spec["photo_seeds"]):
            listing.photos.append(ListingPhoto(url=_photo(seed), sort_order=i))
        db.add(listing)
        listings.append(listing)

    db.flush()

    guests = [users_by_email[g["email"]] for g in GUESTS]
    today = date.today()

    for i, listing in enumerate(listings):
        for j in range(3):
            author = guests[(i + j) % len(guests)]
            rating = 4.6 + ((i + j) % 4) * 0.1
            db.add(
                Review(
                    listing_id=listing.id,
                    author_id=author.id,
                    rating=min(rating, 5.0),
                    text=REVIEW_TEXTS[(i + j) % len(REVIEW_TEXTS)],
                    created_at=datetime.now(timezone.utc) - timedelta(days=30 * (j + 1)),
                    cleanliness=4.8,
                    accuracy=4.7,
                    checkin=4.9,
                    communication=4.8,
                    location=4.6 + (i % 3) * 0.1,
                    value=4.5,
                )
            )

    booking_plan = [
        (listings[0], guests[0], today + timedelta(days=10), today + timedelta(days=13), 2),
        (listings[2], guests[1], today + timedelta(days=5), today + timedelta(days=8), 2),
        (listings[4], guests[2], today + timedelta(days=20), today + timedelta(days=24), 2),
        (listings[8], guests[0], today + timedelta(days=15), today + timedelta(days=17), 1),
    ]
    for listing, guest, check_in, check_out, num_guests in booking_plan:
        breakdown = price_breakdown(
            price_per_night=listing.price_per_night,
            cleaning_fee=listing.cleaning_fee,
            service_fee_pct=listing.service_fee_pct,
            check_in=check_in,
            check_out=check_out,
            currency=listing.currency,
        )
        db.add(
            Booking(
                listing_id=listing.id,
                guest_id=guest.id,
                check_in=check_in,
                check_out=check_out,
                guests=num_guests,
                status="confirmed",
                total_price=breakdown["total"],
            )
        )

    db.commit()


def ensure_past_stays(db: Session) -> None:
    """One completed stay per city for every guest, plus a review when they have none.

    Called from backend/app/main.py lifespan after seed_if_empty. seed_if_empty only
    inserts future bookings, so an already-seeded database never gets a past stay.
    Reads User, Listing, Booking, Review. Writes Booking and Review.
    """
    guests = list(db.scalars(select(User).where(User.role.in_(("guest", "both")))).all())
    if not guests:
        return
    cities = sorted({city for city in db.scalars(select(Listing.location_city)).all() if city})
    today = date.today()
    changed = False
    for guest_index, guest in enumerate(guests):
        for city_index, city in enumerate(cities):
            listing = db.scalar(select(Listing).where(Listing.location_city == city).order_by(Listing.id))
            if listing is None:
                continue
            stayed = db.scalar(
                select(Booking).where(
                    Booking.guest_id == guest.id,
                    Booking.listing_id == listing.id,
                    Booking.check_out <= today,
                )
            )
            if stayed is None:
                check_out = today - timedelta(days=20 + city_index * 8 + guest_index * 40)
                check_in = check_out - timedelta(days=3)
                breakdown = price_breakdown(
                    price_per_night=listing.price_per_night,
                    cleaning_fee=listing.cleaning_fee,
                    service_fee_pct=listing.service_fee_pct,
                    check_in=check_in,
                    check_out=check_out,
                    currency=listing.currency,
                )
                db.add(
                    Booking(
                        listing_id=listing.id,
                        guest_id=guest.id,
                        check_in=check_in,
                        check_out=check_out,
                        guests=min(2, listing.max_guests),
                        status="confirmed",
                        total_price=breakdown["total"],
                    )
                )
                changed = True
            reviewed = db.scalar(
                select(Review).where(Review.listing_id == listing.id, Review.author_id == guest.id)
            )
            # The first city stays unreviewed so Trips can show "Write a review".
            if city_index == 0:
                if reviewed is not None and reviewed.text.startswith("A comfortable stay in"):
                    db.delete(reviewed)
                    changed = True
                continue
            if reviewed is None:
                db.add(
                    Review(
                        listing_id=listing.id,
                        author_id=guest.id,
                        rating=4.8,
                        text=(
                            f"A comfortable stay in {city}. The place matched the listing "
                            "and the neighbourhood was easy to get around."
                        ),
                        cleanliness=4.8,
                        accuracy=4.7,
                        checkin=4.9,
                        communication=4.8,
                        location=4.9,
                        value=4.6,
                    )
                )
                changed = True
    if changed:
        db.commit()


_COORDS = {
    "Mysore": (12.2958, 76.6394),
    "Madikeri": (12.4244, 75.7382),
    "Mangalore": (12.9141, 74.8560),
    "North Goa": (15.5430, 73.7550),
    "Wayanad": (11.6854, 76.1320),
    "Bengaluru": (12.9716, 77.5946),
    "South Goa": (15.2730, 73.9580),
    "Ooty": (11.4064, 76.6932),
    "Mumbai": (19.0760, 72.8777),
    "Dubai": (25.2048, 55.2708),
    "Puducherry": (11.9416, 79.8083),
    "Bangkok": (13.7563, 100.5018),
    "Kuala Lumpur": (3.1390, 101.6869),
    "Paris": (48.8566, 2.3522),
    "Tokyo": (35.6762, 139.6503),
    "Osaka": (34.6937, 135.5023),
    "Kyoto": (35.0116, 135.7681),
    "London": (51.5074, -0.1278),
    "Rome": (41.9028, 12.4964),
    "Barcelona": (41.3874, 2.1686),
    "Ho Chi Minh City": (10.8231, 106.6297),
    "Shinjuku": (35.6938, 139.7034),
    "Jaipur": (26.9124, 75.7873),
    "Manali": (32.2432, 77.1892),
    "Udaipur": (24.5854, 73.7125),
    "Goa": (15.4909, 73.8278),
}
_COUNTRY = {
    "Dubai": "United Arab Emirates",
    "Bangkok": "Thailand",
    "Kuala Lumpur": "Malaysia",
    "Paris": "France",
    "Tokyo": "Japan",
    "Osaka": "Japan",
    "Kyoto": "Japan",
    "Shinjuku": "Japan",
    "London": "United Kingdom",
    "Rome": "Italy",
    "Barcelona": "Spain",
    "Ho Chi Minh City": "Vietnam",
}


def _catalog_entries() -> list[dict]:
    repo = Path(__file__).resolve().parents[2]
    rails_path = repo / "frontend" / "lib" / "homeRails.ts"
    if not rails_path.is_file():
        return []
    rails = rails_path.read_text(encoding="utf-8")
    entries: list[dict] = []
    for kind, query, cards in re.findall(
        r'"kind": "(stay|service)"\s*,\s*"query": "([^"]+)"\s*,\s*"cards": \[(.*?)\]\s*\}',
        rails,
        flags=re.S,
    ):
        if kind != "stay":
            continue
        parsed = re.findall(
            r'"image": "([^"]+)"\s*,\s*"name": "([^"]+)"\s*,\s*"price": "([^"]*)"\s*,\s*"rating": "([^"]*)"',
            cards,
            flags=re.S,
        )
        images = [row[0] for row in parsed]
        for name, image, price, rating in ((row[1], row[0], row[2], row[3]) for row in parsed):
            gallery = [image] + [item for item in images if item != image]
            entries.append(
                {"city": query, "name": name, "price": price, "rating": rating, "images": gallery[:5]}
            )
    manifest = repo / "frontend" / "public" / "airbnb" / "stays" / "manifest.txt"
    if manifest.exists():
        for line in manifest.read_text(encoding="utf-8").splitlines():
            if "\t" not in line:
                continue
            city, raw = line.split("\t", 1)
            images = [part for part in raw.split("|") if part]
            if not images:
                continue
            kinds = ["Apartment", "Flat", "Home", "Villa", "Loft", "Room", "Cottage", "House"]
            for index, image in enumerate(images, start=1):
                gallery = images[index - 1 :] + images[: index - 1]
                entries.append(
                    {
                        "city": city,
                        "name": f"{kinds[(index - 1) % len(kinds)]} in {city}",
                        "price": f"₹{8000 + index * 1400} for 2 nights",
                        "rating": "4.9" if index % 2 == 0 else "4.8",
                        "images": gallery[:5],
                    }
                )
    return entries


def _nightly(price: str) -> int:
    amount = re.sub(r"[^0-9]", "", price.split("for")[0])
    total = int(amount or "8000")
    if "2 night" in price:
        return max(total // 2, 800)
    return max(total, 800)


def _property_type(name: str) -> str:
    for label in ("Farm stay", "Apartment", "Villa", "Flat", "Room", "Home", "Cottage", "Cabin"):
        if name.lower().startswith(label.lower()):
            return label
    return "Home"


def category_slugs_for(listing: Listing) -> set[str]:
    city = listing.location_city.strip().lower()
    kind = listing.property_type.lower()
    title = listing.title.lower()
    slugs: set[str] = set()
    beach = {"puducherry", "mangalore"}
    cities = {
        "bengaluru", "mumbai", "jaipur", "paris", "london", "tokyo", "rome",
        "barcelona", "dubai", "bangkok", "kyoto", "osaka", "shinjuku",
        "kuala lumpur", "ho chi minh city",
    }
    hills = {"manali", "ooty", "wayanad", "madikeri"}
    if city in beach or "beach" in title or "beach" in (listing.location_area or "").lower():
        slugs.add("beach")
    if kind in {"cabin", "cottage"}:
        slugs.add("cabins")
    if city in cities:
        slugs.add("iconic-cities")
    if city in hills:
        slugs.add("amazing-views")
    if kind == "villa" or listing.bedrooms >= 4:
        slugs.add("mansions")
    if city in beach or city in {"bangkok", "ho chi minh city", "kuala lumpur"}:
        slugs.add("tropical")
    if city in hills or kind in {"farm stay", "homestay", "cottage"}:
        slugs.add("countryside")
    if city == "udaipur":
        slugs.add("lakefront")
    if kind == "loft" or (listing.guest_favourite and kind in {"apartment", "flat", "loft"}):
        slugs.add("design")
    if city in {"jaipur", "mysore", "rome", "kyoto", "paris"}:
        slugs.add("historical-homes")
    return slugs


def ensure_listing_categories(db: Session) -> None:
    listings = list(db.scalars(select(Listing)).all())
    db.execute(delete(ListingCategory))
    for listing in listings:
        for slug in category_slugs_for(listing):
            db.add(ListingCategory(listing_id=listing.id, slug=slug))
    db.commit()


def ensure_catalog_listings(db: Session) -> None:
    """Insert a stay for every homepage city, using the Airbnb photos already saved locally."""
    hosts = list(db.scalars(select(User).where(User.role.in_(["host", "both"]))).all())
    guests = list(db.scalars(select(User).where(User.email.in_([row["email"] for row in GUESTS]))).all())
    amenities = list(db.scalars(select(Amenity).where(Amenity.name.in_(["Wifi", "Kitchen", "Air conditioning"]))).all())
    if not hosts or not guests:
        return
    existing = set(db.scalars(select(Listing.slug)).all())
    created: list[Listing] = []
    for index, entry in enumerate(_catalog_entries()):
        city = entry["city"]
        image_key = Path(entry["images"][0]).stem[:40]
        slug = re.sub(r"[^a-z0-9-]+", "-", f"{city}-{image_key}".lower()).strip("-")[:180]
        if slug in existing:
            continue
        existing.add(slug)
        lat, lng = _COORDS.get(city, (20.5937, 78.9629))
        area = entry["name"].split(" in ", 1)[1] if " in " in entry["name"] else city
        listing = Listing(
            host_id=hosts[index % len(hosts)].id,
            slug=slug,
            title=entry["name"] if not entry.get("suffix") else f"{_property_type(entry['name'])} in {area}",
            description=f"A place to stay in {area}. The photos are the homes shown for {city}.",
            property_type=_property_type(entry["name"]),
            location_city=city,
            location_area=area[:120],
            country=_COUNTRY.get(city, "India"),
            lat=lat + (index % 5) * 0.012,
            lng=lng + (index % 4) * 0.012,
            price_per_night=_nightly(entry["price"]),
            currency="INR",
            cleaning_fee=500,
            service_fee_pct=0.14,
            max_guests=4,
            bedrooms=1,
            beds=2,
            bathrooms=1.0,
            guest_favourite=(float(entry["rating"] or 0) >= 4.9),
            created_at=datetime.now(timezone.utc),
        )
        listing.amenities = amenities
        for photo_index, url in enumerate(entry["images"]):
            listing.photos.append(ListingPhoto(url=url, sort_order=photo_index))
        db.add(listing)
        created.append(listing)
    if created:
        db.flush()
        for index, listing in enumerate(created):
            for guest_index, guest in enumerate(guests):
                db.add(
                    Review(
                        listing_id=listing.id,
                        author_id=guest.id,
                        rating=4.7 + (guest_index * 0.1),
                        text=REVIEW_TEXTS[(index + guest_index) % len(REVIEW_TEXTS)],
                        cleanliness=4.8,
                        accuracy=4.7,
                        checkin=4.9,
                        communication=4.8,
                        location=4.8,
                        value=4.6,
                    )
                )
    pools: dict[str, list[str]] = {}
    for entry in _catalog_entries():
        pools.setdefault(entry["city"].lower(), [])
        for url in entry["images"]:
            if url not in pools[entry["city"].lower()]:
                pools[entry["city"].lower()].append(url)
    rows = db.scalars(select(Listing).options(selectinload(Listing.photos))).all()
    for listing in rows:
        key = listing.location_city.lower()
        images = pools.get(key, [])
        if not images:
            images = next((urls for name, urls in pools.items() if key in name or name in key), [])
        if not images or not any("picsum.photos" in photo.url for photo in listing.photos):
            continue
        for photo_index, photo in enumerate(sorted(listing.photos, key=lambda item: item.sort_order)):
            photo.url = images[photo_index % len(images)]
    db.commit()
