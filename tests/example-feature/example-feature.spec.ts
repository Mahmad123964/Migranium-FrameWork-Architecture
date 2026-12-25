import { test } from '../../fixtures/example-feature.fixture';

test.describe('Example Feature', () => {
  // TC_EXAMPLE_001: Verifies the feature page loads with its expected heading
  test('TC_EXAMPLE_001 - Verify example feature page loads successfully', { tag: ['@smoke', '@regression'] }, async ({
    exampleFeaturePage,
  }) => {
    await exampleFeaturePage.open();
    await exampleFeaturePage.verifyLoaded();
  });

  // TC_EXAMPLE_002: Shows a test that must run alone because it changes shared seeded state
  test.describe('Settings that mutate shared state (run exclusively)', () => {
    test.use({ accountLock: 'exclusive' });

    test('TC_EXAMPLE_002 - Verify primary action can be triggered', { tag: ['@regression'] }, async ({ exampleFeaturePage }) => {
      await exampleFeaturePage.open();
      await exampleFeaturePage.triggerPrimaryAction();
    });
  });
});
