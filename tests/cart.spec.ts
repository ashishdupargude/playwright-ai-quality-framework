
import { test, expect } from '@playwright/test';
import { CartPage } from '../page/CartPage';

test.describe('Shopping cart', () => {

  test.beforeEach(async ({ page }) => {
    // Start every test with an empty cart
    await new CartPage(page).clearCart();
  });

  test('user can add a product to the cart @smoke', async ({ page }) => {
    const cart = new CartPage(page);

    await page.goto('/141-inch-laptop');
    await page.locator('#add-to-cart-button-31').click();

    await expect(page.locator('#bar-notification')).toContainText(
      'The product has been added to your shopping cart'
    );

    await cart.goto();

    await expect(cart.cartItems).toHaveCount(1);
    await expect(cart.itemByName('14.1-inch Laptop')).toBeVisible();
  });

  test('user can remove a product from the cart', async ({ page }) => {
    const cart = new CartPage(page);

    await page.goto('/141-inch-laptop');
    await page.locator('#add-to-cart-button-31').click();

    await expect(page.locator('#bar-notification')).toContainText(
      'The product has been added to your shopping cart'
    );

    await expect(page.locator('.cart-qty')).toHaveText('(1)');

    await cart.goto();

    await expect(cart.cartItems).toHaveCount(1);

    await cart.removeItem('14.1-inch Laptop');

    await expect(cart.cartItems).toHaveCount(0);
  });

});
