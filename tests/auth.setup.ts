import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../page/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  const user = process.env.APP_USER;
  const pass = process.env.APP_PASS;
  if (!user || !pass) {
    throw new Error('APP_USER / APP_PASS missing. Check .env and import "dotenv/config" in playwright.config.ts');
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(user, pass);
  await expect(loginPage.logoutLink).toBeVisible();
  await page.context().storageState({ path: authFile });
});