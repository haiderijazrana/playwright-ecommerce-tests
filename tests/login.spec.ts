import { users } from '../data/users';
import { expect, test } from '../fixtures/test';

test('standard user can log in @smoke', async ({ page, loginPage }) => {
  await loginPage.login(users.standard);
  await expect(page).toHaveURL(/inventory\.html$/);
});

const rejected = [
  { title: 'locked out user', username: users.lockedOut, password: undefined, message: 'this user has been locked out' },
  { title: 'wrong password', username: users.standard, password: 'wrong', message: 'do not match any user' },
  { title: 'empty username', username: '', password: undefined, message: 'Username is required' },
  { title: 'empty password', username: users.standard, password: '', message: 'Password is required' },
];

for (const { title, username, password, message } of rejected) {
  test(`login is rejected: ${title}`, async ({ page, loginPage }) => {
    await loginPage.login(username, password);
    await expect(loginPage.error).toContainText(message);
    await expect(page).not.toHaveURL(/inventory/);
  });
}

test('product page is not reachable without logging in', async ({ page, loginPage }) => {
  await page.goto('/inventory.html');
  await expect(loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in");
});

test('logout ends the session', async ({ page, inventory, loginPage }) => {
  await inventory.logout();
  await page.goto('/inventory.html');
  await expect(loginPage.error).toBeVisible();
});
