from __future__ import annotations

import os
import uuid
from pathlib import Path
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Request, UploadFile
from pydantic import BaseModel

from app.deps import require_user_id

router = APIRouter(prefix="/api/host", tags=["host"])

UPLOAD_DIR = (
    Path("/tmp/uploads")
    if os.environ.get("VERCEL")
    else Path(__file__).resolve().parents[2] / "uploads"
)
ALLOWED = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
}
BY_SUFFIX = {".jpg": ".jpg", ".jpeg": ".jpg", ".png": ".png", ".webp": ".webp", ".gif": ".gif"}
MAX_BYTES = 8 * 1024 * 1024


class UploadOut(BaseModel):
    url: str


@router.post("/photos", response_model=UploadOut)
async def upload_photo(
    file: UploadFile,
    request: Request,
    _: Annotated[int, Depends(require_user_id)],
) -> UploadOut:
    suffix = ALLOWED.get(file.content_type or "")
    if suffix is None and file.filename:
        suffix = BY_SUFFIX.get(Path(file.filename).suffix.lower())
    if suffix is None:
        raise HTTPException(status_code=415, detail="Upload a JPEG, PNG, WebP, or GIF")
    payload = await file.read()
    if not payload:
        raise HTTPException(status_code=400, detail="Empty file")
    if len(payload) > MAX_BYTES:
        raise HTTPException(status_code=413, detail="Photo must be 8 MB or smaller")
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    name = f"{uuid.uuid4().hex}{suffix}"
    (UPLOAD_DIR / name).write_bytes(payload)
    base = str(request.base_url).rstrip("/")
    return UploadOut(url=f"{base}/uploads/{name}")
