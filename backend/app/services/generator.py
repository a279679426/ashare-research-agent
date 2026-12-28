from app.schemas.tasks import AnalysisRequest, AnalysisResult, ExecutionPlan


def _split_sentences(content: str) -> list[str]:
    raw = content.replace("。", "\n").replace("；", "\n").replace(";", "\n")
    return [item.strip() for item in raw.splitlines() if item.strip()]


def generate_result(
    payload: AnalysisRequest,
    plan: ExecutionPlan,
    evidence_quotes: list[str],
) -> AnalysisResult:
    sentences = _split_sentences(payload.content)
    key_points = sentences[:3] if sentences else [payload.content[:120]]
    risks = [s for s in sentences if any(word in s for word in ["风险", "波动", "不确定", "下滑", "减值"])]
    follow_ups = [
        "继续跟踪后续公告与经营披露。",
        "结合历史财报与同行数据验证本次结论。",
    ]

    if plan.task_type == "financial_report":
        summary = f"系统已完成对《{payload.title}》的财报型解读，重点关注经营表现、指标变化与风险提示。"
    elif plan.task_type == "announcement":
        summary = f"系统已完成对《{payload.title}》的公告型解读，重点提炼事件内容、潜在影响与后续跟踪点。"
    elif plan.task_type == "event_brief":
        summary = f"系统已基于《{payload.title}》生成事件研究快报，重点分析事件背景与影响链条。"
    else:
        summary = f"系统已围绕《{payload.title}》生成投研问答式分析结果。"

    return AnalysisResult(
        task_type=plan.task_type,
        summary=summary,
        key_points=key_points[:5],
        risks=risks[:5] or ["当前文本中未识别出明确风险表述，建议结合后续披露继续验证。"],
        follow_ups=follow_ups,
        evidence=[
            {"quote": quote, "reason": "用于支撑当前分析结论。"}
            for quote in evidence_quotes
        ],
        plan=plan,
        generated_by="rule-based-v1",
    )

