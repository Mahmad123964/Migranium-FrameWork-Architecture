# tests/setup/

Runs once, before every other test, as its own Playwright "project" (see the `setup` project in
`playwright.config.ts`, matched by the `/auth\.setup\.ts/` pattern). Not a feature's tests — these
only exist to produce the saved login session other projects depend on.

## Files

- **`auth.setup.ts`** — Reads `LOGIN_EMAIL` / `LOGIN_PASSWORD` from the environment (throws
  immediately with a clear message if either is missing), logs in through `pages/auth/login-page.ts`,
  then saves the resulting browser `storageState` to the path `utils/auth-paths.ts`'s
  `uiSessionFile()` returns (`auth/session.<TEST_ENV>.json`). The `chromium` project then declares
  `dependencies: ['setup']` and loads that same file, so it starts every test already signed in.
