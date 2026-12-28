from fastapi import APIRouter

from app.schemas.tasks import AnalysisRequest, AnalysisResult
from app.services.pipeline import run_analysis


router = APIRouter(prefix="/api/v1")


@router.get("/ping")
def ping() -> dict[str, str]:
    return {"message": "pong"}


@router.post("/analyze", response_model=AnalysisResult)
def analyze(payload: AnalysisRequest) -> AnalysisResult:
    return run_analysis(payload)

