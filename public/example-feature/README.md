# public/example-feature/

**Demo-only.** The static page `ExampleFeaturePage` (`pages/example-feature/example-feature-page.ts`)
navigates to and interacts with.

## Files

- **`index.html`** — An `<h1>Example Feature</h1>` heading, a "Do Primary Action" button
  (`#primary-action`), and a hidden `<p id="result">` paragraph reading "Action completed". A
  small inline `<script>` un-hides that paragraph when the button is clicked — no network calls,
  just enough markup to exercise every method on the page object
  (`open`, `verifyLoaded`, `triggerPrimaryAction`) end-to-end. Served by `scripts/static-server.js`.
