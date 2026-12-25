import { request, expect } from '@playwright/test';
import { apiBaseUrl } from './base-urls';

export type SeedItem = {
  id: string;
  name: string;
};

/**
 * Creates a record through the API instead of the UI, for tests that need a piece of data to
 * already exist when the page loads. Mirrors the shape of this framework's other `*-api.helper.ts`
 * files: one function to set up, one to tear down, both using a throwaway `APIRequestContext`
 * rather than the test's own browser context.
 */
export async function createSeedItem(name: string): Promise<SeedItem> {
  const apiContext = await request.newContext();
  const response = await apiContext.post(`${apiBaseUrl()}/api/seed-items`, { data: { name } });
  expect(response.status()).toBe(201);
  return response.json();
}

/** Deletes a record created by createSeedItem(), so a test never leaves data behind for the next run. */
export async function deleteSeedItem(id: string): Promise<void> {
  const apiContext = await request.newContext();
  await apiContext.delete(`${apiBaseUrl()}/api/seed-items/${id}`);
}
