# .github/workflows/

CI pipeline definitions (GitHub Actions).

## Files

- **`playwright.yml`** — Runs on every push and pull request to `main`. Checks out the repo,
  installs Node 20 and npm dependencies (`npm ci`), installs Playwright's browsers
  (`npx playwright install --with-deps`), runs the full suite (`npx playwright test`), then — even
  if tests failed (`if: always()`) — generates the Allure report and uploads both the Playwright
  HTML report and the Allure report as build artifacts (kept 14 days) so a failure can be inspected
  without re-running the suite locally.

  The original framework this architecture is based on instead generates a Bitbucket Pipelines
  config dynamically (sharding, result-merging) via a `ci/generate-pipeline.js` script — that
  approach is more powerful but far more bespoke. This plain GitHub Actions workflow was chosen for
  the generic architecture because it needs no generator script and still demonstrates the same
  install → test → report flow; swap it for whatever CI system and complexity the real project uses.
