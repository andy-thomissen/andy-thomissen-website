import { describe, it, expect } from 'vitest';
import Kanaallink from './Kanaallink.astro';
import { render } from '../../../tests/hulp/render';

const KANAAL = 'https://www.youtube.com/@atelier';

describe('Kanaallink (abonneerlink onder een video)', () => {
  it('met kanaal: link naar het kanaal, tekst per taal', async () => {
    const nl = await render(Kanaallink, { kanaal: KANAAL, taal: 'nl' });
    const a = nl.querySelector('a')!;
    expect(a.getAttribute('href')).toBe(KANAAL);
    expect(a.text.trim()).toBe('Abonneer u op het YouTube-kanaal');
    const en = await render(Kanaallink, { kanaal: KANAAL, taal: 'en' });
    expect(en.querySelector('a')!.text.trim()).toBe('Subscribe to the YouTube channel');
  });
  it('zonder kanaal of met een ander adres: niets', async () => {
    for (const kanaal of [null, undefined, '', 'https://example.com/kanaal']) {
      const html = await render(Kanaallink, { kanaal, taal: 'nl' });
      expect(html.querySelector('a')).toBeNull();
    }
  });
});
