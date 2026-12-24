from datetime import datetime, timedelta, timezone

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Alert, Field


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

    db.commit()