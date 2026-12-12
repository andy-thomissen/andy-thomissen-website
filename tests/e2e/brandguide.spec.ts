import { test, expect } from '@playwright/test';

test.describe('brandguide', () => {
  test('toont alle onderdelen en is noindex', async ({ page }) => {
    await page.goto('/brand/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Brandguide');
    for (const kop of ['Merk', 'Logo', 'Kleur', 'Typografie', 'Iconen', 'Tone of voice']) {
      await expect(page.getByRole('heading', { level: 2, name: kop })).toBeVisible();
    }
    // Kleurstalen tonen de echte tokenwaarden met contrast.
    await expect(page.locator('[data-token="--kleur-tekst"]').first()).toContainText('oklch(');
    await expect(page.locator('[data-token="--kleur-tekst"]').first()).toContainText(':1');
  });

  test('alle downloadlinks werken', async ({ page, request, isMobile }) => {
    test.skip(isMobile, 'eenmaal volstaat');
    await page.goto('/brand/');
    const links = await page
      .locator('a[download]')
      .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
    expect(links.length).toBeGreaterThanOrEqual(9);
    for (const href of links) {
      const antwoord = await request.get(href);
      expect(antwoord.status(), href).toBe(200);
    }
  });
});
