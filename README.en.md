# A-Share Research Agent

[简体中文](README.md) · **English** · [Project details](https://a279679426.github.io/en/ashare-research-agent.html)

## How do I trace an agent’s answer back to a passage in a Chinese company filing?

Submit a filing or earnings report and follow how the service routes the task, plans the analysis and returns supporting quotes.

## Quick start

In a Python 3.11+ virtual environment, start the FastAPI backend from the repository root.

```sh
cd backend
python -m pip install -e .
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Visit http://127.0.0.1:8000/docs. Check `GET /api/v1/ping` for pong. Submit title and content to `POST /api/v1/analyze` and verify the returned quotes against the source.

## Sample filing request

`POST /api/v1/analyze`

```json
{"title":"测试公告","content":"公司试制了两台样机。"}
```

The local response selects `announcement` and identifies the two prototype units as a key point.

## Usage notes

Checked ping and analysis responses with a local test client.

The prototype expects caller-supplied text. Filing ingestion, live quotes and full model integration need additional work. Use it to inspect the processing pipeline.

## Files and resources

[backend/app/api/routes.py](backend/app/api/routes.py) · [backend/app/services/pipeline.py](backend/app/services/pipeline.py) · [backend/app/schemas/tasks.py](backend/app/schemas/tasks.py) · [docs/project-scope.md](docs/project-scope.md)
