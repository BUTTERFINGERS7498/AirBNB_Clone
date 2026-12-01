"""Vercel Python entry. The runtime imports `app` from this file. Nothing else calls it."""

from app.main import app

__all__ = ["app"]
