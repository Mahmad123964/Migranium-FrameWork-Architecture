# pages/

Page Object Model classes — one class per screen or reusable UI component. A page object holds
its `Locator`s (built once, in the constructor, from `test-data/` labels) and exposes one method
per user action or verification. It never contains business/test assertions about *what should
happen in a scenario* — only "is this element visible", "click this button" — the scenario logic
lives in the spec, using these methods.

Organized by feature, one subfolder per feature/module, matching `test-data/` and `fixtures/`
naming.

## Subfolders

- **`auth/`** — See [auth/README.md](auth/README.md). Shared login page, used by the one-time
  setup project, not tied to any single feature.
- **`example-feature/`** — See [example-feature/README.md](example-feature/README.md). The
  placeholder feature's page object.
- **`example-seeded/`** — See [example-seeded/README.md](example-seeded/README.md). A second
  placeholder feature's page object, for a screen that displays a record created ahead of time
  through the API.

When adding a real feature, add a new subfolder here (e.g. `pages/scheduler/`) with one file per
screen/component of that feature.
