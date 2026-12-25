# tests/

Spec files (`*.spec.ts`), organized by feature, plus the one-time login setup scripts Playwright
runs as their own "project" before the rest of the suite.

A spec imports `test`/`expect` from the matching `fixtures/<feature>.fixture.ts` file (never from
`@playwright/test` directly), calls methods on the page object(s) the fixture injects, and tags
each test (`@smoke`, `@regression`) so `npm run test:smoke` / `npm run test:regression` can filter
by tag. Specs should read like a numbered list of user steps — no raw locators, no `process.env`,
no inline test data.

## Subfolders

- **`setup/`** — See [setup/README.md](setup/README.md). Runs once per environment to create the
  saved login session; matched by the `setup` project in `playwright.config.ts`.
- **`example-feature/`** — See [example-feature/README.md](example-feature/README.md). The
  placeholder feature's spec file.
- **`example-seeded/`** — See [example-seeded/README.md](example-seeded/README.md). A second
  placeholder feature's spec file, demonstrating the API-seeded fixture pattern.

When adding a real feature, add a new subfolder here (e.g. `tests/scheduler/`) with one or more
`*.spec.ts` files.
