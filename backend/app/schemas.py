from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, PositiveFloat, StringConstraints
from pydantic.alias_generators import to_camel

Severity = Literal["high", "medium", "low"]


class CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class FieldCreate(CamelModel):
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=60)]
    crop: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=40)]
    area_acres: PositiveFloat


class FieldOut(CamelModel):
    id: int
    name: str
    crop: str
    area_acres: float
    health: int | None
    risk: Severity | None
    last_scan: str

class AlertOut(CamelModel):
    id: int
    disease: str
    crop: str
    region: str
    severity: Severity
    cases: int
    reported: str

class DetectionOut(CamelModel):
    disease: str
    crop: str
    confidence: int
    severity: Severity
    description: str
    actions: list[str]

class ThreatOut(CamelModel):
    name: str
    field: str
    level: Severity


class ReportOut(CamelModel):
    id: int
    field: str
    finding: str
    level: Severity
    time: str


class TrendPoint(CamelModel):
    week: str
    health: int | None


class DashboardOut(CamelModel):
    fields_monitored: int
    scanned_fields: int
    avg_health: int | None
    fields_at_risk: int
    risk_score: int | None
    risk_level: Severity | None
    affected_area_pct: float | None
    trend: list[TrendPoint]
    threats: list[ThreatOut]
    reports: list[ReportOut]