import { backpack, bikeLight } from '../data/products';
import { expect, test } from '../fixtures/test';

const customer = { firstName: 'Test', lastName: 'Buyer', postalCode: '54000' };

test('customer can buy two products and the totals add up @smoke', async ({ inventory, checkout }) => {
  await inventory.add(backpack.name);
  await inventory.add(bikeLight.name);
  await inventory.openCart();
  await expect(checkout.cartItems).toHaveText([backpack.name, bikeLight.name]);

  await checkout.start();
  await checkout.fillCustomer(customer);

  const { subtotal, tax, total } = await checkout.totals();
  expect(subtotal).toBeCloseTo(backpack.price + bikeLight.price, 2);
  expect(tax).toBeCloseTo(subtotal * 0.08, 2);
  expect(total).toBeCloseTo(subtotal + tax, 2);

  await checkout.finish();
  await expect(checkout.confirmation).toHaveText('Thank you for your order!');
  await expect(inventory.cartBadge).toHaveCount(0);
});

const missing = [
  { field: 'firstName', message: 'First Name is required' },
  { field: 'lastName', message: 'Last Name is required' },
  { field: 'postalCode', message: 'Postal Code is required' },
] as const;

for (const { field, message } of missing) {
  test(`checkout needs ${field}`, async ({ page, inventory, checkout }) => {
    await inventory.add(backpack.name);
    await inventory.openCart();
    await checkout.start();
    await checkout.fillCustomer({ ...customer, [field]: '' });
    await expect(checkout.error).toContainText(message);
    await expect(page).toHaveURL(/checkout-step-one/);
  });
}
