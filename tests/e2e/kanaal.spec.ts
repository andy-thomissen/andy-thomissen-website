import { test, expect } from '@playwright/test';

// Zonder kanaal in de bedrijfsgegevens (zoals in de testbuild) toont de site geen
// abonneerlinks: geen lege of kapotte link. Met kanaal bepaalt kanaalLink (unit-getest)
// of de link er komt.
test.describe('YouTube-kanaal niet ingevuld', () => {
  test.skip(({ isMobile }) => isMobile, 'apparaatonafhankelijk');

  for (const pad of ['/', '/en/', '/projecten/voorbeeld-eettafel/', '/videos/']) {
    test(`${pad}: geen abonneerlink`, async ({ page }) => {
      await page.goto(pad);
      await expect(page.getByRole('link', { name: /YouTube-kanaal|YouTube channel/ })).toHaveCount(
        0,
      );
      await expect(page.locator('main a[href=""]')).toHaveCount(0);
    });
  }
});
