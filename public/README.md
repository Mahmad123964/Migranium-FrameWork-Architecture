# public/

**Demo-only.** A tiny static site that exists solely so this architecture's example test has a
real page to load, without needing a real backend or a network connection. It is not part of the
framework's production/CI target — delete this folder when adopting the framework for a real
application, along with `scripts/static-server.js` and the `webServer` block in
`playwright.config.ts`.

## Subfolders

- **`example-feature/`** — See [example-feature/README.md](example-feature/README.md). The static
  page `pages/example-feature/example-feature-page.ts` navigates to.
- **`example-seeded/`** — See [example-seeded/README.md](example-seeded/README.md). The static
  page `pages/example-seeded/example-seeded-page.ts` navigates to, which calls the demo API in
  `scripts/static-server.js`.
