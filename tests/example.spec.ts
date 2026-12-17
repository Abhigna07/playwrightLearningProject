import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the first get started link; the page may expose the link more than once.
  await page.getByRole('link', { name: 'Get started' }).first().click();

  // Expects the Installation heading to be visible after navigation.
  await expect(page.getByRole('heading', { name: /Installation/i }).first()).toBeVisible();
});
