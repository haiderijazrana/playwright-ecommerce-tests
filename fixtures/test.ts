import { test as base } from '@playwright/test';
import { users } from '../data/users';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

interface Fixtures {
  loginPage: LoginPage;
  checkout: CheckoutPage;
  /** Product list, already logged in as the standard user. */
  inventory: InventoryPage;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await use(loginPage);
  },
  checkout: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  inventory: async ({ page, loginPage }, use) => {
    await loginPage.login(users.standard);
    const inventory = new InventoryPage(page);
    await inventory.waitUntilLoaded();
    await use(inventory);
  },
});

export { expect } from '@playwright/test';
