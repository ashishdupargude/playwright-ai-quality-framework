import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly cartItems: Locator;
  readonly removeCheckboxes: Locator;
  readonly updateCartButton: Locator;

  constructor(private page: Page) {
    this.cartItems = page.locator('.cart-item-row');
    this.removeCheckboxes = page.locator('input[name="removefromcart"]');
    this.updateCartButton = page.getByRole('button', { name: 'Update shopping cart' });
  }

  async goto() {
    await this.page.goto('/cart');
  }

  itemByName(name: string): Locator {
    return this.cartItems.filter({ hasText: name });
  }

  async clearCart() {
    await this.goto();
    const count = await this.removeCheckboxes.count();
    if (count === 0) return;
    for (let i = 0; i < count; i++) {
      await this.removeCheckboxes.nth(i).check();
    }
    await this.updateCartButton.click();
  }
}