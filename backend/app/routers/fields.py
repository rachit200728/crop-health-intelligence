from itertools import count

from fastapi import APIRouter, HTTPException, status

from app.schemas import FieldCreate, FieldOut

router = APIRouter(prefix="/api/fields", tags=["fields"])

_fields: list[FieldOut] = [
    FieldOut(id=1, name="North field", crop="Wheat", area_acres=6.5, health=71, risk="high", last_scan="today"),
    FieldOut(id=2, name="East plot", crop="Wheat", area_acres=3.2, health=82, risk="medium", last_scan="today"),
    FieldOut(id=3, name="South field", crop="Rice", area_acres=8.0, health=91, risk="low", last_scan="yesterday"),
    FieldOut(id=4, name="West plot", crop="Maize", area_acres=4.1, health=94, risk="low", last_scan="yesterday"),
    FieldOut(id=5, name="River bank", crop="Sugarcane", area_acres=5.7, health=88, risk="low", last_scan="3 days ago"),
]
_ids = count(6)


@router.get("", response_model=list[FieldOut])
def list_fields():
    return _fields


@router.post("", response_model=FieldOut, status_code=status.HTTP_201_CREATED)
def create_field(data: FieldCreate):
    field = FieldOut(
        id=next(_ids),
        name=data.name,
        crop=data.crop,
        area_acres=data.area_acres,
        health=None,
        risk=None,
        last_scan="never",
    )
    _fields.insert(0, field)
    return field


@router.delete("/{field_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_field(field_id: int):
    for index, field in enumerate(_fields):
        if field.id == field_id:
            del _fields[index]
            return
    raise HTTPException(status_code=404, detail="Field not found")