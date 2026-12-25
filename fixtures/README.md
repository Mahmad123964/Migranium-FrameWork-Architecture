# fixtures/

Playwright `test.extend()` setup, one file per feature. A fixture file is the glue between a spec
and everything a test needs to run: it hands the spec ready-to-use objects (like a page object)
instead of making the spec construct them itself, and it can add custom test options (like a
concurrency lock) that specs opt into with `test.use({...})`.

Specs import `test`/`expect` from the feature's fixture file, never from `@playwright/test`
directly — that's what makes the extra fixtures available to them.

## Files

- **`example-feature.fixture.ts`** — Template fixture for the placeholder "example-feature". Shows
  the two patterns most real feature fixtures in this framework need:
  1. **`exampleFeaturePage` fixture** — constructs `ExampleFeaturePage` (from `pages/example-feature/`)
     and hands it to the test, so the spec never writes `new ExampleFeaturePage(page)` itself.
  2. **`accountStateLock` fixture + `accountLock` option** — an `auto: true` fixture that runs for
     every test in the feature. Most tests only read shared/seeded state and use the default
     `'shared'` mode (they can run concurrently with each other). A test that changes shared state
     opts in with `test.use({ accountLock: 'exclusive' })`: it waits for any running shared tests
     to finish, then runs alone while new tests wait for it — so tests never see state that another
     test is mid-way through changing. The actual waiting/locking logic lives in
     `utils/account-state-lock.ts`; this fixture only acquires/releases it at the right time.

When adding a real feature, copy this file, rename it to `<feature>.fixture.ts`, inject that
feature's page object(s) instead, and keep the lock pattern only if that feature actually has
tests that mutate shared account/environment state.

- **`example-seeded.fixture.ts`** — Template fixture showing the **API-seeded data** pattern: a
  test needs a record to already exist before the page loads, so instead of creating it by
  clicking through the UI (slow, and coupled to whatever form happens to create it today), the
  record is created directly through the API.
  1. **`exampleSeededPage` fixture** — same page-object-injection pattern as above, for
     `ExampleSeededPage` (from `pages/example-seeded/`).
  2. **`seedItem` fixture** — before the test body runs, calls `createSeedItem()` (from
     `utils/seeded-item-api.helper.ts`) to create a record through the API and hands the result
     (`{ id, name }`) to the test. After the test finishes — pass or fail, via `try`/`finally` —
     it calls `deleteSeedItem()` to remove it, so no test leaves data behind for the next run.

  Use this pattern (an API-backed fixture that returns the seeded data, cleaned up in `finally`)
  for any real feature where a test needs existing data rather than data it creates itself.
