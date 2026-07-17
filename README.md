# 정신차려앱

개인 패턴 기록과 AI 코칭을 위한 최소 MVP 기반입니다.

사용자는 앞으로 기분, 에너지, 선택한 생활 요인, 머릿속을 차지한 생각 한 가지를 짧게 기록하게 됩니다. 시간이 지나면 `호코치`가 반복되는 개인 패턴을 발견하도록 돕습니다. 이 프로젝트는 할 일 앱, 의료 진단 도구, 치료의 대체재가 아닙니다.

## Structure

```text
apps/
  web/  Next.js, TypeScript, Tailwind CSS, App Router
  api/  Python, FastAPI, Pydantic, uv
```

## Prerequisites

- Node.js 20+
- npm 11+
- Python 3.12+
- uv

## Windows PowerShell Setup

Install web dependencies from the repository root:

```powershell
npm install
```

Create local environment files:

```powershell
Copy-Item apps\web\.env.example apps\web\.env.local
Copy-Item apps\api\.env.example apps\api\.env
```

Install or sync API dependencies:

```powershell
Set-Location apps\api
uv --native-tls sync
Set-Location ..\..
```

## Run Locally

Start the web app:

```powershell
npm run dev:web
```

Open http://localhost:3000.

Start the API in another PowerShell window:

```powershell
Set-Location apps\api
uv --native-tls run api
```

Open http://127.0.0.1:8000/health.

## Current MVP Scope

- Minimal Korean welcome page.
- FastAPI `/health` endpoint.
- 향후 OpenAI Agents SDK와 Supabase/PostgreSQL 연동을 위한 환경 변수 자리.
- No authentication, database, charts, or AI agent implementation yet.

OpenAI 및 Supabase 관련 값은 아직 읽기 위한 설정 자리만 있으며 SDK 호출이나 서비스 연결은 구현하지 않았습니다.

## Checks

Run frontend checks from the repository root:

```powershell
npm run lint:web
npm run typecheck:web
npm run build:web
```

Run API checks:

```powershell
Set-Location apps\api
uv run ruff format --check .
uv run ruff check .
uv run python -m compileall src
```
