import hashlib
from datetime import datetime, timezone
from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Detection, Field
from app.schemas import DetectionOut

router = APIRouter(prefix="/api/detect", tags=["detection"])

MAX_BYTES = 5 * 1024 * 1024

# Placeholder until the real model: turns a scan's severity into a field health score.
_HEALTH_BY_SEVERITY = {"high": 60, "medium": 78, "low": 92}

_samples: list[DetectionOut] = [
    DetectionOut(
        disease="Leaf blight",
        crop="Wheat",
        confidence=92,
        severity="high",
        description="Brown, elongated lesions that spread quickly in warm, humid weather.",
        actions=[
            "Remove and destroy heavily infected leaves",
            "Apply a recommended fungicide within 48 hours",
            "Avoid overhead irrigation",
        ],
    ),
    DetectionOut(
        disease="Powdery mildew",
        crop="Wheat",
        confidence=81,
        severity="medium",
        description="White powdery patches on the leaf surface, usually in cool, dry-day conditions.",
        actions=[
            "Improve air flow between plants",
            "Monitor neighbouring plants for 5 to 7 days",
            "Apply a sulphur-based treatment if it spreads",
        ],
    ),
    DetectionOut(
        disease="Healthy leaf",
        crop="Wheat",
        confidence=96,
        severity="low",
        description="No visible signs of disease on this leaf.",
        actions=["Continue routine monitoring", "Keep a regular irrigation schedule"],
    ),
]


def _is_supported_image(data: bytes) -> bool:
    if data.startswith(b"\xff\xd8\xff"):  # JPEG
        return True
    if data.startswith(b"\x89PNG\r\n\x1a\n"):  # PNG
        return True
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":  # WebP
        return True
    return False


@router.post("", response_model=DetectionOut)
def detect(
    image: Annotated[UploadFile, File()],
    field_id: Annotated[int | None, Form()] = None,
    db: Session = Depends(get_db),
):
    field = None
    if field_id is not None:
        field = db.get(Field, field_id)
        if field is None:
            raise HTTPException(status_code=404, detail="Field not found")

    data = image.file.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise HTTPException(status_code=413, detail="Image must be under 5 MB.")
    if not _is_supported_image(data):
        raise HTTPException(status_code=415, detail="Please upload a JPG, PNG or WebP image.")

    # Placeholder: replace this with the real model later.
    index = hashlib.sha256(data).digest()[0] % len(_samples)
    result = _samples[index]

    if field is not None:
        db.add(
            Detection(
                field_id=field.id,
                disease=result.disease,
                crop=result.crop,
                confidence=result.confidence,
                severity=result.severity,
                description=result.description,
                actions=list(result.actions),
            )
        )
        field.health = _HEALTH_BY_SEVERITY[result.severity]
        field.risk = result.severity
        field.last_scan_at = datetime.now(timezone.utc)
        db.commit()

    return result