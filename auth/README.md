# auth/

Runtime storage for logged-in browser sessions. Nothing here is written by hand — it's all
produced by running the suite.

## Files

- **`.gitkeep`** — Placeholder so this empty folder is kept in git. Without it, git would not
  track an empty directory and the folder could silently go missing on a fresh clone.

## What gets written here at runtime (not committed)

- **`session.<TEST_ENV>.json`** — One file per environment (e.g. `session.staging.json`,
  `session.production.json`), created by `tests/setup/auth.setup.ts` the first time the "setup"
  Playwright project runs. It is Playwright's `storageState` (cookies + localStorage) captured
  right after a successful UI login. The `chromium` project in `playwright.config.ts` loads this
  file via `utils/auth-paths.ts` so every other test starts already signed in, instead of logging
  in through the UI on every single test.

These session files are environment-specific secrets (they are a live, authenticated session) and
must never be committed — `.gitignore` at the repo root excludes `auth/*.json` for this reason.
