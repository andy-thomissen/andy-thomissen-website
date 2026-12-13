import { test, expect } from '@playwright/test';

// NAP (naam, adres, telefoon) moet overal identiek zijn: voet, contactpagina en
// structured data. Zoekmachines en AI-assistenten vergelijken die.
test.describe('NAP overal gelijk', () => {
  test.skip(({ isMobile }) => isMobile, 'apparaatonafhankelijk');

  test('voet, contact en JSON-LD noemen hetzelfde adres', async ({ page }) => {
    await page.goto('/contact/');
    const voet = (await page.locator('footer address').innerText())
      .replace(/^Adres:\s*/, '')
      .trim();
    const contact = (await page.locator('main address').innerText()).replace(/\s+/g, ' ');
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents())
      .map((t) => JSON.parse(t))
      .find((s) => Array.isArray(s['@type']) && s['@type'].includes('LocalBusiness'));
    const straat = ld.address.streetAddress as string;
    expect(voet.startsWith(`${straat}, ${ld.address.postalCode} `)).toBe(true);
    expect(contact).toContain(straat);
    expect(contact).toContain(ld.address.postalCode);
    expect(ld.name).toBe('Atelier Thomissen');
  });

  test('voet in het Engels: zelfde adres, land in het Engels', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('footer address')).toContainText('3620');
    await expect(page.locator('footer address')).toContainText('Belgium');
  });
});
