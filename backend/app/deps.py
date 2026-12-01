from __future__ import annotations

from fastapi import Header, HTTPException, Query
from sqlalchemy.orm import Session

from app.models import User


def resolve_user_id(
    x_user_id: int | None = Header(default=None, alias="X-User-Id"),
    user_id: int | None = Query(default=None),
) -> int | None:
    """Mock auth: prefer X-User-Id header, fall back to user_id query param."""
    if x_user_id is not None:
        return x_user_id
    return user_id


def require_user_id(
    x_user_id: int | None = Header(default=None, alias="X-User-Id"),
    user_id: int | None = Query(default=None),
) -> int:
    resolved = resolve_user_id(x_user_id=x_user_id, user_id=user_id)
    if resolved is None:
        raise HTTPException(status_code=401, detail="Missing user id (X-User-Id header or user_id query)")
    return resolved


def get_user_or_404(db: Session, user_id: int) -> User:
    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=404, detail=f"User {user_id} not found")
    return user


def require_host(user: User) -> None:
    if user.role not in ("host", "both"):
        raise HTTPException(status_code=403, detail="User is not a host")
