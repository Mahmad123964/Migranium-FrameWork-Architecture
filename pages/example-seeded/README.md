# pages/example-seeded/

Page object for the placeholder "example-seeded" feature — a screen that displays a record by id,
where the record is created ahead of time through the API rather than the UI (see
`fixtures/README.md` for the fixture that does the seeding). The page object itself doesn't know
or care how the record was created; it just reads an id from the URL and shows whatever the API
returns for it.

## Files

- **`example-seeded-page.ts`** — `ExampleSeededPage` class:
  - **Constructor** — builds `header` (the `<h1>`) and `itemName` (the element the seeded record's
    name is rendered into) from `test-data/example-seeded-data.ts`.
  - **`openForItem(id)`** — navigates to the feature's path with `?id=<id>` and waits for the
    header to appear.
  - **`verifySeededItemDisplayed(name)`** — asserts `itemName` shows the given text; used both for
    a real seeded record's name and for the "not found" text when no record matches the id.
