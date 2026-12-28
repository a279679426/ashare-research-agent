from app.schemas.tasks import AnalysisRequest, AnalysisResult
from app.services.evidence import extract_evidence
from app.services.generator import generate_result
from app.services.planner import build_plan
from app.services.router import detect_task_type


def run_analysis(payload: AnalysisRequest) -> AnalysisResult:
    task_type = detect_task_type(payload)
    plan = build_plan(task_type)
    evidence = extract_evidence(payload.content)
    result = generate_result(payload, plan, [item.quote for item in evidence])
    result.evidence = evidence
    return result

