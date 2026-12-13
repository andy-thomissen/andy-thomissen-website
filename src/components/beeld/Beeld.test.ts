import { describe, it, expect, beforeAll } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import Beeld from './Beeld.astro';

const beeld = {
  asset: {
    _id: 'image-abc123-1600x1200-jpg',
    metadata: { lqip: 'data:image/jpeg;base64,AAA', dimensions: { width: 1600, height: 1200 } },
  },
  hotspot: { x: 0.3, y: 0.6, width: 0.5, height: 0.5 },
  crop: null,
};

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

const render = (props: Record<string, unknown>) =>
  container.renderToString(Beeld, { props: { alt: 'Eiken tafel', sizes: '100vw', ...props } });

/** Attributen van de eerste <img> in de HTML (zonder DOM: Vitest draait in Node). */
function img(html: string) {
  const tag = /<img\s([^>]*)>/.exec(html)?.[1];
  if (tag === undefined) return null;
  const attrs = new Map<string, string>();
  for (const [, naam, waarde] of tag.matchAll(/([\w-]+)(?:="([^"]*)")?/g)) {
    attrs.set(naam!, (waarde ?? '').replaceAll('&quot;', '"').replaceAll('&amp;', '&'));
  }
  return {
    getAttribute: (naam: string) => attrs.get(naam) ?? null,
    hasAttribute: (naam: string) => attrs.has(naam),
  };
}

describe('Beeld', () => {
  it('rendert een responsive img met srcset, sizes en vaste afmetingen', async () => {
    const el = img(await render({ beeld, sizes: '(min-width: 60rem) 50vw, 100vw' }))!;
    expect(el.getAttribute('srcset')).toContain('1600w');
    expect(el.getAttribute('srcset')).toContain('auto=format');
    expect(el.getAttribute('sizes')).toBe('(min-width: 60rem) 50vw, 100vw');
    expect(el.getAttribute('width')).toBe('1600');
    expect(el.getAttribute('height')).toBe('1200');
    expect(el.getAttribute('alt')).toBe('Eiken tafel');
  });

  it('laadt standaard lui', async () => {
    const el = img(await render({ beeld }))!;
    expect(el.getAttribute('loading')).toBe('lazy');
    expect(el.getAttribute('decoding')).toBe('async');
    expect(el.hasAttribute('fetchpriority')).toBe(false);
  });

  it('hoofdbeeld met prioriteit laadt meteen', async () => {
    const el = img(await render({ beeld, prioriteit: true }))!;
    expect(el.getAttribute('loading')).toBe('eager');
    expect(el.getAttribute('fetchpriority')).toBe('high');
  });

  it('focuspunt en LQIP als stijl', async () => {
    const stijl = img(await render({ beeld }))!.getAttribute('style') ?? '';
    expect(stijl).toContain('--beeld-positie: 30% 60%');
    expect(stijl).toContain('--beeld-lqip: url("data:image/jpeg;base64,AAA")');
  });

  it('lege alt voor decoratieve beelden blijft een leeg alt-attribuut', async () => {
    expect(img(await render({ beeld, alt: '' }))!.getAttribute('alt')).toBe('');
  });

  it('rendert niets zonder bruikbaar beeld', async () => {
    expect(img(await render({ beeld: { asset: null } }))).toBeNull();
  });
});
