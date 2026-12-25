import { Page, Locator, expect } from '@playwright/test';
import { EXAMPLE_SEEDED_FEATURE } from '../../test-data/example-seeded-data';

/**
 * ExampleSeededPage
 * -------------------------
 * Placeholder page object for a screen that displays a record created ahead of time through the
 * API (see fixtures/example-seeded.fixture.ts and utils/seeded-item-api.helper.ts). The page
 * object itself knows nothing about *how* the item was created - it only reads an id from the URL
 * and displays whatever the API returns for it, same as it would for a real record id.
 */
export default class ExampleSeededPage {
  readonly page: Page;
  readonly header: Locator;
  readonly itemName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.getByRole('heading', { name: EXAMPLE_SEEDED_FEATURE.headingText });
    this.itemName = page.locator('#item-name');
  }

  /** Navigate to the page for a given seeded item id */
  async openForItem(id: string): Promise<void> {
    await this.page.goto(`${EXAMPLE_SEEDED_FEATURE.path}?id=${id}`, { waitUntil: 'domcontentloaded' });
    await expect(this.header).toBeVisible();
  }

  /** Verify the seeded item's name is displayed */
  async verifySeededItemDisplayed(name: string): Promise<void> {
    await expect(this.itemName).toHaveText(name);
  }
}
