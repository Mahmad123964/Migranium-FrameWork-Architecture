# pages/auth/

The login page object, shared by the whole suite (not specific to one feature).

## Files

- **`login-page.ts`** — `LoginPage` class. Navigates to `/login` (via `utils/base-urls.ts`'s
  `appBaseUrl()`) and exposes `loginUser(email, password)`, which fills the email/password fields
  and clicks "Sign in". Used only by `tests/setup/auth.setup.ts` to create the saved login session
  that every other test then reuses — ordinary feature tests never call this directly.
