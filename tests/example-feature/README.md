# tests/example-feature/

Spec file(s) for the placeholder "example-feature". Replace this whole folder with real feature
folders when adopting the framework.

## Files

- **`example-feature.spec.ts`** — Two tests showing how every layer connects:
  - **`TC_EXAMPLE_001`** — imports `test` from `fixtures/example-feature.fixture.ts`, uses the
    injected `exampleFeaturePage` fixture, calls `open()` then `verifyLoaded()`. Tagged
    `@smoke @regression`.
  - **`TC_EXAMPLE_002`** — inside a nested `describe` that calls
    `test.use({ accountLock: 'exclusive' })`, showing the pattern for a test that mutates shared
    state and must run alone (see `fixtures/example-feature.fixture.ts` and
    `utils/account-state-lock.ts` for how the lock itself works). Tagged `@regression`.

  Matched by the `no-auth-required` project in `playwright.config.ts`, so it runs without needing
  the login session from `tests/setup/auth.setup.ts`.
