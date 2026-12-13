import { test, expect } from '@playwright/test';

test.describe('video-facade', () => {
  test.beforeEach(async ({ page }) => {
    // Geen echte netwerkverzoeken naar YouTube in tests.
    await page.route(/youtube|ytimg|googlevideo/, (route) => route.abort());
  });

  test('vóór de klik geen enkel verzoek naar YouTube of Google', async ({ page }) => {
    const extern: string[] = [];
    page.on('request', (r) => {
      if (/youtube|ytimg|google/.test(r.url())) extern.push(r.url());
    });
    await page.goto('/styleguide/');
    await page.locator('[data-video]').first().scrollIntoViewIfNeeded();
    await page.waitForLoadState('networkidle');
    expect(extern).toEqual([]);
    const cookies = await page.context().cookies();
    expect(cookies.filter((c) => /youtube|google/.test(c.domain))).toEqual([]);
  });

  test('klik laadt de speler van youtube-nocookie.com en zet de focus erop', async ({ page }) => {
    await page.goto('/styleguide/');
    const video = page.locator('[data-video]').first();
    await video.getByRole('link', { name: /^Video afspelen:/ }).click();
    const iframe = video.locator('iframe');
    await expect(iframe).toHaveAttribute(
      'src',
      /^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}\?autoplay=1/,
    );
    await expect(iframe).toHaveAttribute('title', /.+/);
    await expect(iframe).toHaveAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    await expect(iframe).toHaveAttribute('allow', /autoplay/);
    await expect(iframe).toBeFocused();
  });

  test('met het toetsenbord te bedienen', async ({ page, isMobile }) => {
    test.skip(isMobile, 'toetsenbordtest');
    await page.goto('/styleguide/');
    const knop = page.locator('[data-video] .video-knop').first();
    await knop.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-video] iframe').first()).toBeVisible();
  });
});
