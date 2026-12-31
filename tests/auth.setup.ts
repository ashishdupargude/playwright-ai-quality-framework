import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../page/LoginPage';
import fs from 'node:fs';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {

    const user = process.env.APP_USER;
    const pass = process.env.APP_PASS;

    if (!user || !pass) {
        throw new Error('APP_USER or APP_PASS is missing');
    }

    fs.mkdirSync('playwright/.auth', { recursive: true });

    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(user, pass);

    await expect(loginPage.logoutLink).toBeVisible({
        timeout: 10000
    });

    await page.context().storageState({ path: authFile });
});