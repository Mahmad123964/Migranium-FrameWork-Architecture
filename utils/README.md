# utils/

Cross-cutting helpers that don't belong to any single feature. Page objects, fixtures, and setup
scripts import from here; specs generally shouldn't import from here directly (they go through a
page object or fixture instead).

## Files

- **`base-urls.ts`** — The single place that resolves the application's base URLs. Exports
  `appBaseUrl()` and `apiBaseUrl()`, both reading from `process.env` (`BASE_URL` / `API_BASE_URL`)
  with a staging fallback — **except** when `TEST_ENV=production`, where a missing value throws
  instead of silently falling back, so a production run can never accidentally run against
  staging defaults. Call these functions at the point of use (inside a method), not once at
  import time, so they always see the environment variables for that run.

- **`auth-paths.ts`** — Exports `uiSessionFile()`, which returns the path to the saved login
  session for the current `TEST_ENV` (e.g. `auth/session.staging.json`). One file per environment
  keeps a staging session from ever being reused against production or vice versa.

- **`environment-guard.ts`** — A fail-safe guard against tests that mutate data running against
  production by accident. `getEnvironmentClassification()` looks at the *actual* `BASE_URL` and
  `API_BASE_URL` hostnames (not just the `TEST_ENV` variable, which only controls which `.env` file
  was loaded) and classifies the run as staging or production. If the two URLs disagree, or either
  one can't be classified, or `TEST_ENV` doesn't match what the URLs say, it fails **safe**: the run
  is treated as production and mutations are blocked, rather than assumed to be safe. Exports
  `productionMutationGuard()` for direct use as `test.skip(...productionMutationGuard())` at the top
  of any spec that writes/changes data.

- **`api-client.helper.ts`** — A minimal API login helper for fixtures/specs that need to seed or
  clean up data without going through the UI. `getAuthData()` logs in once via the API
  (`API_LOGIN_EMAIL` / `API_LOGIN_PASSWORD`), caches the resulting `{ token, organizationId }` in
  memory for the rest of the test run, and returns the cached value on later calls so only one
  login request is ever made per run.

- **`account-state-lock.ts`** — A dependency-free async mutex (shared/exclusive) used by
  `fixtures/example-feature.fixture.ts`. `acquireShared`/`releaseShared` let many tests run at once
  against shared seeded state; `acquireExclusive`/`releaseExclusive` wait for all shared holders to
  finish, then block everyone else until the exclusive holder releases. This only coordinates
  workers within the same Playwright run/process — it is not a distributed lock across machines.

- **`seeded-item-api.helper.ts`** — Setup/teardown for the API-seeded fixture pattern, used by
  `fixtures/example-seeded.fixture.ts`. `createSeedItem(name)` POSTs to the demo API
  (`/api/seed-items`) and returns the created `{ id, name }`; `deleteSeedItem(id)` DELETEs it.
  Both use a throwaway `APIRequestContext` (`request.newContext()`), not the test's own browser
  context, since this is setup/teardown, not something the test is verifying. Real projects would
  point these at the real application's API instead of the local demo server.
