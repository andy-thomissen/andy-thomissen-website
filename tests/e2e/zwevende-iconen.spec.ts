import { test, expect } from '@playwright/test';

const PAGINA = '/styleguide/';

test.describe('zwevende iconen', () => {
  test('decoratief: verborgen voor hulptechnologie en niet klikbaar', async ({ page }) => {
    await page.goto(PAGINA);
    const laag = page.locator('.zwevende-iconen').first();
    await expect(laag).toHaveAttribute('aria-hidden', 'true');
    expect(await laag.evaluate((el) => getComputedStyle(el).pointerEvents)).toBe('none');
    expect(await laag.locator('svg.icoon').count()).toBeGreaterThanOrEqual(6);
  });

  test('bewegen standaard, met animaties op de iconen', async ({ page }) => {
    await page.goto(PAGINA);
    const naam = await page
      .locator('.zwevende-iconen .zweef')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(naam).toContain('zweven');
  });

  test('statisch bij reduced motion', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(PAGINA);
    const namen = await page
      .locator('.zwevende-iconen .zweef, .zwevende-iconen .diepte')
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).animationName));
    expect(namen.every((n) => n === 'none')).toBe(true);
    await context.close();
  });

  test('geen layoutverschuiving en geen horizontaal scrollen door de laag', async ({ page }) => {
    await page.goto(PAGINA);
    const cls = await page.evaluate(
      () =>
        new Promise<number>((klaar) => {
          let som = 0;
          new PerformanceObserver((lijst) => {
            for (const e of lijst.getEntries() as (PerformanceEntry & {
              value: number;
              hadRecentInput: boolean;
            })[]) {
              if (!e.hadRecentInput) som += e.value;
            }
          }).observe({ type: 'layout-shift', buffered: true });
          setTimeout(() => klaar(som), 1500);
        }),
    );
    expect(cls).toBeLessThan(0.01);
    const breed = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(breed).toBe(false);
  });

  test('muisbeweging verschuift de laag (alleen fijne aanwijzer)', async ({ page, isMobile }) => {
    test.skip(isMobile, 'geen muis');
    await page.goto(PAGINA);
    // Vloeiend scrollen uit, anders meten we de positie halverwege het scrollen.
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
    const laag = page.locator('.zwevende-iconen').first();
    await laag.scrollIntoViewIfNeeded();
    const vlak = page.locator('.demo-beweging');
    const doos = (await vlak.boundingBox())!;
    await vlak.hover({ position: { x: 8, y: 8 } });
    await vlak.hover({ position: { x: doos.width - 8, y: doos.height - 8 } });
    await expect
      .poll(() => laag.evaluate((el) => getComputedStyle(el).getPropertyValue('--muis-x').trim()))
      .not.toMatch(/^(0|)$/);
  });

  test('scroll-parallax: de diepte verschuift als de laag door beeld scrolt', async ({ page }) => {
    await page.goto(PAGINA);
    const ondersteund = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
    test.skip(!ondersteund, 'geen scroll-driven animations');
    const diepte = page.locator('.zwevende-iconen .diepte').first();
    const y = () => diepte.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).f);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    const boven = await y();
    await page.locator('.demo-beweging').evaluate((el) =>
      window.scrollTo({
        top: el.getBoundingClientRect().bottom + window.scrollY - 40,
        behavior: 'instant',
      }),
    );
    await expect.poll(y).not.toBeCloseTo(boven, 0);
  });

  test('op 320 px drie iconen, zonder horizontaal scrollen', async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 320, height: 700 } });
    await page.goto(PAGINA);
    const zichtbaar = await page
      .locator('.zwevende-iconen .zweef')
      .evaluateAll((els) => els.filter((el) => getComputedStyle(el).display !== 'none').length);
    expect(zichtbaar).toBe(3);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
      ),
    ).toBe(true);
    await page.close();
  });

  test('muis verschuift een icoon echt, en het keert terug bij verlaten', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'geen muis');
    await page.goto(PAGINA);
    // Vloeiend scrollen uit, anders meten we de positie halverwege het scrollen.
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
    const vlak = page.locator('.demo-beweging');
    await vlak.scrollIntoViewIfNeeded();
    const zweef = page.locator('.zwevende-iconen .zweef').first();
    const verschuiving = () => zweef.evaluate((el) => getComputedStyle(el).translate);
    // Hover bepaalt de positie op het moment van de actie (robuust als de layout
    // onder belasting nog verschuift, bijvoorbeeld door het laden van fonts).
    await expect
      .poll(async () => {
        const doos = (await vlak.boundingBox())!;
        await vlak.hover({ position: { x: doos.width - 8, y: doos.height - 8 } });
        return verschuiving();
      })
      .not.toMatch(/^(none|0px( 0px)?)$/);
    await page.locator('h1').hover();
    await expect.poll(verschuiving).toMatch(/^(none|0px( 0px)?)$/);
  });
});
