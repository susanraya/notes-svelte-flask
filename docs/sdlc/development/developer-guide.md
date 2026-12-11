# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `feb7651` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This is a generated personal notes app with two independently generated pieces in one repo: a Svelte 5 + Vite frontend implementing all approved screens against seeded sample data, and a Flask 3 backend scaffold that currently only exposes a health check, with SQLAlchemy wired up but no models or routes yet beyond stubs. The approved stack is Svelte, Flask, PostgreSQL 16, and AWS, but locally the backend defaults to SQLite so it runs with no database server required.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for the frontend, Vite 6 / Svelte 5 toolchain)
- npm
- Python 3.12
- pip
- Docker and Docker Compose (only needed to run the PostgreSQL service in docker-compose.yml)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository.
2. Backend: cd backend && pip install -r requirements.txt
3. (Optional) To use PostgreSQL instead of the SQLite default, run docker compose up -d from the repo root, then set DATABASE_URL to the Postgres connection string (use <database-password> in place of the literal value in docker-compose.yml) before starting Flask.
4. Backend: start the API with flask --app app run --debug
5. Frontend: cd frontend && npm install
6. Frontend: npm run dev to start the Vite dev server (defaults to pointing at http://localhost:8000 for the API via VITE_API_BASE_URL).
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| backend dev | `flask --app app run --debug` | Runs the Flask app factory in backend/app with debug reload; serves GET /health. |
| frontend dev | `npm run dev` | Starts the Vite dev server for the Svelte 5 frontend. |
| frontend build | `npm run build` | Bundles the app with Vite (no typechecking). |
| frontend preview | `npm run preview` | Serves the production build locally. |
| frontend typecheck | `npm run typecheck` | Runs svelte-check over the TypeScript in the generated screens. |
| gen:api | `npm run gen:api` | Exports the backend's OpenAPI spec and regenerates frontend/src/api/schema.ts from it. |
| docker compose (db) | `docker compose up -d` | Starts the postgres:16-alpine database service defined in docker-compose.yml. |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `backend/` | Flask 3 service: app factory, database setup, models, route blueprints (currently stubs), tests. |
| `backend/app` | Application package: __init__.py (app factory, CORS, /health), database.py (SQLAlchemy engine/session), models.py (empty Base), routes/ (blueprint package), stubs.py. |
| `backend/scripts` | export_openapi.py, used by the frontend's gen:api script to produce the OpenAPI spec. |
| `backend/tests` | pytest suite: unit/ and integration/ (currently a health check test). |
| `frontend/` | Svelte 5 + Vite SPA implementing the approved screens against seeded sample data. |
| `frontend/src` | App source: main.ts entry point, lib/ (router, api config, UI component vocabulary), api/ (generated client and schema), index.css. |
| `frontend/src/api` | Generated API client.ts (openapi-fetch) and schema.ts (openapi-typescript output), regenerated via npm run gen:api. |
| `frontend/src/lib/ui` | Reusable Svelte UI primitives (Button, Card, Input, Table, etc.) the screens are built from. |
| `frontend/e2e` | Playwright end-to-end specs and support helpers. |
| `.devcontainer` | VS Code dev container configuration. |
| `.quorq` | Platform metadata (handoff.json) used by the Quorq generation tooling. |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend uses the Flask application-factory pattern (create_app) with flask-openapi3 for OpenAPI generation.
- One blueprint per architecture component that owns endpoints, under backend/app/routes/; currently no components exist beyond the inline /health view.
- SQLAlchemy models inherit from the shared Base in backend/app/database.py; tables are created from models on startup via Base.metadata.create_all (no migrations yet).
- Database connection is driven by the DATABASE_URL env var, defaulting to local SQLite so the backend runs with zero external setup.
- CORS origins are configured via the ALLOWED_ORIGINS env var, falling back to the Vite dev server origins.
- Frontend screens are plain JavaScript Svelte components; the surrounding TypeScript (router, api, lib) is strictly typed.
- Frontend API calls go only through the generated client in src/api/client.ts (from npm run gen:api), never raw fetch.
- Session token (if used) is read/written via helpers in src/lib/api.ts, stored in localStorage, and sent as a bearer token ahead of the shared project bearer.
- UI building blocks live in src/lib/ui/ and are the fixed vocabulary screens are written against.
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| backend tests | `pytest` | Runs the backend test suite (backend/tests), writing a JUnit report to reports/junit/pytest.xml. |
| backend lint | `ruff check .` | Lints the backend Python code. |
| backend format check | `ruff format .` | Formats/checks formatting of backend Python code. |
| frontend unit tests | `npm run test` | Runs Vitest component tests under src/ with Testing Library. |
| frontend lint | `npm run lint` | Runs ESLint over the frontend app; must stay green as a development gate. |
| frontend e2e | `npm run test:e2e` | Runs Playwright acceptance tests in frontend/e2e; builds/serves the app and boots the backend locally unless E2E_BASE_URL is set. |
| e2e browser install | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs. |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend requests to the backend fail with a CORS error. | Set ALLOWED_ORIGINS on the backend to include the frontend's origin, or run the frontend on http://localhost:5173 / http://127.0.0.1:5173, which are allowed by default. |
| `pytest` fails with `ModuleNotFoundError: No module named 'app'` when run from an unexpected directory. | Run pytest from the backend/ directory, where pytest.ini sets pythonpath = . so `import app` resolves. |
| Playwright e2e tests fail to launch the browser. | Run npm run test:e2e:install first to fetch Chromium. |
| Backend can't reach a real database. | The backend defaults to SQLite (sqlite:///./app.db) if DATABASE_URL is unset; to use the docker-compose Postgres service, start it with docker compose up -d and set DATABASE_URL to point at it, substituting <database-password> for the compose file's placeholder credential. |
| `npm run gen:api` fails to find a Python interpreter. | It expects a backend virtualenv at backend/.venv/bin/python by default; set the PYTHON env var to an alternate interpreter path if not using a .venv. |
<!-- sdlc:auto:end troubleshooting -->
