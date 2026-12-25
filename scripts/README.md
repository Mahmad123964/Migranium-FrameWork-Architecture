# scripts/

**Demo-only.** Support scripts for the architecture itself, not for a real application's test
suite.

## Files

- **`static-server.js`** — A minimal, dependency-free Node `http` server that serves the
  `public/` folder on `http://localhost:4321` (port configurable via `STATIC_SERVER_PORT`), and
  also answers a tiny in-memory JSON API under `/api/seed-items` (`POST` to create,
  `GET`/`DELETE` by id) that stands in for a real backend. Playwright starts and stops it
  automatically via the `webServer` option in `playwright.config.ts`, purely so the example tests
  (`tests/example-feature/`, `tests/example-seeded/`) have something real to load and call. The
  in-memory store resets whenever the server restarts — it's not meant to persist anything. Delete
  this file when adopting the framework for a real application and point `BASE_URL`/`API_BASE_URL`
  at that application and its real API instead.
