import { test as base, expect } from '@playwright/test';
import ExampleSeededPage from '../pages/example-seeded/example-seeded-page';
import { createSeedItem, deleteSeedItem, SeedItem } from '../utils/seeded-item-api.helper';
import { EXAMPLE_SEEDED_FEATURE } from '../test-data/example-seeded-data';

/**
 * Fixtures for the example-seeded tests.
 *
 * Shows the API-seeded data pattern: instead of a test creating its own data by clicking through
 * the UI (slow, and coupled to whatever form happens to create that data today), the `seedItem`
 * fixture creates the record through the API before the test body runs, hands the created record
 * to the test, and deletes it afterwards - regardless of whether the test passed or failed.
 */

interface ExampleSeededFixtures {
  exampleSeededPage: ExampleSeededPage;
  /** The record created via the API before the test runs; deleted via the API after it finishes */
  seedItem: SeedItem;
}

export const test = base.extend<ExampleSeededFixtures>({
  exampleSeededPage: async ({ page }, use) => {
    await use(new ExampleSeededPage(page));
  },

  // eslint-disable-next-line no-empty-pattern -- fixture takes no other fixtures; {} is Playwright's required destructuring
  seedItem: async ({}, use) => {
    const item = await createSeedItem(EXAMPLE_SEEDED_FEATURE.defaultSeedName);
    try {
      await use(item);
    } finally {
      await deleteSeedItem(item.id);
    }
  },
});

export { expect };
