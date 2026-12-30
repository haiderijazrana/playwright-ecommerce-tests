import { users } from '../data/users';
import { expect, test } from '../fixtures/test';
import { InventoryPage } from '../pages/InventoryPage';

// The demo site ships a deliberately broken account. Each test describes the correct
// behaviour and is marked test.fail(), so the run goes red if the defect gets fixed
// and the marker is no longer needed.
test.describe('known defects for problem_user', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await loginPage.login(users.problem);
    await new InventoryPage(page).waitUntilLoaded();
  });

  test('each product shows its own image', async ({ page }) => {
    test.fail(true, 'Every product shows the same wrong image');
    const { images } = new InventoryPage(page);
    await expect(images).toHaveCount(6);
    const sources = await images.evaluateAll((all) => all.map((img) => img.getAttribute('src')));
    expect(new Set(sources).size).toBe(6);
  });

  test('sorting by price reorders the products', async ({ page }) => {
    test.fail(true, 'The sort control has no effect');
    const inventory = new InventoryPage(page);
    const before = await inventory.prices();
    await inventory.sortBy('lohi');
    await expect.poll(() => inventory.prices()).toEqual([...before].sort((a, b) => a - b));
  });
});
