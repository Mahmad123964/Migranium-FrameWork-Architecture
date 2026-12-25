import { Page, Locator, expect } from '@playwright/test';
import { EXAMPLE_FEATURE } from '../../test-data/example-feature-data';

/**
 * ExampleFeaturePage
 * -------------------------
 * Placeholder page object showing the shape every feature's page object follows: locators built
 * in the constructor from test-data labels, then one method per user action or verification.
 * Replace this file (and its folder) with the real feature pages when adopting this framework.
 */
export default class ExampleFeaturePage {
  readonly page: Page;
  readonly header: Locator;
  readonly primaryActionButton: Locator;
  readonly confirmationText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.getByRole('heading', { name: EXAMPLE_FEATURE.headingText });
    this.primaryActionButton = page.getByRole('button', { name: EXAMPLE_FEATURE.primaryActionLabel });
    this.confirmationText = page.getByText(EXAMPLE_FEATURE.confirmationText);
  }

  /** Navigate to the feature's page */
  async open(): Promise<void> {
    await this.page.goto(EXAMPLE_FEATURE.path, { waitUntil: 'domcontentloaded' });
    await expect(this.header).toBeVisible();
  }

  /** Verify the page loaded with its expected heading */
  async verifyLoaded(): Promise<void> {
    await expect(this.header).toBeVisible();
  }

  /** Trigger the page's primary action and verify its confirmation is shown */
  async triggerPrimaryAction(): Promise<void> {
    await this.primaryActionButton.click();
    await expect(this.confirmationText).toBeVisible();
  }
}
