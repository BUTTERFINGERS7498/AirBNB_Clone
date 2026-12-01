from __future__ import annotations

import os
from collections.abc import Generator
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker

# Ensure app modules import against a throwaway path before engine binds in tests.
os.environ.setdefault("DATABASE_URL", "sqlite:///:memory:")


@pytest.fixture()
def db_path(tmp_path: Path) -> Path:
    return tmp_path / "test_airbnb.db"


@pytest.fixture()
def client(db_path: Path, monkeypatch: pytest.MonkeyPatch) -> Generator[TestClient, None, None]:
    url = f"sqlite:///{db_path.as_posix()}"
    monkeypatch.setenv("DATABASE_URL", url)

    # Rebuild engine/session against the temp file DB for this test.
    from app import database, main
    from app.database import Base, create_db_engine
    from app.seed import seed_if_empty

    engine = create_db_engine(url)
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

    monkeypatch.setattr(database, "engine", engine)
    monkeypatch.setattr(database, "SessionLocal", TestingSessionLocal)
    monkeypatch.setattr(main, "SessionLocal", TestingSessionLocal)
    monkeypatch.setattr(main, "init_db", lambda: Base.metadata.create_all(bind=engine))

    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        seed_if_empty(db)
    finally:
        db.close()

    with TestClient(main.app) as test_client:
        yield test_client


@pytest.fixture()
def host_id(client: TestClient) -> int:
    from sqlalchemy import select

    from app.database import SessionLocal
    from app.models import User

    db = SessionLocal()
    try:
        user = db.scalars(select(User).where(User.email == "priya.host@example.com")).one()
        return user.id
    finally:
        db.close()


@pytest.fixture()
def guest_id(client: TestClient) -> int:
    from sqlalchemy import select

    from app.database import SessionLocal
    from app.models import User

    db = SessionLocal()
    try:
        user = db.scalars(select(User).where(User.email == "ananya.guest@example.com")).one()
        return user.id
    finally:
        db.close()
