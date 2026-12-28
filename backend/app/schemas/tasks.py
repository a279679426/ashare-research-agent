from typing import Literal

from pydantic import BaseModel, Field


TaskType = Literal["announcement", "financial_report", "event_brief", "qa"]


class AnalysisRequest(BaseModel):
    title: str = Field(..., description="文档标题")
    content: str = Field(..., description="文档正文")
    company: str | None = Field(default=None, description="公司名称")
    doc_type: str | None = Field(default=None, description="文档类型")
    task_hint: TaskType | None = Field(default=None, description="任务提示")


class EvidenceItem(BaseModel):
    quote: str
    reason: str


class ExecutionPlan(BaseModel):
    task_type: TaskType
    steps: list[str]


class AnalysisResult(BaseModel):
    task_type: TaskType
    summary: str
    key_points: list[str]
    risks: list[str]
    follow_ups: list[str]
    evidence: list[EvidenceItem]
    plan: ExecutionPlan
    generated_by: str

