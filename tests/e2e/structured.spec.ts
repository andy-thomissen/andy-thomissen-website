import { test, expect } from '@playwright/test';
import { PAGINAS } from './paginas';
import { links } from './hulp';

type Schema = Record<string, unknown>;

async function schemas(page: import('@playwright/test').Page): Promise<Schema[]> {
  const blokken = await page.locator('script[type="application/ld+json"]').allTextContents();
  return blokken.map((b) => JSON.parse(b) as Schema);
}

test.describe('structured data', () => {
  test.skip(({ isMobile }) => isMobile, 'apparaatonafhankelijk');

  for (const pad of PAGINAS) {
    test(`${pad}: elk JSON-LD-blok is geldige JSON met context en type`, async ({ page }) => {
      await page.goto(pad);
      for (const s of await schemas(page)) {
        expect(s['@context']).toBe('https://schema.org');
        expect(s['@type']).toBeTruthy();
      }
    });
  }

  test('home: bedrijf met adres, website en persoon; logo en afbeelding bestaan', async ({
    page,
    request,
  }) => {
    await page.goto('/');
    const alle = await schemas(page);
    const bedrijf = alle.find(
      (s) => Array.isArray(s['@type']) && (s['@type'] as string[]).includes('LocalBusiness'),
    )!;
    expect(bedrijf).toBeTruthy();
    expect(bedrijf.address).toMatchObject({ streetAddress: 'Kiezelweg 216', postalCode: '3620' });
    expect(alle.some((s) => s['@type'] === 'WebSite')).toBe(true);
    expect(alle.some((s) => s['@type'] === 'Person')).toBe(true);
    for (const veld of ['logo', 'image']) {
      const pad = new URL(bedrijf[veld] as string).pathname;
      expect((await request.get(pad)).status(), pad).toBe(200);
    }
  });

  test('voorbeelden krijgen geen schema; gepubliceerde diensten en projecten wel', async ({
    page,
  }) => {
    test.setTimeout(150_000);
    // Dezelfde slug kan eerst een voorbeeld en later een echt Sanity-document zijn.
    for (const [overzicht, type] of [
      ['/diensten/', 'Service'],
      ['/projecten/', 'CreativeWork'],
    ] as const) {
      await page.goto(overzicht);
      const hrefs = await links(page, '.kaartraster .kaart h2 a');
      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) {
        expect((await page.goto(href))?.status()).toBe(200);
        const inhoud = await page.locator('article[data-inhoud]').getAttribute('data-inhoud');
        expect(['voorbeeld', 'echt']).toContain(inhoud);
        const typen = (await schemas(page)).map((s) => s['@type']);
        expect(typen, href).toContain('BreadcrumbList');
        if (inhoud === 'voorbeeld') {
          expect(typen).not.toContain('Service');
          expect(typen).not.toContain('CreativeWork');
        } else {
          expect(typen, href).toContain(type);
        }
      }
    }
  });

  for (const [pad, type] of [
    ['/contact/', 'LocalBusiness'],
    ['/en/contact/', 'LocalBusiness'],
    ['/over-andy/', 'Person'],
    ['/en/', 'WebSite'],
  ] as const) {
    test(`${pad} bevat ${type}`, async ({ page }) => {
      const antwoord = await page.goto(pad);
      expect(antwoord?.status()).toBe(200);
      const typen = (await schemas(page)).flatMap((s) => [s['@type']].flat());
      expect(typen).toContain(type);
    });
  }
});
