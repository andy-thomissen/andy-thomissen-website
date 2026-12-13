import { test, expect } from '@playwright/test';

// De testbuild heeft geen sitetoken: dan laadt er geen beacon en noemt de
// privacyverklaring geen statistieken (de variant met token is unit-getest).
test.describe('statistieken zonder token', () => {
  test.skip(({ isMobile }) => isMobile, 'apparaatonafhankelijk');

  test('geen beacon, geen cookies, geen statistieken in de verklaring', async ({
    page,
    context,
  }) => {
    const verzoeken: string[] = [];
    page.on('request', (r) => verzoeken.push(r.url()));
    await page.goto('/');
    await expect(page.locator('script[data-cf-beacon]')).toHaveCount(0);
    expect(verzoeken.filter((u) => u.includes('cloudflareinsights'))).toEqual([]);
    await page.goto('/privacy/');
    await expect(page.locator('main')).not.toContainText('Web Analytics');
    expect(await context.cookies()).toEqual([]);
  });
});
