# tests/example-seeded/

Spec file for the placeholder "example-seeded" feature, demonstrating the **API-seeded fixture**
pattern (see `fixtures/README.md` and `utils/README.md` for how `seedItem`/`createSeedItem`/
`deleteSeedItem` work).

## Files

- **`example-seeded.spec.ts`** — Two tests:
  - **`TC_EXAMPLE_SEEDED_001`** — uses the `seedItem` fixture from
    `fixtures/example-seeded.fixture.ts`, which has already created a record through the API by
    the time the test body runs. The test only opens the page for that record's id and checks the
    name it was handed is the one displayed — it never creates the record itself. Tagged
    `@smoke @regression`.
  - **`TC_EXAMPLE_SEEDED_002`** — does **not** use the `seedItem` fixture, and opens the page with
    an id nothing was ever seeded for, to verify the "not found" state. Tagged `@regression`.

  Matched by the `no-auth-required` project in `playwright.config.ts`, same as
  `tests/example-feature/`.
