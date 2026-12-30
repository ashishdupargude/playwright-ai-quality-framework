import { test, expect } from '@playwright/test';
import { CartPage } from '../page/CartPage';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ page }) => {
    // the cart is saved to the account, so start every test with an empty one
    await new CartPage(page).clearCart();
  });

  test('user can add a product to the cart @smoke', async ({ page }) => {
    const cart = new CartPage(page);

    await page.goto('/141-inch-laptop');
    await page.getByRole('button', { name: 'Add to cart' }).click();

    await expect(page.locator('#bar-notification')).toContainText(
      'The product has been added to your shopping cart'
    );

    await cart.goto();
    await expect(cart.cartItems).toHaveCount(1);
    await expect(cart.itemByName('14.1-inch Laptop')).toBeVisible();
  });
});