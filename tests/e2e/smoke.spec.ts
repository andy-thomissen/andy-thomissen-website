import { test, expect } from '@playwright/test';

test('homepage laadt als placeholder', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Andy Thomissen Schrijnwerk');
  await expect(page).toHaveTitle('Andy Thomissen Schrijnwerk');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  expect(errors).toEqual([]);
});
