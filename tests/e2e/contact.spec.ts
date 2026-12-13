import { test, expect } from '@playwright/test';

for (const pad of ['/contact/', '/en/contact/']) {
  test(`${pad}: adres, aanvraagknop en geen kaartverzoek vooraf`, async ({ page }) => {
    const extern: string[] = [];
    page.on('request', (r) => {
      if (/openstreetmap|tile/.test(r.url())) extern.push(r.url());
    });
    await page.goto(pad);
    await expect(page.locator('main address')).toContainText('Kiezelweg 216');
    await expect(page.locator('main address')).toContainText('3620');
    await expect(page.locator('.aanvraag a.knop')).toHaveAttribute(
      'href',
      /\/(aanvraag|en\/request)\/$/,
    );
    await expect(page.locator('a[href^="https://www.openstreetmap.org/"]')).toHaveCount(1);
    expect(extern).toEqual([]);
  });
}

test('telefoon en e-mail: link als ze er zijn, anders een eerlijke melding', async ({ page }) => {
  await page.goto('/contact/');
  const tel = await page.locator('a[href^="tel:"]').count();
  const mail = await page.locator('a[href^="mailto:"]').count();
  if (tel + mail === 0) await expect(page.locator('.volgt')).toBeVisible();
  else await expect(page.locator('.volgt')).toHaveCount(0);
});

for (const pad of ['/veelgestelde-vragen/', '/en/faq/']) {
  test(`${pad}: vragen uit het CMS als accordion`, async ({ page }) => {
    await page.goto(pad);
    expect(await page.locator('.faq details').count()).toBeGreaterThan(0);
    await page.locator('.faq summary').first().click();
    await expect(page.locator('.faq details').first()).toHaveAttribute('open', '');
  });
}

test.describe('kaart klik-om-te-laden (demo op de styleguide)', () => {
  test('vóór de klik geen verzoek naar OpenStreetMap, na de klik het iframe', async ({ page }) => {
    const verzoeken: string[] = [];
    await page.route(/openstreetmap/, (route) => {
      verzoeken.push(route.request().url());
      return route.abort();
    });
    await page.goto('/styleguide/');
    const kaart = page.locator('[data-kaart]');
    await kaart.scrollIntoViewIfNeeded();
    await page.waitForLoadState('networkidle');
    expect(verzoeken).toEqual([]);
    await expect(kaart.locator('iframe')).toHaveCount(0);
    await kaart.getByRole('button', { name: 'Kaart laden' }).click();
    const iframe = page.locator('iframe[title="Voorbeeldkaart"]');
    await expect(iframe).toHaveAttribute(
      'src',
      /^https:\/\/www\.openstreetmap\.org\/export\/embed\.html\?bbox=/,
    );
    await expect(iframe).toHaveAttribute('sandbox', /allow-scripts/);
  });

  test('zonder JavaScript geen nutteloze knop', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/styleguide/');
    await expect(page.locator('[data-kaart]')).toBeHidden();
    await context.close();
  });
});
