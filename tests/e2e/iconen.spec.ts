import { test, expect } from '@playwright/test';

test('iconenpagina toont de hele set, decoratief verborgen en met label', async ({ page }) => {
  await page.goto('/brand/iconen/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  const tegels = page.locator('[data-icoon]');
  expect(await tegels.count()).toBeGreaterThanOrEqual(16);
  // Decoratieve iconen zijn verborgen voor hulptechnologie.
  await expect(page.locator('[data-icoon="schaaf"] svg[aria-hidden="true"]').first()).toHaveCount(
    1,
  );
  // Een icoon met label is een afbeelding met toegankelijke naam.
  await expect(page.getByRole('img', { name: 'Handschaaf' })).toBeVisible();
});
