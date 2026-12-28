from app.schemas.tasks import EvidenceItem


def extract_evidence(content: str, limit: int = 3) -> list[EvidenceItem]:
    chunks = [line.strip() for line in content.splitlines() if line.strip()]
    selected = chunks[:limit] if chunks else [content[:160]]

    evidence: list[EvidenceItem] = []
    for chunk in selected:
        evidence.append(
            EvidenceItem(
                quote=chunk[:180],
                reason="该片段包含任务相关的原始表述，可作为结果生成的直接依据。",
            )
        )
    return evidence

