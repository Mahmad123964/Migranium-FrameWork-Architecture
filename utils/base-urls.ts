/**
 * The base URLs of the application under test, read in ONE place.
 *
 * Values come from the .env file chosen by TEST_ENV (.env / .env.production). On a production run a
 * missing value stops the run with a clear message, so a test can never quietly fall back to staging.
 * Without TEST_ENV=production, a missing value falls back to the staging default below.
 * Call the functions when the URL is needed, not once at import time.
 */

const STAGING_DEFAULTS = {
  BASE_URL: 'https://example.staging.test',
  API_BASE_URL: 'https://api.staging.test',
} as const;

type BaseUrlName = keyof typeof STAGING_DEFAULTS;

function readBaseUrl(name: BaseUrlName): string {
  const value = process.env[name];
  if (value) return value;
  if (process.env.TEST_ENV === 'production') {
    throw new Error(`${name} is not set for the production run. Add it to .env.production.`);
  }
  return STAGING_DEFAULTS[name];
}

/** Base URL of the application's UI, e.g. https://example.staging.test */
export const appBaseUrl = (): string => readBaseUrl('BASE_URL');

/** Base URL of the backend API, e.g. https://api.staging.test */
export const apiBaseUrl = (): string => readBaseUrl('API_BASE_URL');
