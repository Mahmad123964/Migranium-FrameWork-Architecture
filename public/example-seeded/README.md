# public/example-seeded/

**Demo-only.** The static page `ExampleSeededPage` (`pages/example-seeded/example-seeded-page.ts`)
navigates to and interacts with.

## Files

- **`index.html`** — An `<h1>Example Seeded Feature</h1>` heading and a `<p id="item-name">`
  placeholder. An inline `<script>` reads `id` from the page's URL query string and, if present,
  fetches `/api/seed-items/<id>` from the demo API in `scripts/static-server.js`; on success it
  shows the returned item's `name`, otherwise (missing id, or a 404) it shows "Item not found".
  This is what makes the API-seeded fixture pattern in `fixtures/example-seeded.fixture.ts`
  observable: the page renders exactly the record that fixture created through the API, without
  any UI step having created it itself.
