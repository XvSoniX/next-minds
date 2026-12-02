# MindCompass - Master Context

```text
PROJECT: MindCompass (قطب‌نمای ذهن) — a static (no-AI) candidate assessment + ranking system inside NextMinds.

COMPANY: Takapoogaran Sepehr Mana — revenue-share collaboration model (candidates become partners, not salaried employees).

REPO: https://github.com/XvSoniX/next-minds (Chrome tab open). Local git is source of truth. Push → deploy → verify on https://nextminds.ir.

STACK (existing, do not change):
- Backend: Django 6.1.3 + DRF, SQLite (production), Gunicorn, Docker Compose
- Frontend: React 19 + TypeScript + Vite 8.4 + Tailwind CSS v4, i18next (fa/en, RTL/LTR), Lucide icons
- Design: "Cosmic Neural Dark" theme with dark/light modes (class .dark)
- Deploy: Docker Compose + Nginx + Let's Encrypt
- Admin: https://nextminds.ir/nextminds-admin/ (already open in Chrome)

READ FIRST: /mnt/data/01..07 files for existing architecture, models, API, UI conventions, deploy process.

NEW MODULE:
- Backend app: `talent`
- API prefix: /api/v1/talent/
- Frontend routes: /:lang/join, /:lang/join/assessment
- Admin report: /nextminds-admin/talent/candidate/<id>/report/
- Ranking: two-tier system (System Rank from test, Final Rank after human interview)

HARD RULES:
 1. No AI/LLM calls, no paid services, no heavy dependencies.
 2. Server resources are LIMITED: optimize queries, use cache, lazy loading, pagination in admin.
 3. Candidate-facing API never returns scores, flags, or interpretations.
 4. All candidate text in Persian (startup tone: warm, respectful, short sentences). English optional.
 5. Ethics & soft skills > partnership readiness > learning > hard skills (see Blueprint weights).
 6. Never commit secrets, .env.prod, db.sqlite3, media uploads.
 7. Do not break existing pages, API, or theme. Reuse components (Cosmic glass cards, ThemeToggle, i18n).
 8. Dark and light mode must both be readable (use text-slate-900 dark:text-white pairs).
 9. Scoring: pure Python functions with unit tests. Question bank: JSON fixtures (data, not code).
10. Required candidate fields: first_name, last_name, phone, email.
11. NO consent form. Just brief info notice.
12. Admin can enter human interview results: score, notes, final decision.
13. Report shows: system rank, gaps (what test didn't measure), interview suggestions, interview result entry form.
14. Add e-namad logo to footer/header with provided code:
    <a referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=8803499&Code=secret-ed095b1a'><img referrerpolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=8803499&Code=secret-ed095b1a' alt='اینماد' style='cursor:pointer' code='secret-ed095b1a'></a>
15. Every decision not specified: decide using best practice, log in docs/talent/DECISIONS.md, continue. Do not ask user.
16. Commit after each task: `git commit -m "talent: <task-id> <summary>"`
```

---
