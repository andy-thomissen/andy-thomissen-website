import { test, expect } from '@playwright/test';
import sharp from 'sharp';
import { SITE_URL } from '../../src/lib/site';
import { PAGINAS } from './paginas';

test.describe('technische SEO', () => {
  test.skip(({ isMobile }) => isMobile, 'apparaatonafhankelijk');

  test('robots.txt staat alles toe en noemt de sitemap-index', async ({ request }) => {
    const antwoord = await request.get('/robots.txt');
    expect(antwoord.status()).toBe(200);
    const tekst = await antwoord.text();
    expect(tekst).toContain('User-agent: *');
    expect(tekst).toContain('Allow: /');
    expect(tekst).toContain(`Sitemap: ${SITE_URL}/sitemap-index.xml`);
  });

  test('sitemap-index verwijst naar een sitemap per taal, zonder noindex-pagina’s', async ({
    request,
  }) => {
    const index = await (await request.get('/sitemap-index.xml')).text();
    expect(index).toContain(`<loc>${SITE_URL}/sitemap-nl.xml</loc>`);
    expect(index).toContain(`<loc>${SITE_URL}/sitemap-en.xml</loc>`);
    for (const taal of ['nl', 'en']) {
      const antwoord = await request.get(`/sitemap-${taal}.xml`);
      expect(antwoord.status()).toBe(200);
      // Zolang de site in opbouw is, zijn alle pagina's noindex: geen enkele URL in de sitemap.
      expect(await antwoord.text()).not.toContain('/brand/');
    }
  });

  test('Open Graph en Twitter, met een bestaande afbeelding van 1200x630', async ({
    page,
    request,
  }) => {
    await page.goto('/brand/iconen/');
    const og = (p: string) => page.locator(`meta[property="${p}"]`);
    await expect(og('og:title')).toHaveAttribute('content', 'Iconset');
    await expect(og('og:type')).toHaveAttribute('content', 'website');
    await expect(og('og:site_name')).toHaveAttribute('content', 'Atelier Thomissen');
    await expect(og('og:locale')).toHaveAttribute('content', 'nl_BE');
    await expect(og('og:url')).toHaveAttribute('content', `${SITE_URL}/brand/iconen/`);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    );
    const beeld = await og('og:image').getAttribute('content');
    expect(beeld).toBe(`${SITE_URL}/og/brand/iconen/index.png`);
    const antwoord = await request.get(new URL(beeld!).pathname);
    expect(antwoord.status()).toBe(200);
    const meta = await sharp(await antwoord.body()).metadata();
    expect([meta.width, meta.height]).toEqual([1200, 630]);
  });

  test('maatwerk en restauratie in zichtbare tekst en metadata (NL en EN)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /massief eiken.*restauratie/,
    );
    await page.goto('/diensten/');
    await expect(page.locator('main')).toContainText('restauratie van antieke meubels');
    await expect(page.locator('main')).toContainText('Maastricht');
    await page.goto('/en/');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /solid oak.*furniture restoration/,
    );
    await page.goto('/en/services/');
    await expect(page.locator('main')).toContainText('antique furniture restoration');
  });

  test('NL-home heeft og:locale:alternate voor Engels', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveAttribute(
      'content',
      'en_GB',
    );
  });
});

test('kruimelpad: zichtbaar en als BreadcrumbList', async ({ page }) => {
  await page.goto('/brand/iconen/');
  const nav = page.getByRole('navigation', { name: 'Kruimelpad' });
  await expect(nav).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Brandguide' })).toHaveAttribute('href', '/brand/');
  await expect(nav.locator('[aria-current="page"]')).toHaveText('Iconset');
  const ld = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').first().textContent())!,
  );
  expect(ld['@type']).toBe('BreadcrumbList');
  expect(ld.itemListElement.at(-1)).toMatchObject({
    position: 3,
    name: 'Iconset',
    item: `${SITE_URL}/brand/iconen/`,
  });
});

test.describe('OG-afbeelding bestaat voor elke pagina', () => {
  test.skip(({ isMobile }) => isMobile, 'apparaatonafhankelijk');
  for (const pad of PAGINAS) {
    test(pad, async ({ page, request }) => {
      await page.goto(pad);
      const beeld = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(beeld).toBeTruthy();
      const antwoord = await request.get(new URL(beeld!).pathname);
      expect(antwoord.status(), beeld!).toBe(200);
      expect(antwoord.headers()['content-type']).toContain('image/png');
    });
  }
});
