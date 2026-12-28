import { test, expect } from '@playwright/test';

test('user can login with valid credentials @smoke', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/login');

  await page.getByLabel('Email').fill('ashish.demotest2026@gmail.com');
  await page.getByLabel('Password').fill('DemoTest@2026');
  await page.getByRole('button', { name: 'Log in' }).click();

  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
});