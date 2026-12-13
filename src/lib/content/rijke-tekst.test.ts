import { describe, it, expect } from 'vitest';
import { rijkeTekstHtml } from './rijke-tekst';

let teller = 0;
const span = (text: string, marks: string[] = []) => ({
  _type: 'span' as const,
  _key: text,
  text,
  marks,
});
const blok = (children: ReturnType<typeof span>[], extra: Record<string, unknown> = {}) => ({
  _type: 'block' as const,
  _key: String(++teller),
  style: 'normal' as const,
  markDefs: [] as { _type: 'link'; _key: string; href?: string }[],
  children,
  ...extra,
});

describe('rijkeTekstHtml', () => {
  it('alinea’s en koppen', () => {
    expect(rijkeTekstHtml([blok([span('Hallo')]), blok([span('Kop')], { style: 'h2' })])).toBe(
      '<p>Hallo</p><h2>Kop</h2>',
    );
  });
  it('escapet HTML in tekst', () => {
    expect(rijkeTekstHtml([blok([span('<script>&"')])])).toBe('<p>&lt;script&gt;&amp;&quot;</p>');
  });
  it('vet, cursief en citaat', () => {
    expect(
      rijkeTekstHtml([blok([span('a', ['strong']), span('b', ['em'])], { style: 'blockquote' })]),
    ).toBe('<blockquote><p><strong>a</strong><em>b</em></p></blockquote>');
  });
  it('links: alleen veilige adressen, extern met rel', () => {
    const metLink = (href: string) =>
      rijkeTekstHtml([
        blok([span('x', ['l1'])], { markDefs: [{ _type: 'link', _key: 'l1', href }] }),
      ]);
    expect(metLink('https://example.com/a?b=1&c=2')).toBe(
      '<p><a href="https://example.com/a?b=1&amp;c=2" rel="noopener">x</a></p>',
    );
    expect(metLink('/projecten/')).toBe('<p><a href="/projecten/">x</a></p>');
    expect(metLink('javascript:alert(1)')).toBe('<p>x</p>');
    expect(metLink(' JAVASCRIPT:alert(1)')).toBe('<p>x</p>');
    expect(metLink('data:text/html,<b>x</b>')).toBe('<p>x</p>');
    expect(metLink('//evil.example')).toBe('<p>x</p>');
    expect(metLink('/\\evil.example')).toBe('<p>x</p>');
    expect(metLink('https://example.com/"onmouseover="x')).toBe(
      '<p><a href="https://example.com/&quot;onmouseover=&quot;x" rel="noopener">x</a></p>',
    );
  });
  it('opeenvolgende lijstitems in één lijst', () => {
    const html = rijkeTekstHtml([
      blok([span('een')], { listItem: 'bullet', level: 1 }),
      blok([span('twee')], { listItem: 'bullet', level: 1 }),
      blok([span('drie')], { listItem: 'number', level: 1 }),
    ]);
    expect(html).toBe('<ul><li>een</li><li>twee</li></ul><ol><li>drie</li></ol>');
  });
  it('lege blokken vallen weg; niets of null geeft een lege string', () => {
    expect(rijkeTekstHtml([blok([span('  ')])])).toBe('');
    expect(rijkeTekstHtml(undefined)).toBe('');
  });
});
