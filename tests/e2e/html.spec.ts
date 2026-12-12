import { test, expect } from '@playwright/test';
import { PAGINAS } from './paginas';

test.describe('HTML-kwaliteit', () => {
  test.skip(({ isMobile }) => isMobile, 'HTML is apparaatonafhankelijk');

  for (const pad of PAGINAS) {
    test(`${pad}: geen woorden die aan een inline-element vastplakken`, async ({ request }) => {
      const antwoord = await request.get(pad);
      expect(antwoord.status()).toBe(200);
      // Scripts, stijlen en inline SVG niet meetellen: daar gelden andere regels.
      const html = (await antwoord.text()).replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, '');
      // Een letter direct gevolgd door <strong>, <em>, <a> of <code> betekent dat een spatie
      // is weggevallen (bijvoorbeeld door een regelafbreking vóór het element).
      const plakkers = [...html.matchAll(/\p{L}<(strong|em|a|code)[\s>]/gu)].map((m) =>
        html.slice(Math.max(0, m.index! - 25), m.index! + 20),
      );
      expect(plakkers).toEqual([]);
    });
  }
});
