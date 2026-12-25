# pages/example-feature/

Page object(s) for the placeholder "example-feature". Replace this whole folder with real feature
folders when adopting the framework.

## Files

- **`example-feature-page.ts`** — `ExampleFeaturePage` class, the template every other page object
  in a real project should follow:
  - **Constructor** — builds three `Locator`s from `test-data/example-feature-data.ts`:
    `header` (the `<h1>`), `primaryActionButton` (the action button), and `confirmationText` (the
    text shown after the action succeeds).
  - **`open()`** — navigates to the feature's path (relative to `BASE_URL`) and waits for the
    header to appear.
  - **`verifyLoaded()`** — asserts the header is visible; used by specs that just need to confirm
    the page is up, without navigating again.
  - **`triggerPrimaryAction()`** — clicks the primary action button and asserts the confirmation
    text appears, showing the action-then-verify pattern used throughout this framework's page
    objects (see `pages/dashboard` in the original Migranium framework for a larger real example
    of the same pattern).
