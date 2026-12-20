from fastapi import APIRouter

from app.schemas import AlertOut

router = APIRouter(prefix="/api/alerts", tags=["alerts"])

_alerts: list[AlertOut] = [
    AlertOut(id=1, disease="Leaf blight", crop="Wheat", region="North Block", severity="high", cases=48, reported="2 hours ago"),
    AlertOut(id=2, disease="Brown spot", crop="Rice", region="River Block", severity="high", cases=31, reported="5 hours ago"),
    AlertOut(id=3, disease="Powdery mildew", crop="Wheat", region="East Block", severity="medium", cases=22, reported="Yesterday"),
    AlertOut(id=4, disease="Late blight", crop="Potato", region="Hill Block", severity="medium", cases=17, reported="Yesterday"),
    AlertOut(id=5, disease="Rust", crop="Wheat", region="South Block", severity="low", cases=9, reported="2 days ago"),
    AlertOut(id=6, disease="Leaf curl", crop="Tomato", region="Valley Block", severity="low", cases=6, reported="3 days ago"),
]


@router.get("", response_model=list[AlertOut])
def list_alerts():
    return _alerts