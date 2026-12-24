from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import fields, alerts, detection

app = FastAPI(title="Crop Health Intelligence API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"status": "ok"}

app.include_router(fields.router)
app.include_router(alerts.router)
app.include_router(detection.router)