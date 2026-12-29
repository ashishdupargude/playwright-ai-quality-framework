import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../page/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(process.env.APP_USER!, process.env.APP_PASS!);
  await expect(loginPage.logoutLink).toBeVisible();
  await page.context().storageState({ path: authFile });
});