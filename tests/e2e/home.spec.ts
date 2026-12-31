import { test, expect } from '@playwright/test';

for (const [taal, pad, cta] of [
  ['nl', '/', 'Laat iets op maat maken'],
  ['en', '/en/', 'Request a bespoke piece'],
] as const) {
  test.describe(`home (${taal})`, () => {
    test('hero met één h1, merk en aanvraagknop', async ({ page }) => {
      await page.goto(pad);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('.hero .zwevende-iconen')).toHaveAttribute('aria-hidden', 'true');
      await expect(page.locator('.hero').getByRole('link', { name: cta })).toBeVisible();
    });

    test('diensten, projecten, werkwijze en CTA', async ({ page }) => {
      await page.goto(pad);
      for (const id of ['diensten', 'projecten', 'werkwijze', 'cta-titel']) {
        await expect(page.locator(`#${id}`)).toHaveCount(1);
      }
      expect(await page.locator('section:has(#diensten) .kaart').count()).toBeGreaterThan(0);
      expect(
        await page
          .locator('#projecten')
          .locator('xpath=ancestor::section')
          .locator('.kaart')
          .count(),
      ).toBeLessThanOrEqual(3);
    });

    test('geen reviewsectie zonder echte reviews', async ({ page }) => {
      await page.goto(pad);
      const reviews = page.locator('.review');
      if ((await reviews.count()) === 0) await expect(page.locator('#reviews')).toHaveCount(0);
    });

    test('geen algemene melding "in opbouw" bij gepubliceerde inhoud', async ({ page }) => {
      await page.goto(pad);
      await expect(page.locator('.in-opbouw')).toHaveCount(0);
    });
  });
}

// Het grote logo laadt direct waar het zichtbaar is, en nooit waar het verborgen is.
for (const [breedte, verwacht] of [
  [1280, 1],
  [960, 1],
  [959, 0],
  [390, 0],
] as const) {
  test(`groot logo op ${breedte}px: ${verwacht ? 'direct geladen' : 'niet opgehaald'}`, async ({
    page,
  }, testInfo) => {
    // Eén keer per browsermotor: Chromium (desktop) en WebKit (iPhone).
    test.skip(!['desktop', 'mobiel-iphone'].includes(testInfo.project.name), 'zelfde motor');
    await page.setViewportSize({ width: breedte, height: 800 });
    let opgehaald = 0;
    page.on('request', (r) => {
      if (r.url().includes('beeldmerk-640')) opgehaald++;
    });
    // `load` wacht op alle beelden die niet lazy zijn.
    await page.goto('/', { waitUntil: 'load' });
    expect(opgehaald).toBe(verwacht);
    const merk = page.locator('.hero-merk img');
    if (verwacht) {
      expect(await merk.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(640);
      await expect(merk).toBeVisible();
      await expect(merk).not.toHaveAttribute('loading', 'lazy');
    } else {
      await expect(merk).toBeHidden();
    }
  });
}

test.describe('hoofdmenu', () => {
  test('breed: menu staat in de kop', async ({ page, isMobile }) => {
    test.skip(isMobile, 'breed scherm');
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await expect(
      page.getByRole('navigation', { name: 'Hoofdmenu' }).getByRole('link', { name: 'Projecten' }),
    ).toBeVisible();
    await expect(page.locator('.menuknop')).toBeHidden();
  });

  test('smal: menuknop opent en sluit het menu (popover, zonder JavaScript)', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 800 },
      javaScriptEnabled: false,
    });
    const page = await context.newPage();
    await page.goto('/');
    const menu = page.getByRole('navigation', { name: 'Hoofdmenu' });
    await expect(menu).toBeHidden();
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await expect(menu.getByRole('link', { name: 'Diensten' })).toBeVisible();
    await page.getByRole('button', { name: 'Menu sluiten' }).click();
    await expect(menu).toBeHidden();
    await context.close();
  });

  test('huidige pagina gemarkeerd', async ({ page }) => {
    await page.goto('/styleguide/');
    // Geen menu-item voor de styleguide, dus niets gemarkeerd in het hoofdmenu.
    await expect(page.locator('.hoofdmenu [aria-current="page"]')).toHaveCount(0);
  });

  test('open menu sluit vanzelf als het scherm breed wordt (tablet kantelen)', async ({
    browser,
  }) => {
    const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    expect(await page.locator('#hoofdmenu').evaluate((el) => el.matches(':popover-open'))).toBe(
      true,
    );
    await page.setViewportSize({ width: 1180, height: 820 });
    await expect
      .poll(() => page.locator('#hoofdmenu').evaluate((el) => el.matches(':popover-open')))
      .toBe(false);
    await expect(
      page.getByRole('navigation', { name: 'Hoofdmenu' }).getByRole('link', { name: 'Projecten' }),
    ).toBeVisible();
    await page.close();
  });

  for (const [pad, breedte] of [
    ['/', 1180],
    ['/en/', 1280],
    ['/en/', 1180],
  ] as const) {
    test(`kop op ${breedte} px (${pad}) blijft op één regel`, async ({ browser }) => {
      const page = await browser.newPage({ viewport: { width: breedte, height: 800 } });
      await page.goto(pad);
      const hoogten = await page
        .locator('.hoofdmenu a, .kop .aanvraag')
        .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
      const regel = Math.min(...hoogten);
      expect(Math.max(...hoogten)).toBeLessThan(regel * 1.5);
      const kop = (await page.locator('header.kop').boundingBox())!;
      expect(kop.height).toBeLessThan(110);
      await page.close();
    });
  }
});
