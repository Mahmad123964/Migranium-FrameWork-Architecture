import { test as setup } from '@playwright/test';
import LoginPage from '../../pages/auth/login-page';
import { uiSessionFile } from '../../utils/auth-paths';

// Creates the shared UI session for the browser tests by logging in through the real login page, as a user does:
// open the sign-in page, enter the email and password (LOGIN_EMAIL / LOGIN_PASSWORD of the chosen .env file), click
// Sign in, wait for the app to load, then save the session for the other tests.
const authFile = uiSessionFile(); // auth/session.<TEST_ENV>.json

setup('authenticate', async ({ page }) => {
  const email = process.env.LOGIN_EMAIL;
  const password = process.env.LOGIN_PASSWORD;
  if (!email || !password) {
    throw new Error('Missing UI login credentials in env: LOGIN_EMAIL and LOGIN_PASSWORD are required');
  }

  await new LoginPage(page).loginUser(email, password);
  await page.context().storageState({ path: authFile });
  console.log('UI session saved to', authFile);
});
