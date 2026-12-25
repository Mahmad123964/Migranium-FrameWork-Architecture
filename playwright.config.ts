import { defineConfig, devices } from '@playwright/test';
import reporters from './playwright-reporters';
import dotenv from 'dotenv';
import { uiSessionFile } from './utils/auth-paths';

// TEST_ENV=production loads .env.production; without it the default .env is used
dotenv.config({ path: process.env.TEST_ENV === 'production' ? '.env.production' : '.env' });

export default defineConfig({
  testDir: './tests',
  testMatch: ['**/*.spec.ts'],
  tsconfig: './tsconfig.json',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // In CI a failed test runs up to 2 more times (a pass on a retry shows as "flaky" in Allure); local runs do not retry
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  timeout: process.env.TEST_ENV === 'production' ? 120000 : 60000,

  reporter: reporters,

  // Serves public/ so the example test has a real page to load without any external app.
  // Replace with the real application's BASE_URL when adopting this framework - this is demo-only.
  webServer: {
    command: 'node scripts/static-server.js',
    port: 4321,
    reuseExistingServer: !process.env.CI,
  },

  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:4321',

    permissions: ['clipboard-read', 'clipboard-write'],
    acceptDownloads: true,

    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // Tests that need no login (e.g. public pages, API tests, this framework's example test)
    {
      name: 'no-auth-required',
      testMatch: ['**/example-feature/**', '**/example-seeded/**', '**/api/**'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: undefined,
      },
    },

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: uiSessionFile(), // auth/session.<TEST_ENV>.json
      },
      dependencies: ['setup'],
      testIgnore: [/auth\.setup\.ts/, '**/example-feature/**', '**/example-seeded/**', '**/api/**'],
    },
  ],
});
