# Day 10 tasks API (copy)
Files listed in `SOURCE.sha256` are unchanged copies of my Day 10 project `FS02-Backend-API` (which had no commits when copied on 2026-12-01).
`dev_app.py` is new and only adds CORS. The copy uses its own `tasks.db`.

    uv sync && uv run alembic upgrade head
    uv run uvicorn dev_app:app --port 8011

The copy is the version of 2026-12-01 18:59. The original `main.py` was edited afterwards (19:03, Problem Details handlers); the copy was not refreshed.
