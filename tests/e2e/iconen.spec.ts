import { test, expect } from '@playwright/test';
import { ICONEN } from '../../src/components/icoon/iconen';

const AANTAL = Object.keys(ICONEN).length;

test.describe('iconset', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/brand/iconen/');
  });

  test('pagina is noindex en toont de hele set', async ({ page }) => {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('[data-icoon]')).toHaveCount(AANTAL);
  });

  test('decoratief verborgen, met label een afbeelding', async ({ page }) => {
    await expect(page.locator('svg.icoon:not([role="img"]):not([aria-hidden="true"])')).toHaveCount(
      0,
    );
    await expect(page.getByRole('img')).toHaveCount(1);
    await expect(page.getByRole('img', { name: 'Handschaaf' })).toBeVisible();
  });

  test('elk icoon blijft binnen het 24x24-raster, inclusief lijndikte', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'geometrie is apparaatonafhankelijk');
    const kaders = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-icoon]')).map((tegel) => {
        const svg = tegel.querySelector<SVGSVGElement>('svg.icoon')!;
        const b = svg.getBBox();
        return {
          naam: tegel.dataset.icoon,
          x1: b.x,
          y1: b.y,
          x2: b.x + b.width,
          y2: b.y + b.height,
        };
      }),
    );
    expect(kaders).toHaveLength(AANTAL);
    const halveLijn = 0.75;
    for (const k of kaders) {
      expect(k.x1, `${k.naam} links`).toBeGreaterThanOrEqual(halveLijn);
      expect(k.y1, `${k.naam} boven`).toBeGreaterThanOrEqual(halveLijn);
      expect(k.x2, `${k.naam} rechts`).toBeLessThanOrEqual(24 - halveLijn);
      expect(k.y2, `${k.naam} onder`).toBeLessThanOrEqual(24 - halveLijn);
    }
  });

  test('icoon staat inline in lopende tekst', async ({ page }) => {
    const display = await page
      .locator('[data-inline-voorbeeld] svg.icoon')
      .evaluate((el) => getComputedStyle(el).display);
    expect(display).toBe('inline-block');
  });
});
