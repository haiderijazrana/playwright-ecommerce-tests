import { backpack, bikeLight } from '../data/products';
import { expect, test } from '../fixtures/test';

test('all six products are listed @smoke', async ({ inventory }) => {
  await expect(inventory.items).toHaveCount(6);
});

test('products sort by price, low to high', async ({ inventory }) => {
  const before = await inventory.prices();
  await inventory.sortBy('lohi');
  await expect.poll(() => inventory.prices()).toEqual([...before].sort((a, b) => a - b));
});

test('products sort by price, high to low', async ({ inventory }) => {
  const before = await inventory.prices();
  await inventory.sortBy('hilo');
  await expect.poll(() => inventory.prices()).toEqual([...before].sort((a, b) => b - a));
});

test('products sort by name, Z to A', async ({ inventory }) => {
  const before = await inventory.names.allTextContents();
  await inventory.sortBy('za');
  await expect(inventory.names).toHaveText([...before].sort().reverse());
});

test('cart badge follows items being added and removed', async ({ inventory }) => {
  await inventory.add(backpack.name);
  await inventory.add(bikeLight.name);
  await expect(inventory.cartBadge).toHaveText('2');

  await inventory.remove(backpack.name);
  await expect(inventory.cartBadge).toHaveText('1');

  await inventory.remove(bikeLight.name);
  await expect(inventory.cartBadge).toHaveCount(0);
});

test('cart survives a page reload', async ({ page, inventory }) => {
  await inventory.add(backpack.name);
  await page.reload();
  await expect(inventory.cartBadge).toHaveText('1');
});
