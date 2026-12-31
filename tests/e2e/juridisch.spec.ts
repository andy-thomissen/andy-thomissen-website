import { test, expect } from '@playwright/test';

for (const [pad, titel, gba] of [
  ['/privacy/', 'Privacyverklaring', 'https://www.gegevensbeschermingsautoriteit.be'],
  ['/en/privacy/', 'Privacy statement', 'https://www.dataprotectionauthority.be'],
] as const) {
  test(`${pad}: verantwoordelijke met adres, klikbare GBA-link`, async ({ page }) => {
    await page.goto(pad);
    await expect(page.locator('h1')).toHaveText(titel);
    await expect(page.locator('.concept[role="note"]')).toHaveCount(0);
    await expect(page.locator('main')).toContainText('12 ');
    await expect(page.locator('main')).not.toContainText('{email}');
    await expect(page.locator('main .proza p').first()).toContainText('3620');
    await expect(page.locator('main')).not.toContainText('{adres}');
    await expect(page.locator(`main a[href="${gba}"]`)).toHaveCount(1);
  });
}

for (const [pad, label] of [
  ['/colofon/', 'Adres'],
  ['/en/legal/', 'Address'],
] as const) {
  test(`${pad}: bedrijfsgegevens als termen met waarden`, async ({ page }) => {
    await page.goto(pad);
    const dl = page.locator('main dl');
    await expect(dl.locator('dt')).toHaveCount(await dl.locator('dd').count());
    await expect(dl).toContainText('Atelier Thomissen');
    await expect(dl.locator('dt', { hasText: label })).toHaveCount(1);
    await expect(dl).toContainText('3620');
  });
}

for (const [pad, privacy, colofon] of [
  ['/', '/privacy/', '/colofon/'],
  ['/en/', '/en/privacy/', '/en/legal/'],
] as const) {
  test(`voet op ${pad} linkt naar privacy en colofon`, async ({ page }) => {
    await page.goto(pad);
    await expect(page.locator(`.voetmenu a[href="${privacy}"]`)).toHaveCount(1);
    await expect(page.locator(`.voetmenu a[href="${colofon}"]`)).toHaveCount(1);
  });
}

for (const [pad, voorwaarden, label] of [
  ['/', '/werkwijze/', 'Werkwijze & verkoopsvoorwaarden'],
  ['/en/', '/en/how-we-work/', 'How we work & terms of sale'],
] as const) {
  test(`voet op ${pad} linkt herkenbaar naar de verkoopsvoorwaarden`, async ({ page }) => {
    await page.goto(pad);
    const link = page.locator('.voetmenu').getByRole('link', { name: label, exact: true });
    await expect(link).toHaveAttribute('href', voorwaarden);
    expect((await page.goto(voorwaarden))?.status()).toBe(200);
  });
}

test('de link bij het formulier opent de privacyverklaring', async ({ page }) => {
  await page.goto('/aanvraag/');
  const href = await page
    .getByRole('link', { name: 'Lees de privacyverklaring' })
    .getAttribute('href');
  expect((await page.goto(href!))?.status()).toBe(200);
});
