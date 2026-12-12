// Gedeelde bouwstenen voor merkbeelden (logoset, OG-afbeeldingen): kleuren, het
// beeldmerk als SVG-groep, tekst naar paden (Fraunces/Inter) en een houtnerfpatroon.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import opentype from 'opentype.js';

const require = createRequire(import.meta.url);

// ---------- Kleuren (OKLCH -> hex, zodat ook librsvg/sharp en oudere tools ze begrijpen) ----------
export function oklchNaarHex(l, c, hGraden) {
  const h = (hGraden * Math.PI) / 180;
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;
  const [L, M, S] = [l_ ** 3, m_ ** 3, s_ ** 3];
  const lin = [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
  return (
    '#' +
    lin
      .map((v) => {
        const x = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
        return Math.round(Math.min(1, Math.max(0, x)) * 255)
          .toString(16)
          .padStart(2, '0');
      })
      .join('')
  );
}

export const KLEUREN = {
  antraciet: oklchNaarHex(0.24, 0.01, 60),
  hout: oklchNaarHex(0.6, 0.1, 62),
  creme: oklchNaarHex(0.96, 0.015, 80),
};

// ---------- Beeldmerk (gelijk aan src/components/brand/MerkAtZwaluwstaart.astro) ----------
// Bounding box van het merk in het 100x100-raster: x 16..88, y 15..85.
export const MERK = { x: 16, y: 15, b: 72, h: 70 };
const PAD_A = 'M30 15H44L58 85H45L42.5 72H31.5L29 85H16Z M37 33L42.4 57H31.6Z';
const PAD_T = 'M48 15H88V30H75V85H62Z';

/** Beeldmerk als SVG-groep, geschaald naar hoogte `hoogte`, linksboven op (x, y). */
export function merkGroep({ x, y, hoogte, kleurA, kleurT }) {
  const s = hoogte / MERK.h;
  return `<g transform="translate(${r(x)} ${r(y)}) scale(${r(s, 5)}) translate(${-MERK.x} ${-MERK.y})"><path fill="${kleurA}" fill-rule="evenodd" d="${PAD_A}"/><path fill="${kleurT}" d="${PAD_T}"/></g>`;
}

export const r = (n, d = 2) => Number(n.toFixed(d));

// ---------- Tekst naar paden ----------
const fontPad = (pakket, bestand) => require.resolve(`${pakket}/files/${bestand}`);
const laadFont = (pakket, bestand) => {
  const b = readFileSync(fontPad(pakket, bestand));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
export const FRAUNCES = laadFont('@fontsource/fraunces', 'fraunces-latin-500-normal.woff');
export const INTER = laadFont('@fontsource/inter', 'inter-latin-500-normal.woff');

/** Tekst als pad, met optionele letterspatiëring (in em). Geeft { d, breedte }. */
export function tekstPad(font, tekst, grootte, { spatiering = 0 } = {}) {
  const schaal = grootte / font.unitsPerEm;
  let x = 0;
  const delen = [];
  const glyphs = [...tekst].map((teken) => font.charToGlyph(teken));
  glyphs.forEach((g, i) => {
    delen.push(g.getPath(x, 0, grootte).toPathData(2));
    x += g.advanceWidth * schaal;
    if (i < glyphs.length - 1) {
      x += font.getKerningValue(g, glyphs[i + 1]) * schaal + spatiering * grootte;
    }
  });
  return { d: delen.join(''), breedte: x };
}

export const NAAM = 'Atelier Thomissen';
export const ONDERTITEL = 'SCHRIJNWERK & MAATMEUBELEN';

export function svg({ breedte, hoogte, inhoud, titel = NAAM }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r(breedte)} ${r(hoogte)}" width="${r(breedte)}" height="${r(hoogte)}" role="img" aria-label="${titel}"><title>${titel}</title>${inhoud}</svg>\n`;
}

export function houtnerf(breedte, hoogte, kleur) {
  // Rustige, golvende lijnen als houtnerf over de hele achtergrond.
  let lijnen = '';
  for (let i = 0; i < 18; i++) {
    const y = (hoogte / 18) * i + 30;
    const amp = 18 + (i % 4) * 9;
    const fase = i * 37;
    let d = `M0 ${r(y)}`;
    for (let x = 0; x <= breedte; x += 160) {
      const yy = y + Math.sin((x + fase) / 240) * amp + Math.sin((x + fase * 2) / 90) * 4;
      d += ` L${x} ${r(yy)}`;
    }
    lijnen += `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="2"/>`;
  }
  return lijnen;
}
