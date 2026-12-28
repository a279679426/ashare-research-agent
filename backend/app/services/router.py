from app.schemas.tasks import AnalysisRequest, TaskType


def detect_task_type(payload: AnalysisRequest) -> TaskType:
    if payload.task_hint:
        return payload.task_hint

    title = payload.title.lower()
    doc_type = (payload.doc_type or "").lower()
    content = payload.content.lower()

    if any(word in title + doc_type for word in ["年报", "半年报", "季报", "财报"]):
        return "financial_report"
    if any(word in title + doc_type for word in ["公告", "回购", "减持", "订单", "定增", "合同"]):
        return "announcement"
    if any(word in content for word in ["影响", "事件", "快报", "行业", "催化"]):
        return "event_brief"
    return "qa"

