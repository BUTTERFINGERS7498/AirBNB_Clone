from __future__ import annotations

from datetime import date


def nights_between(check_in: date, check_out: date) -> int:
    delta = (check_out - check_in).days
    if delta <= 0:
        raise ValueError("check_out must be after check_in")
    return delta


def price_breakdown(
    *,
    price_per_night: int,
    cleaning_fee: int,
    service_fee_pct: float,
    check_in: date,
    check_out: date,
    currency: str = "INR",
) -> dict:
    """Compute trip total with cleaning fee and service fee (India / INR)."""
    nights = nights_between(check_in, check_out)
    nights_subtotal = price_per_night * nights
    service_fee = int(round(nights_subtotal * service_fee_pct))
    total = nights_subtotal + cleaning_fee + service_fee
    return {
        "currency": currency,
        "nights": nights,
        "price_per_night": price_per_night,
        "nights_subtotal": nights_subtotal,
        "cleaning_fee": cleaning_fee,
        "service_fee_pct": service_fee_pct,
        "service_fee": service_fee,
        "total": total,
    }


def dates_overlap(a_in: date, a_out: date, b_in: date, b_out: date) -> bool:
    """Half-open intervals [check_in, check_out) overlap check."""
    return a_in < b_out and b_in < a_out
