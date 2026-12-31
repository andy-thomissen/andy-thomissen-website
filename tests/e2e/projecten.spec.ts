import { test, expect } from '@playwright/test';
import { geenAxeFouten, geenHorizontaalScrollen, links } from './hulp';

for (const [taal, overzicht] of [
  ['nl', '/projecten/'],
  ['en', '/en/projects/'],
] as const) {
  test.describe(`projecten (${taal})`, () => {
    test('filter werkt zonder JavaScript, via eigen URL’s', async ({ browser }) => {
      const context = await browser.newContext({ javaScriptEnabled: false });
      const page = await context.newPage();
      await page.goto(overzicht);
      const filter = page.locator('nav.filter');
      await expect(filter.locator('[aria-current="page"]')).toHaveCount(1);
      const alle = await page.locator('.kaartraster .kaart').count();
      const filterLinks = await links(page, 'nav.filter li + li a');
      expect(filterLinks.length).toBeGreaterThan(0);
      let minder = 0;
      for (const href of filterLinks) {
        const antwoord = await page.goto(href);
        expect(antwoord?.status(), href).toBe(200);
        await expect(page.locator('nav.filter [aria-current="page"]')).toHaveAttribute(
          'href',
          href,
        );
        const aantal = await page.locator('.kaartraster .kaart').count();
        expect(aantal).toBeGreaterThan(0);
        expect(aantal).toBeLessThanOrEqual(alle);
        if (aantal < alle) minder++;
        await expect(page.locator('.kruimelpad li')).toHaveCount(3);
      }
      // Een filter dat alles toont, filtert niet: minstens één filter toont minder.
      expect(minder).toBeGreaterThan(0);
      await context.close();
    });

    test('elke projectpagina: galerij, gegevens, CTA, toegankelijk', async ({ page }) => {
      test.setTimeout(150_000);
      await page.goto(overzicht);
      const hrefs = await links(page, '.kaartraster .kaart h2 a');
      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) {
        const antwoord = await page.goto(href);
        expect(antwoord?.status(), href).toBe(200);
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('[data-galerij]')).toHaveCount(1);
        await expect(page.locator('#cta-titel')).toHaveCount(1);
        await geenHorizontaalScrollen(page);
        await geenAxeFouten(page);
      }
    });
  });
}

test('voorbeeldprojecten tonen geen (verzonnen) opleverdatum', async ({ page }) => {
  await page.goto('/projecten/');
  const hrefs = await links(page, '.kaartraster .kaart h2 a');
  for (const href of hrefs.filter((h) => h.includes('/voorbeeld-'))) {
    await page.goto(href);
    await expect(page.locator('.gegevens time')).toHaveCount(0);
  }
});

test('project linkt naar zijn dienst en naar andere projecten', async ({ page }) => {
  await page.goto('/projecten/');
  const [eerste] = await links(page, '.kaartraster .kaart h2 a');
  await page.goto(eerste!);
  const dienst = await page.locator('.gegevens dd a').first().getAttribute('href');
  expect(dienst).toMatch(/^\/diensten\/[^/]+\/$/);
  expect(await page.locator('section:has(#gerelateerd) .kaart').count()).toBeGreaterThan(0);
  expect(await page.locator(`section:has(#gerelateerd) a[href="${eerste}"]`).count()).toBe(0);
});

test('de hele projectkaart is klikbaar, ook bovenaan de foto', async ({ page }) => {
  await page.goto('/projecten/');
  const kaart = page.locator('.kaartraster .kaart').first();
  const href = await kaart.locator('.titel a').getAttribute('href');
  await kaart.scrollIntoViewIfNeeded();
  const raak = await kaart.evaluate((el) => {
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
    const vak = el.getBoundingClientRect();
    const boven = Math.max(vak.top, 100) + 30;
    return document
      .elementFromPoint(vak.left + vak.width / 2, boven)
      ?.closest('a')
      ?.getAttribute('href');
  });
  expect(raak).toBe(href);
});
