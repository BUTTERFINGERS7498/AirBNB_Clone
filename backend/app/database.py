from __future__ import annotations

import os
import shutil
from collections.abc import Generator
from pathlib import Path

from sqlalchemy import create_engine, event
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

DEFAULT_DB_URL = "sqlite:///./airbnb_india.db"


def prepare_database_url() -> None:
    """On Vercel the project directory is read-only, so the seeded SQLite file is copied to /tmp."""
    if os.environ.get("DATABASE_URL") or not os.environ.get("VERCEL"):
        return
    source = Path(__file__).resolve().parents[1] / "airbnb_india.db"
    target = Path("/tmp/airbnb_india.db")
    if source.is_file() and not target.exists():
        shutil.copy(source, target)
    os.environ["DATABASE_URL"] = "sqlite:////tmp/airbnb_india.db"


prepare_database_url()


def get_database_url() -> str:
    return os.environ.get("DATABASE_URL", DEFAULT_DB_URL)


def create_db_engine(url: str | None = None):
    db_url = url or get_database_url()
    connect_args = {"check_same_thread": False} if db_url.startswith("sqlite") else {}
    engine = create_engine(db_url, connect_args=connect_args)

    if db_url.startswith("sqlite"):

        @event.listens_for(engine, "connect")
        def _set_sqlite_pragma(dbapi_connection, connection_record) -> None:  # noqa: ARG001
            cursor = dbapi_connection.cursor()
            cursor.execute("PRAGMA foreign_keys=ON")
            cursor.close()

    return engine


engine = create_db_engine()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db(bind=None) -> None:
    from sqlalchemy import inspect, text

    from app import models  # noqa: F401

    target = bind or engine
    pending: list[tuple[int, int]] = []
    inspector = inspect(target)
    if inspector.has_table("wishlist_items"):
        columns = {column["name"] for column in inspector.get_columns("wishlist_items")}
        if "user_id" in columns and "wishlist_id" not in columns:
            with target.begin() as conn:
                pending = [
                    (row[0], row[1])
                    for row in conn.execute(text("SELECT user_id, listing_id FROM wishlist_items"))
                ]
                conn.execute(text("DROP TABLE wishlist_items"))
    Base.metadata.create_all(bind=target)
    if not pending:
        return
    grouped: dict[int, list[int]] = {}
    for user_id, listing_id in pending:
        grouped.setdefault(user_id, []).append(listing_id)
    with Session(target) as db:
        for user_id, listing_ids in grouped.items():
            wishlist = models.Wishlist(user_id=user_id, name="Saved")
            db.add(wishlist)
            db.flush()
            for listing_id in listing_ids:
                db.add(models.WishlistItem(wishlist_id=wishlist.id, listing_id=listing_id))
        db.commit()
