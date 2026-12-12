import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const PUBLIC = join(process.cwd(), 'public');
const lees = (pad: string) => readFileSync(join(PUBLIC, pad));

function pngAfmeting(pad: string): [number, number] {
  const b = lees(pad);
  expect(b.subarray(1, 4).toString('ascii'), `${pad} is geen PNG`).toBe('PNG');
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

const SVGS = [
  'brand/logo/beeldmerk.svg',
  'brand/logo/beeldmerk-mono-donker.svg',
  'brand/logo/beeldmerk-mono-licht.svg',
  'brand/logo/beeldmerk-kader.svg',
  'brand/logo/logo-horizontaal.svg',
  'brand/logo/logo-horizontaal-licht.svg',
  'brand/logo/logo-gestapeld.svg',
  'favicon.svg',
];

const PNGS: Record<string, [number, number]> = {
  'apple-touch-icon.png': [180, 180],
  'icon-192.png': [192, 192],
  'icon-512.png': [512, 512],
  'icon-maskable-512.png': [512, 512],
  'brand/youtube/profiel-800.png': [800, 800],
  'brand/youtube/banner-2560x1440.png': [2560, 1440],
};

describe('logoset', () => {
  it.each(SVGS)('%s bestaat, heeft een viewBox en geen <text> (letters zijn paden)', (pad) => {
    expect(existsSync(join(PUBLIC, pad)), `${pad} ontbreekt`).toBe(true);
    const svg = lees(pad).toString('utf-8');
    expect(svg).toMatch(/viewBox="[\d.\s-]+"/);
    expect(svg).not.toMatch(/<text[\s>]/);
    expect(svg).toMatch(/<title[^>]*>Atelier Thomissen/);
  });

  it.each(Object.entries(PNGS))('%s heeft de juiste afmeting', (pad, verwacht) => {
    expect(pngAfmeting(pad)).toEqual(verwacht);
  });

  it('favicon.ico bevat 16, 32 en 48 px', () => {
    const b = lees('favicon.ico');
    expect(b.readUInt16LE(0)).toBe(0);
    expect(b.readUInt16LE(2)).toBe(1);
    const aantal = b.readUInt16LE(4);
    const maten = Array.from({ length: aantal }, (_, i) => b.readUInt8(6 + i * 16));
    expect(maten).toEqual([16, 32, 48]);
  });

  it('site.webmanifest noemt de merknaam en de iconen', () => {
    const m = JSON.parse(lees('site.webmanifest').toString('utf-8'));
    expect(m.name).toBe('Atelier Thomissen');
    const bronnen = m.icons.map((i: { src: string }) => i.src);
    expect(bronnen).toEqual(
      expect.arrayContaining(['/icon-192.png', '/icon-512.png', '/icon-maskable-512.png']),
    );
  });

  it('apple-touch-icon is volledig dekkend (iOS kleurt transparantie zwart)', async () => {
    const { data, info } = await sharp(join(PUBLIC, 'apple-touch-icon.png'))
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const alfa = (x: number, y: number) => data[(y * info.width + x) * info.channels + 3];
    expect([alfa(0, 0), alfa(info.width - 1, 0), alfa(0, info.height - 1)]).toEqual([
      255, 255, 255,
    ]);
  });

  it('logobestanden gebruiken exact de paden van het beeldmerkcomponent', () => {
    const component = readFileSync(
      join(process.cwd(), 'src/components/brand/MerkAtZwaluwstaart.astro'),
      'utf-8',
    );
    const paden = [...component.matchAll(/d="([^"]+)"/g)].map((m) => m[1]);
    expect(paden).toHaveLength(2);
    for (const bestand of [
      'brand/logo/beeldmerk.svg',
      'favicon.svg',
      'brand/logo/logo-horizontaal.svg',
    ]) {
      const svg = lees(bestand).toString('utf-8');
      for (const d of paden) expect(svg, `${bestand} wijkt af van het component`).toContain(d);
    }
  });

  it('SVG-bestanden gebruiken aria-label in plaats van een gedeelde id', () => {
    for (const pad of SVGS) {
      const svg = lees(pad).toString('utf-8');
      expect(svg).toMatch(/aria-label="Atelier Thomissen"/);
      expect(svg).not.toMatch(/\sid="/);
    }
  });
});
