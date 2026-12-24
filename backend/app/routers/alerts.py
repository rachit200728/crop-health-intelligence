from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Alert
from app.schemas import AlertOut
from app.timeago import time_ago

router = APIRouter(prefix="/api/alerts", tags=["alerts"])


@router.get("", response_model=list[AlertOut])
def list_alerts(db: Session = Depends(get_db)):
    rows = db.scalars(select(Alert).order_by(Alert.reported_at.desc())).all()
    return [
        AlertOut(
            id=a.id,
            disease=a.disease,
            crop=a.crop,
            region=a.region,
            severity=a.severity,
            cases=a.cases,
            reported=time_ago(a.reported_at).capitalize(),
        )
        for a in rows
    ]