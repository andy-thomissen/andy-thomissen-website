import { test, expect } from '@playwright/test';
import { geenAxeFouten, geenHorizontaalScrollen, links } from './hulp';

for (const [taal, overzicht] of [
  ['nl', '/diensten/'],
  ['en', '/en/services/'],
] as const) {
  test.describe(`diensten (${taal})`, () => {
    test('overzicht toont dienstkaarten met links naar detailpagina’s', async ({ page }) => {
      await page.goto(overzicht);
      await expect(page.locator('h1')).toHaveCount(1);
      const hrefs = await links(page, '.kaartraster .kaart h2 a');
      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) expect(href).toMatch(new RegExp(`^${overzicht}[^/]+/$`));
    });

    test('elke detailpagina: in het kort, kruimelpad, CTA, toegankelijk en zonder 404', async ({
      page,
    }) => {
      await page.goto(overzicht);
      const hrefs = await links(page, '.kaartraster .kaart h2 a');
      for (const href of hrefs) {
        const antwoord = await page.goto(href);
        expect(antwoord?.status(), href).toBe(200);
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('.in-het-kort')).toBeVisible();
        await expect(page.locator('.kruimelpad li')).toHaveCount(3);
        await expect(page.locator('#cta-titel')).toHaveCount(1);
        await geenHorizontaalScrollen(page);
      }
      await geenAxeFouten(page);
    });
  });
}

test('verzending alleen bij diensten waar het vinkje aan staat', async ({ page }) => {
  await page.goto('/diensten/');
  const hrefs = await links(page, '.kaartraster .kaart h2 a');
  let met = 0;
  for (const href of hrefs) {
    await page.goto(href);
    if (await page.locator('.verzending').count()) {
      met++;
      await expect(page.locator('.verzending')).toContainText('transportkosten zijn voor de klant');
    }
  }
  // Hoeveel diensten verzonden kunnen worden, bepaalt Andy in Sanity; hier alleen de tekst.
  test.info().annotations.push({ type: 'diensten met verzending', description: String(met) });
});

test('detailpagina heeft hreflang naar de vertaling en terug', async ({ page }) => {
  await page.goto('/diensten/');
  const [eerste] = await links(page, '.kaartraster .kaart h2 a');
  await page.goto(eerste!);
  const en = await page.locator('link[rel="alternate"][hreflang="en"]').getAttribute('href');
  expect(en).toMatch(/\/en\/services\/[^/]+\/$/);
  await page.goto(new URL(en!).pathname);
  await expect(page.locator('link[rel="alternate"][hreflang="nl-BE"]')).toHaveAttribute(
    'href',
    new RegExp(`${eerste}$`),
  );
});
