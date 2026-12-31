import { describe, it, expect } from 'vitest';
import sharp from 'sharp';
import { svg } from '../../scripts/brand/merk-svg.mjs';

describe('svg()', () => {
  it('een titel met & < > " uit het CMS geeft geldige SVG', async () => {
    const beeld = svg({ breedte: 10, hoogte: 10, inhoud: '', titel: 'Trappen & "maat" <b>' });
    expect(beeld).toContain('<title>Trappen &amp; &quot;maat&quot; &lt;b&gt;</title>');
    await expect(sharp(Buffer.from(beeld)).png().toBuffer()).resolves.toBeDefined();
  });
});
