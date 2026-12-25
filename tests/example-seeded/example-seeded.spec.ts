import { test } from '../../fixtures/example-seeded.fixture';
import { EXAMPLE_SEEDED_FEATURE } from '../../test-data/example-seeded-data';

test.describe('Example Seeded Feature', () => {
  // TC_EXAMPLE_SEEDED_001: The `seedItem` fixture creates a record through the API before this
  // test runs (and deletes it afterwards) - the test only has to open the page and check the
  // record it was handed is the one displayed, instead of creating it through the UI itself.
  test('TC_EXAMPLE_SEEDED_001 - Verify a seeded item is displayed by id', { tag: ['@smoke', '@regression'] }, async ({
    exampleSeededPage,
    seedItem,
  }) => {
    await exampleSeededPage.openForItem(seedItem.id);
    await exampleSeededPage.verifySeededItemDisplayed(seedItem.name);
  });

  // TC_EXAMPLE_SEEDED_002: An id with no matching record (nothing was seeded for it) falls back
  // to the "not found" state - this test does not use the seedItem fixture at all.
  test('TC_EXAMPLE_SEEDED_002 - Verify an unknown item id shows "not found"', { tag: ['@regression'] }, async ({
    exampleSeededPage,
  }) => {
    await exampleSeededPage.openForItem('does-not-exist');
    await exampleSeededPage.verifySeededItemDisplayed(EXAMPLE_SEEDED_FEATURE.notFoundText);
  });
});
