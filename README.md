# A 股研究 Agent

**简体中文** · [English](README.en.md) · [项目详情](https://a279679426.github.io/ashare-research-agent.html)

## 让 AI 读上市公司公告，怎么核对它引用的原文？

输入一份公告或财报文本，观察任务如何分流、制定分析步骤并返回带引文的证据。

## 快速开始

使用 Python 3.11+ 的虚拟环境。在仓库根目录执行以下命令启动 FastAPI 后端。

```sh
cd backend
python -m pip install -e .
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

打开 http://127.0.0.1:8000/docs。先调用 `GET /api/v1/ping`，确认返回 pong。再向 `POST /api/v1/analyze` 提交 title 和 content，对照原文检查引文。

## 公告请求示例

`POST /api/v1/analyze`

```json
{"title":"测试公告","content":"公司试制了两台样机。"}
```

在本地样例中，任务类型是 `announcement`，关键点包含「公司试制了两台样机」。

## 使用说明

通过本地测试客户端核对 ping 和公告分析响应。

原型依赖调用者提供正文。公告采集、实时行情与完整模型接入需要额外开发。示例适合验证任务流程。

## 相关文件

[backend/app/api/routes.py](backend/app/api/routes.py) · [backend/app/services/pipeline.py](backend/app/services/pipeline.py) · [backend/app/schemas/tasks.py](backend/app/schemas/tasks.py) · [docs/project-scope.md](docs/project-scope.md)
