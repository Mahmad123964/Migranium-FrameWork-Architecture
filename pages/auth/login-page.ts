import { Page } from '@playwright/test';
import { appBaseUrl } from '../../utils/base-urls';

/**
 * LoginPage
 * -------------------------
 * Handles signing in through the application's real login page.
 */
export default class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigate to the login page and sign in with the given credentials */
  async loginUser(email: string, password: string): Promise<void> {
    await this.page.goto(`${appBaseUrl()}/login`, { waitUntil: 'domcontentloaded' });
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
    await this.page.waitForLoadState('load');
  }
}
