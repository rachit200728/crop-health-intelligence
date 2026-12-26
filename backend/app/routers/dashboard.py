from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Detection, Field
from app.schemas import DashboardOut, ReportOut, ThreatOut, TrendPoint
from app.scoring import HEALTH_BY_SEVERITY
from app.timeago import time_ago

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])

WEEKS = 8
RISK_WEIGHT = {"high": 2, "medium": 1, "low": 0}
SEVERITY_ORDER = {"high": 0, "medium": 1, "low": 2}


def _level_from_score(score: int) -> str:
    if score >= 67:
        return "high"
    if score >= 34:
        return "medium"
    return "low"


@router.get("", response_model=DashboardOut)
def get_dashboard(db: Session = Depends(get_db)):
    now = datetime.now(timezone.utc)

    fields = db.scalars(select(Field)).all()
    names = {f.id: f.name for f in fields}
    scanned = [f for f in fields if f.risk is not None and f.health is not None]
    at_risk = [f for f in scanned if f.risk in ("high", "medium")]

    avg_health = round(sum(f.health for f in scanned) / len(scanned)) if scanned else None

    risk_score = None
    risk_level = None
    if scanned:
        points = sum(RISK_WEIGHT[f.risk] for f in scanned)
        risk_score = round(100 * points / (2 * len(scanned)))
        risk_level = _level_from_score(risk_score)

    total_area = sum(f.area_acres for f in fields)
    affected_area = sum(f.area_acres for f in at_risk)
    affected_pct = round(100 * affected_area / total_area, 1) if total_area else None

    latest = db.scalars(
        select(Detection)
        .distinct(Detection.field_id)
        .order_by(Detection.field_id, Detection.created_at.desc())
    ).all()
    problems = [d for d in latest if d.severity in ("high", "medium")]
    problems.sort(key=lambda d: (SEVERITY_ORDER[d.severity], -d.confidence))
    threats = [ThreatOut(name=d.disease, field=names[d.field_id], level=d.severity) for d in problems[:3]]

    since = now - timedelta(weeks=WEEKS)
    rows = db.execute(
        select(Detection.severity, Detection.created_at).where(Detection.created_at >= since)
    ).all()
    buckets: list[list[int]] = [[] for _ in range(WEEKS)]
    for severity, created_at in rows:
        weeks_ago = (now - created_at).days // 7
        if 0 <= weeks_ago < WEEKS:
            buckets[weeks_ago].append(HEALTH_BY_SEVERITY[severity])
    trend = []
    for i in range(WEEKS):
        values = buckets[WEEKS - 1 - i]
        trend.append(TrendPoint(week=f"W{i + 1}", health=round(sum(values) / len(values)) if values else None))

    recent = db.scalars(select(Detection).order_by(Detection.created_at.desc()).limit(4)).all()
    reports = [
        ReportOut(
            id=d.id,
            field=names[d.field_id],
            finding=f"{d.disease} · {d.crop}",
            level=d.severity,
            time=time_ago(d.created_at).capitalize(),
        )
        for d in recent
    ]

    return DashboardOut(
        fields_monitored=len(fields),
        scanned_fields=len(scanned),
        avg_health=avg_health,
        fields_at_risk=len(at_risk),
        risk_score=risk_score,
        risk_level=risk_level,
        affected_area_pct=affected_pct,
        trend=trend,
        threats=threats,
        reports=reports,
    )