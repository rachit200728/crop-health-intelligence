from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Field
from app.schemas import FieldCreate, FieldOut
from app.timeago import time_ago

router = APIRouter(prefix="/api/fields", tags=["fields"])


def to_out(f: Field) -> FieldOut:
    return FieldOut(
        id=f.id,
        name=f.name,
        crop=f.crop,
        area_acres=f.area_acres,
        health=f.health,
        risk=f.risk,
        last_scan=time_ago(f.last_scan_at),
    )


@router.get("", response_model=list[FieldOut])
def list_fields(db: Session = Depends(get_db)):
    rows = db.scalars(select(Field).order_by(Field.id.desc())).all()
    return [to_out(f) for f in rows]


@router.post("", response_model=FieldOut, status_code=status.HTTP_201_CREATED)
def create_field(data: FieldCreate, db: Session = Depends(get_db)):
    field = Field(name=data.name, crop=data.crop, area_acres=data.area_acres)
    db.add(field)
    db.commit()
    db.refresh(field)
    return to_out(field)


@router.delete("/{field_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_field(field_id: int, db: Session = Depends(get_db)):
    field = db.get(Field, field_id)
    if field is None:
        raise HTTPException(status_code=404, detail="Field not found")
    db.delete(field)
    db.commit()