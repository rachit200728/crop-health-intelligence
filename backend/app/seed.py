from datetime import datetime, timedelta, timezone

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Alert, Detection, Field

# (disease, severity, confidence, description, actions)
HEALTHY = ("Healthy leaf", "low", 96, "No visible signs of disease on this leaf.", ["Continue routine monitoring"])
MILDEW = (
    "Powdery mildew",
    "medium",
    81,
    "White powdery patches on the leaf surface.",
    ["Improve air flow between plants", "Monitor neighbouring plants for 5 to 7 days"],
)
BLIGHT = (
    "Leaf blight",
    "high",
    92,
    "Brown, elongated lesions that spread quickly in warm, humid weather.",
    ["Remove and destroy heavily infected leaves", "Apply a recommended fungicide within 48 hours"],
)

# One scan a week for 8 weeks, oldest first. The last entry matches the field's current status.
HISTORY = {
    "North field": [HEALTHY, HEALTHY, HEALTHY, MILDEW, MILDEW, BLIGHT, BLIGHT, BLIGHT],
    "East plot": [HEALTHY, HEALTHY, HEALTHY, HEALTHY, HEALTHY, MILDEW, MILDEW, MILDEW],
    "South field": [HEALTHY] * 8,
    "West plot": [HEALTHY] * 8,
    "River bank": [HEALTHY] * 8,
}


def seed(db: Session) -> None:
    now = datetime.now(timezone.utc)

    if db.scalar(select(func.count()).select_from(Field)) == 0:
        # (name, crop, area, health, risk, hours since last scan)
        fields = [
            ("North field", "Wheat", 6.5, 71, "high", 3),
            ("East plot", "Wheat", 3.2, 82, "medium", 5),
            ("South field", "Rice", 8.0, 91, "low", 26),
            ("West plot", "Maize", 4.1, 94, "low", 30),
            ("River bank", "Sugarcane", 5.7, 88, "low", 75),
        ]
        for name, crop, area, health, risk, hours in reversed(fields):
            db.add(
                Field(
                    name=name,
                    crop=crop,
                    area_acres=area,
                    health=health,
                    risk=risk,
                    last_scan_at=now - timedelta(hours=hours),
                )
            )
        db.flush()

    if db.scalar(select(func.count()).select_from(Alert)) == 0:
        # (disease, crop, region, severity, cases, hours since reported)
        alerts = [
            ("Leaf blight", "Wheat", "North Block", "high", 48, 2),
            ("Brown spot", "Rice", "River Block", "high", 31, 5),
            ("Powdery mildew", "Wheat", "East Block", "medium", 22, 26),
            ("Late blight", "Potato", "Hill Block", "medium", 17, 30),
            ("Rust", "Wheat", "South Block", "low", 9, 50),
            ("Leaf curl", "Tomato", "Valley Block", "low", 6, 75),
        ]
        for disease, crop, region, severity, cases, hours in alerts:
            db.add(
                Alert(
                    disease=disease,
                    crop=crop,
                    region=region,
                    severity=severity,
                    cases=cases,
                    reported_at=now - timedelta(hours=hours),
                )
            )

    if db.scalar(select(func.count()).select_from(Detection)) == 0:
        by_name = {f.name: f for f in db.scalars(select(Field)).all()}
        for name, scans in HISTORY.items():
            field = by_name.get(name)
            if field is None or field.last_scan_at is None:
                continue
            for index, (disease, severity, confidence, description, actions) in enumerate(scans):
                weeks_back = len(scans) - 1 - index
                db.add(
                    Detection(
                        field_id=field.id,
                        disease=disease,
                        crop=field.crop,
                        confidence=confidence,
                        severity=severity,
                        description=description,
                        actions=list(actions),
                        created_at=field.last_scan_at - timedelta(weeks=weeks_back),
                    )
                )

    db.commit()