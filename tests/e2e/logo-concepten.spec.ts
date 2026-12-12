import { test, expect } from '@playwright/test';

test('logo-conceptpagina toont vier concepten en is noindex', async ({ page }) => {
  const response = await page.goto('/brand/logo-concepten/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Logoconcepten');
  const concepten = page.locator('[data-concept]');
  await expect(concepten).toHaveCount(4);
  for (const id of ['zwaluwstaart', 'schaafkrul', 'brandmerk', 'at-zwaluwstaart']) {
    const concept = page.locator(`[data-concept="${id}"]`);
    await expect(concept.locator('svg[role="img"]').first()).toBeVisible();
  }
});
