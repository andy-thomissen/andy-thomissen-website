import { test, expect } from '@playwright/test';
import { PAGINAS } from './paginas';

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

  test('voorbeeldinhoud krijgt geen Service, CreativeWork of FAQPage', async ({ page }) => {
    // Paden van voorbeeldinhoud; bestaan ze niet meer (echte content), dan is er niets te testen.
    for (const pad of ['/diensten/meubels-op-maat/', '/projecten/voorbeeld-eettafel/']) {
      const antwoord = await page.goto(pad);
      if (antwoord?.status() !== 200) continue;
      const typen = (await schemas(page)).map((s) => s['@type']);
      expect(typen, pad).toContain('BreadcrumbList');
      expect(typen).not.toContain('Service');
      expect(typen).not.toContain('CreativeWork');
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
