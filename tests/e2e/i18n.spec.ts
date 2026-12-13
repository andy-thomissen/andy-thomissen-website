import { test, expect } from '@playwright/test';

import { SITE_URL as SITE } from '../../src/lib/site';

test.describe('tweetaligheid en basislayout', () => {
  test('NL-home: taal, canonical en hreflang', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'nl-BE');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/`);
    await expect(page.locator('link[rel="alternate"][hreflang="nl-BE"]')).toHaveAttribute(
      'href',
      `${SITE}/`,
    );
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      'href',
      `${SITE}/en/`,
    );
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
      'href',
      `${SITE}/`,
    );
  });

  test('EN-home: taal, canonical en Engelse teksten', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/en/`);
    await expect(page.getByText('Joinery & bespoke furniture').first()).toBeVisible();
  });

  test('taalwisselaar gaat naar de vertaalde pagina en terug', async ({ page }) => {
    // Op smalle schermen zit de taalwisselaar in het menu.
    const openMenu = async () => {
      const knop = page.locator('.menuknop');
      if (await knop.isVisible()) await knop.click();
    };
    await page.goto('/');
    await openMenu();
    await page.getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL(/\/en\/$/);
    await openMenu();
    await page.getByRole('link', { name: 'Nederlands' }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('zonder vertaling geen link naar de andere taal en geen EN-hreflang', async ({ page }) => {
    await page.goto('/brand/');
    await expect(page.getByRole('link', { name: 'English' })).toHaveCount(0);
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(0);
  });

  test('skip-link is het eerste focusbare element en springt naar de inhoud', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'toetsenbord');
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Naar de inhoud' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await expect(skip).toHaveAttribute('href', '#inhoud');
    await expect(page.locator('main#inhoud')).toHaveCount(1);
  });

  test('footer toont naam en adres', async ({ page }) => {
    await page.goto('/');
    const voet = page.locator('footer');
    await expect(voet).toContainText('Atelier Thomissen');
    await expect(voet).toContainText('Kiezelweg 216');
  });
});

test.describe('404 per taal', () => {
  test('NL', async ({ page }) => {
    const antwoord = await page.goto('/bestaat-niet/');
    expect(antwoord?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', 'nl-BE');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pagina niet gevonden');
    // Geen canonical of hreflang: die zouden naar /404/ wijzen, dat met status 200 antwoordt.
    await expect(page.locator('link[rel="canonical"], link[rel="alternate"]')).toHaveCount(0);
  });
  test('EN', async ({ page }) => {
    const antwoord = await page.goto('/en/does-not-exist/');
    expect(antwoord?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
    await expect(page.locator('link[rel="canonical"], link[rel="alternate"]')).toHaveCount(0);
  });
});
