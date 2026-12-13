import { test, expect } from '@playwright/test';

test.describe('llms.txt en robots.txt', () => {
  test.skip(({ isMobile }) => isMobile, 'apparaatonafhankelijk');

  test('robots.txt laat AI-crawlers expliciet toe', async ({ request }) => {
    const tekst = await (await request.get('/robots.txt')).text();
    for (const bot of [
      'GPTBot',
      'OAI-SearchBot',
      'ClaudeBot',
      'PerplexityBot',
      'Google-Extended',
    ]) {
      expect(tekst).toContain(`User-agent: ${bot}
Allow: /`);
    }
    expect(tekst).not.toMatch(/Disallow: \/\s*$/m);
  });

  for (const pad of ['/llms.txt', '/llms-full.txt']) {
    test(`${pad}: platte tekst met de bedrijfsgegevens en zonder voorbeeldinhoud`, async ({
      request,
    }) => {
      const antwoord = await request.get(pad);
      expect(antwoord.status()).toBe(200);
      expect(antwoord.headers()['content-type']).toContain('text/plain');
      const tekst = await antwoord.text();
      expect(tekst.startsWith('# Atelier Thomissen')).toBe(true);
      expect(tekst).toContain('Kiezelweg 216');
      expect(tekst).not.toContain('Voorbeeld');
    });
  }
});
