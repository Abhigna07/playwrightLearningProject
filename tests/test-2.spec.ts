import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.goto('https://www.google.com/?zx=1797333454356');
  await page.getByRole('combobox', { name: 'Search' }).click();
await page.goto('https://www.google.com/');
await page.goto('https://www.google.com/?zx=1797333628483');
await page.getByRole('combobox', { name: 'Search' }).click();
await page.getByRole('combobox', { name: 'Search' }).fill('playwright');
  await page.getByText('playwright automation', { exact: true }).click();
  await page.locator('iframe[name="a-hg9046nzmrur"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
  await page.locator('iframe[name="a-hg9046nzmrur"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
});



