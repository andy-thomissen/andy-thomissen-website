import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { FOUTPAGINAS, PAGINAS } from './paginas';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const pad of [...PAGINAS, ...FOUTPAGINAS]) {
  test(`geen WCAG 2.2 AA-overtredingen op ${pad}`, async ({ page }) => {
    // Rusttoestand meten: een reveal-animatie (#21) die bij het laden half in beeld staat,
    // is even halfdoorzichtig en zou het contrast vals laten falen. De overgang zelf is
    // gedekt in overgangen.spec.ts.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(pad);
    const resultaat = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    expect(resultaat.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}
