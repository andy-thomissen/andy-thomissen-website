import { test, expect } from '@playwright/test';

test.describe('overgangen en scroll-animaties', () => {
  test('cross-document View Transitions staan aan, kop en voet blijven staan', async ({ page }) => {
    await page.goto('/styleguide/');
    const regel = await page.evaluate(() =>
      [...document.styleSheets].some((blad) => {
        try {
          return [...blad.cssRules].some((r) => r.cssText.includes('@view-transition'));
        } catch {
          return false;
        }
      }),
    );
    const ondersteund = await page.evaluate(() => 'CSSViewTransitionRule' in window);
    test.skip(!ondersteund, 'browser kent cross-document View Transitions niet');
    expect(regel).toBe(true);
    expect(
      await page.locator('header.kop').evaluate((el) => getComputedStyle(el).viewTransitionName),
    ).toBe('kop');
    expect(
      await page.locator('footer.voet').evaluate((el) => getComputedStyle(el).viewTransitionName),
    ).toBe('voet');
  });

  test('reveal: een sectie onder de vouw komt pas in beeld bij scrollen', async ({ page }) => {
    await page.goto('/styleguide/');
    const ondersteund = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
    test.skip(!ondersteund, 'geen scroll-driven animations: alles is meteen zichtbaar');
    const sectie = page.locator('.onthul').last();
    const dekking = () => sectie.evaluate((el) => Number(getComputedStyle(el).opacity));
    // De scroll-tijdlijn is pas actief nadat de browser een beeld heeft getekend.
    await page.evaluate(
      () => new Promise((klaar) => requestAnimationFrame(() => requestAnimationFrame(klaar))),
    );
    await expect.poll(dekking).toBeLessThan(0.5);
    await sectie.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect.poll(dekking).toBe(1);
  });

  test('reduced motion: geen reveal, alles meteen zichtbaar', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/styleguide/');
    const dekkingen = await page
      .locator('.onthul')
      .evaluateAll((els) => els.map((el) => Number(getComputedStyle(el).opacity)));
    expect(dekkingen.length).toBeGreaterThan(0);
    expect(dekkingen.every((d) => d === 1)).toBe(true);
    await context.close();
  });

  test('wat bij laden volledig in beeld staat, is meteen volledig zichtbaar', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 4000 });
    await page.goto('/styleguide/');
    const zichtbaar = await page.locator('.onthul').evaluateAll((els) =>
      els
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.top >= 0 && r.bottom <= window.innerHeight;
        })
        .map((el) => Number(getComputedStyle(el).opacity)),
    );
    expect(zichtbaar.length).toBeGreaterThan(0);
    expect(zichtbaar.every((d) => d > 0.99)).toBe(true);
  });

  test('View Transitions alleen zonder verzoek om minder beweging', async ({ page }) => {
    await page.goto('/styleguide/');
    const voorwaarden = await page.evaluate(() =>
      [...document.styleSheets].flatMap((blad) => {
        try {
          return [...blad.cssRules]
            .filter((r) => r instanceof CSSMediaRule && r.cssText.includes('@view-transition'))
            .map((r) => (r as CSSMediaRule).conditionText);
        } catch {
          return [];
        }
      }),
    );
    test.skip(
      voorwaarden.length === 0 && !(await page.evaluate(() => 'CSSViewTransitionRule' in window)),
      'niet ondersteund',
    );
    expect(voorwaarden).toEqual([expect.stringContaining('prefers-reduced-motion: no-preference')]);
  });

  test('een hoge sectie is volledig zichtbaar zodra de bovenkant halverwege het scherm staat', async ({
    browser,
  }) => {
    const page = await browser.newPage({ viewport: { width: 390, height: 700 } });
    await page.goto('/');
    const ondersteund = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
    test.skip(!ondersteund, 'geen scroll-driven animations');
    const sectie = page.locator('section:has(#diensten)');
    expect((await sectie.boundingBox())!.height).toBeGreaterThan(700);
    // Bovenkant van de sectie halverwege het scherm: de lezer is al aan het lezen.
    await sectie.evaluate((el) =>
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2,
        behavior: 'instant',
      }),
    );
    await expect.poll(() => sectie.evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);
    await page.close();
  });
});
