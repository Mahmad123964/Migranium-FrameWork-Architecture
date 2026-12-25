import { request, expect } from '@playwright/test';
import { apiBaseUrl } from './base-urls';

const API_LOGIN_EMAIL = process.env.API_LOGIN_EMAIL ?? '';
const API_LOGIN_PASSWORD = process.env.API_LOGIN_PASSWORD ?? '';

export type AuthData = {
  token: string;
  organizationId: string;
};

// Shared in-process cache - one login per test run, reused across all spec files.
let cachedAuth: AuthData | null = null;

/** Logs in through the API (not the UI) and caches the token, for fixtures/helpers that need to seed or clean up data. */
export async function getAuthData(): Promise<AuthData> {
  if (cachedAuth) return cachedAuth;

  const apiContext = await request.newContext();

  const response = await apiContext.post(`${apiBaseUrl()}/api/v1/auth/login`, {
    data: {
      email: API_LOGIN_EMAIL,
      password: API_LOGIN_PASSWORD,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  cachedAuth = {
    token: body.data.token,
    organizationId: String(body.data.organizationId),
  };

  return cachedAuth;
}
