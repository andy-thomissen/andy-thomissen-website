import { test, expect } from '@playwright/test';

test.describe('scrollervaring', () => {
  test('native smooth scroll en een scrollbar in de huisstijl', async ({ page }) => {
    await page.goto('/styleguide/');
    const stijl = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      return { gedrag: cs.scrollBehavior, kleur: cs.scrollbarColor };
    });
    expect(stijl.gedrag).toBe('smooth');
    const ondersteund = await page.evaluate(() => CSS.supports('scrollbar-color: red blue'));
    test.skip(!ondersteund, 'browser kent scrollbar-color niet');
    // Twee kleuren (duim en baan), niet de standaardwaarde.
    expect(stijl.kleur).toMatch(/^(rgb|oklch|color)\(.+\) (rgb|oklch|color)\(.+\)$/);
  });

  test('scrollvoortgang is decoratief en groeit mee met scrollen', async ({
    page,
    browserName,
  }) => {
    await page.goto('/styleguide/');
    const balk = page.locator('.scrollvoortgang');
    await expect(balk).toHaveAttribute('aria-hidden', 'true');
    const ondersteund = await page.evaluate(() => CSS.supports('animation-timeline: scroll()'));
    test.skip(
      !ondersteund,
      `${browserName} kent geen scroll-driven animations (balk blijft verborgen)`,
    );
    const schaal = () => balk.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
    expect(await schaal()).toBeLessThan(0.05);
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }),
    );
    await expect.poll(schaal).toBeGreaterThan(0.95);
  });

  test('zonder ondersteuning of met reduced motion geen balk', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/styleguide/');
    await expect(page.locator('.scrollvoortgang')).toBeHidden();
    const gedrag = await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    );
    expect(gedrag).toBe('auto');
    await context.close();
  });

  test('ankers werken nog: de focus gaat naar het doel via de skiplink', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'toetsenbordtest');
    await page.goto('/styleguide/');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page.locator('#inhoud')).toBeFocused();
  });
});
