from app.schemas.tasks import ExecutionPlan, TaskType


def build_plan(task_type: TaskType) -> ExecutionPlan:
    base_steps = ["识别任务目标", "抽取关键信息", "生成结构化结论", "输出结果校验"]

    task_specific: dict[TaskType, list[str]] = {
        "announcement": ["识别公告类型", "提取事件主体与核心事项", "判断潜在影响与风险"],
        "financial_report": ["提取关键财务指标", "识别经营亮点与风险点", "总结管理层表述变化"],
        "event_brief": ["整合事件背景", "提炼影响链条", "输出研究快报"],
        "qa": ["识别用户问题", "在上下文中定位答案", "生成追溯式回答"],
    }

    return ExecutionPlan(task_type=task_type, steps=task_specific[task_type] + base_steps)

