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
      // Axe op elke detailpagina: dat duurt op WebKit langer dan de standaard 30 s.
      test.setTimeout(150_000);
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
        await geenAxeFouten(page);
      }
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
  // De voorbeeldinhoud heeft één dienst met verzending (meubels op maat).
  expect(met).toBeGreaterThan(0);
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

test('dienstdetail toont projecten en veelgestelde vragen als die er zijn', async ({ page }) => {
  await page.goto('/diensten/');
  const hrefs = await links(page, '.kaartraster .kaart h2 a');
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    expect((await page.goto(href))?.status()).toBe(200);
    if (await page.locator('#faq').count()) {
      expect(await page.locator('section:has(#faq) details').count()).toBeGreaterThan(0);
    }
    if (await page.locator('#projecten').count()) {
      expect(await page.locator('section:has(#projecten) .kaart').count()).toBeGreaterThan(0);
    }
    // Beide secties zijn optioneel en hangen elk af van de actuele CMS-koppelingen.
  }
  // Er is ook altijd een aparte FAQ-pagina, met eigen of voorlopige vragen.
  await page.goto('/veelgestelde-vragen/');
  expect(await page.locator('main details').count()).toBeGreaterThan(0);
});
