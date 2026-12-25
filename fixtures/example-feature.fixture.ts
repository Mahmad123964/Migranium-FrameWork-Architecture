import { test as base, expect } from '@playwright/test';
import { acquireExclusive, acquireShared, releaseExclusive, releaseShared } from '../utils/account-state-lock';
import ExampleFeaturePage from '../pages/example-feature/example-feature-page';

/**
 * Fixtures for the example-feature tests.
 *
 * Shows the two patterns most feature fixtures in this framework need:
 *  - injecting a ready-to-use page object (exampleFeaturePage), so specs never instantiate it themselves
 *  - an account-state lock (accountLock), for suites where most tests only read shared seeded state
 *    ('shared', run concurrently) but a few change it and must run alone ('exclusive')
 */

interface ExampleFeatureFixtures {
  exampleFeaturePage: ExampleFeaturePage;
  /** Auto fixture: holds the shared or the exclusive lock while the test runs */
  accountStateLock: void;
}

interface ExampleFeatureOptions {
  /** 'shared' (default): the test only reads state. 'exclusive': the test changes shared state and must run alone */
  accountLock: 'shared' | 'exclusive';
}

export const test = base.extend<ExampleFeatureFixtures & ExampleFeatureOptions>({
  accountLock: ['shared', { option: true }],

  exampleFeaturePage: async ({ page }, use) => {
    await use(new ExampleFeaturePage(page));
  },

  // Waiting for the lock happens here, in the fixture, with its own long time limit, so it does not use the test's time
  accountStateLock: [
    async ({ accountLock }, use, testInfo) => {
      const id = process.pid + '-' + testInfo.testId;
      if (accountLock === 'exclusive') {
        await acquireExclusive();
        try {
          await use();
        } finally {
          releaseExclusive();
        }
      } else {
        await acquireShared(id);
        try {
          await use();
        } finally {
          releaseShared(id);
        }
      }
    },
    { auto: true, timeout: 30 * 60_000 },
  ],
});

export { expect };
