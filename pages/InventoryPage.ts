import { expect, type Locator, type Page } from '@playwright/test';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly items: Locator;
  readonly names: Locator;
  readonly images: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
    this.images = page.locator('img.inventory_item_img');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  /** The URL changes before the products appear, so wait for the list itself. */
  async waitUntilLoaded() {
    await this.items.first().waitFor();
  }

  private item(name: string) {
    return this.items.filter({ has: this.page.getByText(name, { exact: true }) });
  }

  async add(name: string) {
    await this.item(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async remove(name: string) {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(option: SortOption) {
    await this.page.getByTestId('product-sort-container').selectOption(option);
  }

  async prices(): Promise<number[]> {
    const texts = await this.page.getByTestId('inventory-item-price').allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }

  async openCart() {
    await this.clickUntilVisible(this.page.getByTestId('shopping-cart-link'), this.page.getByTestId('checkout'));
  }

  async logout() {
    const logout = this.page.getByRole('button', { name: 'Logout' });
    await this.clickUntilVisible(this.page.getByRole('button', { name: 'Open Menu' }), logout);
    await logout.click();
  }

  /** The header is drawn slightly before it reacts, so a very early click can be ignored (seen in WebKit). */
  private async clickUntilVisible(target: Locator, result: Locator) {
    await expect(async () => {
      if (!(await result.isVisible())) await target.click({ timeout: 2000 });
      await expect(result).toBeVisible({ timeout: 2000 });
    }).toPass({ timeout: 20_000 });
  }
}
