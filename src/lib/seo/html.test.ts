import { describe, it, expect } from 'vitest';
import { leesPagina } from './html';

const PAGINA = `<!DOCTYPE html><html lang="nl-BE"><head>
<title>Diensten | Atelier Thomissen</title>
<link rel="canonical" href="https://x.be/diensten/">
<link rel="alternate" hreflang="nl-BE" href="https://x.be/diensten/">
<link rel="alternate" hreflang="en" href="https://x.be/en/services/">
<link rel="alternate" hreflang="x-default" href="https://x.be/diensten/">
<meta property="og:title" content="Diensten">
</head><body></body></html>`;

describe('leesPagina', () => {
  it('leest taal, titel, canonical en alternatieven (zonder x-default)', () => {
    expect(leesPagina(PAGINA)).toEqual({
      noindex: false,
      taal: 'nl-BE',
      titel: 'Diensten | Atelier Thomissen',
      ogTitel: 'Diensten',
      canonical: 'https://x.be/diensten/',
      alternatieven: [
        { hreflang: 'nl-BE', href: 'https://x.be/diensten/' },
        { hreflang: 'en', href: 'https://x.be/en/services/' },
      ],
    });
  });
  it('herkent noindex, ook met extra waarden', () => {
    expect(
      leesPagina(PAGINA.replace('<title>', '<meta name="robots" content="noindex, follow"><title>'))
        .noindex,
    ).toBe(true);
  });
  it('decodeert HTML-entiteiten in de titel', () => {
    expect(leesPagina('<title>A &amp; B</title>').titel).toBe('A & B');
  });
});
