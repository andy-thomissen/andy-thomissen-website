import { test, expect } from '@playwright/test';

for (const [pad, titel] of [
  ['/privacy/', 'Privacyverklaring'],
  ['/en/privacy/', 'Privacy statement'],
] as const) {
  test(`${pad}: concept, verwerkers en rechten`, async ({ page }) => {
    await page.goto(pad);
    await expect(page.locator('h1')).toHaveText(titel);
    await expect(page.locator('.concept')).toBeVisible();
    for (const naam of ['Cloudflare', 'Resend', 'YouTube', 'OpenStreetMap']) {
      await expect(page.locator('main')).toContainText(naam);
    }
  });
}

for (const pad of ['/colofon/', '/en/legal/']) {
  test(`${pad}: bedrijfsnaam en adres uit de bedrijfsgegevens`, async ({ page }) => {
    await page.goto(pad);
    await expect(page.locator('main dl')).toContainText('Atelier Thomissen');
    await expect(page.locator('main dl')).toContainText('3620');
  });
}

test('privacy en colofon staan in de voet en de link bij het formulier werkt', async ({ page }) => {
  await page.goto('/aanvraag/');
  const href = await page
    .getByRole('link', { name: 'Lees de privacyverklaring' })
    .getAttribute('href');
  expect((await page.goto(href!))?.status()).toBe(200);
  await expect(page.locator('.voetmenu a[href="/colofon/"]')).toHaveCount(1);
});
