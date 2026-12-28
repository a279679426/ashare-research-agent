# A 股研究 Agent / ashare-research-agent

简体中文 · [English](README.en.md)

**把 A 股研究请求组织为多步骤分析流程和前后端交互。**

A-share market research agent prototype.

用于展示研究流程、数据接口和结果组织，优先使用示例数据。

## 项目入口

[backend](backend)

## 当前范围

研究原型。

---

<!-- catalog-intro-end -->
## A股投研分析智能体系统

本项目面向 A 股 AI 行业上市公司投研场景，构建一个可用于论文、答辩展示与求职作品集的智能体系统原型。系统聚焦三类核心任务：

1. 公告解读
2. 财报摘要
3. 事件研究快报

## V1 范围

V1 目标不是做成完整金融平台，而是先打通一条可运行的核心链路：

1. 文档输入
2. 任务理解与路由
3. 任务规划
4. 证据抽取
5. 结构化结果生成
6. 前端展示

## 项目结构

```text
ashare-research-agent/
├── backend/                  # FastAPI 后端
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── schemas/
│   │   └── services/
│   └── pyproject.toml
├── frontend/                 # Next.js 前端工作台
│   ├── app/
│   ├── components/
│   └── package.json
└── docs/
    └── project-scope.md      # 项目范围与默认约束
```

## 默认技术路线

1. 前端：Next.js + TypeScript
2. 后端：FastAPI
3. 大模型：DeepSeek API，默认模型 `deepseek-v4-pro`
4. 编排：当前以服务化链路实现，后续可演进为 LangGraph
5. 检索：V1 先做轻量证据抽取，后续接 PostgreSQL + pgvector

## 当前状态

已完成：

1. 独立项目骨架
2. 后端任务链路雏形
3. 前端研究工作台雏形

待完成：

1. A 股公告与财报数据采集
2. DeepSeek 正式接入
3. 检索与记忆层增强
4. 实验数据集构建与评测脚本
