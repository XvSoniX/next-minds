# MindCompass - Execution state

- Current phase: P2/P3/P4/P5/P8/P10 implementation in progress; P0 reconnaissance completed.
- Branch: `feature/mindcompass`, created from clean `main` at `origin/main`.
- Reference material: `skills/01` through `skills/07`; no `/mnt/data` directory in this Windows workspace.
- Backend conventions: Django apps in `backend/`, app-local migrations/tests/admin, DRF, SQLite at `backend/db.sqlite3`.
- Frontend conventions: React Router under `/:lang`, `apiClient` in `frontend/src/api/`, `RootLayout`, `Header`/`Footer`, fa/en JSON locales, class-based `.dark` mode.
- Admin convention: Django Admin at `/nextminds-admin/`; app registrations use decorators and list pagination can be configured per admin.
- Deployment convention: Docker Compose (`docker-compose.prod.yml`), backend image runs migrations at startup, Nginx proxies API/admin.
- Baseline: Python 3.14, Docker Compose, locked Python/npm dependencies available. Frontend build succeeds; backend system check succeeds; Talent tests: 11 passing after end-to-end submit coverage. No local DB or production env file.
- External deployment access: no SSH/deploy variables or `.env.prod` found; live access and deployment remain unverified. No push or production mutation attempted.
- P0 result: branch and context documents created; baseline `npm run build`, `manage.py check` passed. Existing project has no root README and no local database.
- P0 plan: (1) inspect repo/docs, (2) record context/blueprint, (3) record decisions, (4) inspect baseline tooling, (5) install frontend dependencies if feasible, (6) run backend checks, (7) run frontend build, (8) record outcomes, (9) commit P0, (10) begin P1 blueprint/schema work, (11) create bank seed files, (12) implement models/API, (13) scoring/admin, (14) frontend and verification.
- Constraints: no paid APIs or AI calls; lightweight SQLite-compatible additive schema, cached JSON, paginated admin, candidate-facing score secrecy.

- Follow-up: completed end-to-end test exposed and fixed role-choice persistence and system-rank result lookup; text-answer rendering and phone/self-rating validation were corrected. Backend Talent suite now has 11 passing tests and frontend production build passes.
- Production check: `GET https://nextminds.ir/api/v1/talent/config/` returns HTTP 404. SSH to configured host `185.243.48.93:22` times out; no deployment workflow or production environment file is present.
- Release blocker: generated Persian text in candidate UI/question-bank JSON contains literal replacement question marks; these files must be reconstructed and reviewed before publishing. No commit, push, or deployment has been performed.

## 2026-12-03
- English serving: ?lang=en on /talent/config and /talent/stage/N uses text_en/title_en (banks carry *_en for all items).
- Admin: nextminds-admin/talent/candidate/special-reports/ (cohort dashboard + per-person dossier), export-all.json and <uuid>/export.json (questions + answers JSON).
- Release note: no per-person English hard-skill review yet; JSON diff of banks is large (re-serialized).
