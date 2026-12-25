/**
 * Constants for the example-seeded feature - kept out of both the page object and the spec, same
 * as every other *-data.ts file in this framework.
 */
export const EXAMPLE_SEEDED_FEATURE = {
  path: '/example-seeded',
  headingText: 'Example Seeded Feature',
  notFoundText: 'Item not found',
  /** Default name used when a test doesn't care what the seeded item is called */
  defaultSeedName: 'Seeded Demo Item',
} as const;
