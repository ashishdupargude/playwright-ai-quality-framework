 import { test, expect } from '@playwright/test';

test('user can login with valid creadentials @smoke', async ({page}) => {

  await page.goto('https://demowebshop.tricentis.com/login');
  
})