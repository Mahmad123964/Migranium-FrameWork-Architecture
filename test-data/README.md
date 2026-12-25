# test-data/

Constants, UI copy/labels, paths, and small builder functions — kept out of both page objects and
specs so that a wording or path change happens in exactly one place.

A page object imports from here to build its locators and `goto()` paths; it should never contain
a hardcoded label string that also belongs here. A spec should never import from here directly —
it goes through the page object.

## Files

- **`example-feature-data.ts`** — Template data file for the placeholder "example-feature".
  Exports `EXAMPLE_FEATURE`, a single `as const` object with:
  - `path` — the route the page object navigates to (relative to `BASE_URL`).
  - `headingText` — the page's `<h1>` text, used to build the page object's `header` locator.
  - `primaryActionLabel` — the button's accessible name, used to build the `primaryActionButton` locator.
  - `confirmationText` — the text shown after the action succeeds, used to build the `confirmationText` locator.

When adding a real feature, copy this file, rename it `<feature>-data.ts`, and export whatever
constants that feature's page object(s) need (labels, paths, dropdown option lists, date
formatters, etc.) — following the same "one object per feature" shape keeps imports predictable.

- **`example-seeded-data.ts`** — Template data file for the placeholder "example-seeded" feature
  (see `fixtures/README.md` for the API-seeded fixture pattern this feature demonstrates). Exports
  `EXAMPLE_SEEDED_FEATURE`: `path`, `headingText`, `notFoundText` (shown when no record matches the
  requested id), and `defaultSeedName` (the name the fixture uses when seeding a record for a test
  that doesn't care what it's called).
