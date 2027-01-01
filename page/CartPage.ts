
import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly cartItems: Locator;
  readonly removeCheckboxes: Locator;
  readonly updateCartButton: Locator;

  constructor(private page: Page) {
    this.cartItems = page.locator('.cart-item-row');
    this.removeCheckboxes = page.locator('input[name="removefromcart"]');
    this.updateCartButton = page.getByRole('button', {
      name: 'Update shopping cart'
    });
  }

  async goto(): Promise<void> {
    await this.page.goto('/cart');
  }

  itemByName(name: string): Locator {
    return this.cartItems.filter({ hasText: name });
  }

  async removeItem(name: string): Promise<void> {
    const item = this.itemByName(name);

    await item.locator('input[name="removefromcart"]').check();
    await this.updateCartButton.click();

    await expect(item).toHaveCount(0);
  }

  async clearCart(): Promise<void> {
    await this.goto();

    const count = await this.removeCheckboxes.count();

    if (count === 0) return;

    await this.removeCheckboxes.check();
    await this.updateCartButton.click();

    await expect(this.cartItems).toHaveCount(0);
  }
}

