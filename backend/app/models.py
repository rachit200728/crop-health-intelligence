from datetime import datetime

from sqlalchemy import JSON, CheckConstraint, DateTime, ForeignKey, String, Text, func

from sqlalchemy.orm import Mapped, mapped_column

from app.db import Base


class Field(Base):
    __tablename__ = "fields"
    __table_args__ = (
        CheckConstraint("area_acres > 0", name="ck_fields_area_positive"),
        CheckConstraint("health IS NULL OR health BETWEEN 0 AND 100", name="ck_fields_health_range"),
        CheckConstraint("risk IS NULL OR risk IN ('high', 'medium', 'low')", name="ck_fields_risk_valid"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(60))
    crop: Mapped[str] = mapped_column(String(40))
    area_acres: Mapped[float]
    health: Mapped[int | None]
    risk: Mapped[str | None] = mapped_column(String(10))
    last_scan_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class Alert(Base):
    __tablename__ = "alerts"
    __table_args__ = (
        CheckConstraint("severity IN ('high', 'medium', 'low')", name="ck_alerts_severity_valid"),
        CheckConstraint("cases >= 0", name="ck_alerts_cases_non_negative"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    disease: Mapped[str] = mapped_column(String(80))
    crop: Mapped[str] = mapped_column(String(40))
    region: Mapped[str] = mapped_column(String(60))
    severity: Mapped[str] = mapped_column(String(10))
    cases: Mapped[int]
    reported_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))

class Detection(Base):
    __tablename__ = "detections"
    __table_args__ = (
        CheckConstraint("severity IN ('high', 'medium', 'low')", name="ck_detections_severity_valid"),
        CheckConstraint("confidence BETWEEN 0 AND 100", name="ck_detections_confidence_range"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    field_id: Mapped[int] = mapped_column(ForeignKey("fields.id", ondelete="CASCADE"), index=True)
    disease: Mapped[str] = mapped_column(String(80))
    crop: Mapped[str] = mapped_column(String(40))
    confidence: Mapped[int]
    severity: Mapped[str] = mapped_column(String(10))
    description: Mapped[str] = mapped_column(Text)
    actions: Mapped[list[str]] = mapped_column(JSON)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())