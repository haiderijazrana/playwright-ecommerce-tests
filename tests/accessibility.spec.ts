import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, test } from '../fixtures/test';

async function seriousViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  return violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id);
}

test('login page has no serious accessibility issues', async ({ page, loginPage }) => {
  await expect(loginPage.error).toHaveCount(0);
  expect(await seriousViolations(page)).toEqual([]);
});

test('product page has no serious accessibility issues', async ({ page, inventory }) => {
  await expect(inventory.items).toHaveCount(6);
  expect(await seriousViolations(page)).toEqual([]);
});
