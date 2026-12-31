// Gedeelde bouwstenen voor merkbeelden (logoset, OG-afbeeldingen): kleuren, het
// beeldmerk als SVG-groep, tekst naar paden (Fraunces/Inter) en een houtnerfpatroon.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const require = createRequire(import.meta.url);

export const r = (n, d = 2) => Number(n.toFixed(d));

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

// ---------- Beeldmerk: houtschaaf in een groene cirkel met gouden ringen (#98) ----------
// De schaaf is vrijgezet uit het aangeleverde visitekaartje (schaaf.png, transparant). De
// cirkel en de ringen zijn nagetekend, zodat ze op elk formaat scherp zijn. Raster 100x100.
export const EMBLEEM = { groen: '#03200b', goud: '#e29a10', glans: '#f8d888' };
const SCHAAF_BESTAND = fileURLToPath(new URL('./schaaf.png', import.meta.url));
const SCHAAF = { x: 8.698, y: 19.506, b: 85.692, h: 63.304 };
const base64 = (buffer) => `data:image/png;base64,${buffer.toString('base64')}`;
const schaafGroot = base64(readFileSync(SCHAAF_BESTAND));
const ring = (straal, dikte) => {
  const lijn = (r_, b, kleur) =>
    `<circle cx="50" cy="50" r="${r(r_)}" fill="none" stroke="${kleur}" stroke-width="${b}"/>`;
  return (
    lijn(straal, dikte, EMBLEEM.goud) +
    lijn(straal + dikte / 2 - 0.17, 0.34, EMBLEEM.glans) +
    lijn(straal - dikte / 2 + 0.17, 0.34, EMBLEEM.glans)
  );
};

// Eenkleurige versie met dezelfde contouren: knop, handvat, beitel, klep en zool.
const MONO = [
  'M18.35 73.06C15.94 72.10 15.45 71.13 16.42 68.72C17.87 65.83 17.38 63.90 15.94 61.48C13.04 57.14 14.01 50.19 21.24 50.19C28.48 50.19 29.45 57.14 26.55 61.48C25.10 63.90 24.91 65.83 26.26 68.72C27.52 71.13 27.03 72.10 24.62 73.06C22.69 73.55 20.28 73.55 18.35 73.06Z',
  'M66.12 59.07C64.67 58.11 65.63 56.66 67.56 56.18C73.35 54.25 75.77 52.32 73.84 46.53C71.91 41.70 69.98 38.81 70.27 36.88C71.91 32.05 76.25 28.19 80.11 26.84C83.00 26.07 86.38 26.07 86.19 28.00C85.90 30.12 81.07 32.05 80.69 35.91C80.40 40.74 84.93 46.53 84.93 52.32C84.93 55.21 84.45 56.66 83.00 57.33C77.21 59.07 71.42 61.00 66.12 59.07Z',
  'M71.62 22.11L76.54 24.14L75.77 27.71L61.77 47.49L52.61 57.14L50.97 56.95L59.65 41.70L60.33 38.32L59.07 34.46Z',
  'M35.72 59.07C37.65 53.28 42.47 49.42 46.33 46.04C50.19 42.67 51.16 38.81 52.61 35.43C55.98 32.05 58.88 30.12 63.51 30.89C60.81 32.05 58.88 33.50 59.36 36.39C60.33 38.81 56.95 41.70 54.05 45.08C51.64 49.42 51.64 55.21 48.75 59.07C46.33 61.48 43.92 62.93 41.51 65.05C39.10 63.41 37.17 61.48 35.72 59.07Z',
  'M11.40 68.72C11.40 66.79 13.04 66.02 16.61 65.63C15.45 67.76 13.52 71.13 15.94 73.35C18.35 74.99 25.59 74.51 27.52 73.06C28.96 70.17 28.00 67.76 27.61 66.02C31.86 64.38 33.31 62.93 34.75 61.19C37.17 63.90 39.58 65.63 41.51 66.79C45.37 63.90 48.26 60.04 52.61 58.88C57.91 58.11 61.77 58.11 65.63 60.23C71.42 62.16 80.11 60.04 86.86 56.37C89.76 57.14 91.69 58.11 91.69 59.55C91.88 60.81 91.21 61.39 89.76 61.77C67.56 67.95 43.44 74.70 22.21 80.11C20.47 80.30 19.80 79.82 18.83 78.37C15.94 74.99 13.52 72.10 11.40 68.72Z',
];

// Kleuren van knop, handvat, beitel, klep en zool in het vereenvoudigde icoon.
const ICOON_KLEUREN = ['#d9772b', '#d9772b', '#e6ebee', '#e8c15a', '#b9b3a8'];

/** Vereenvoudigd, vlak gekleurd beeldmerk voor iconen: ook op 16 px een schaaf. */
export function icoonGroep({ x, y, hoogte }) {
  const inhoud =
    `<circle cx="50" cy="50" r="47" fill="${EMBLEEM.groen}" stroke="${EMBLEEM.goud}" stroke-width="6"/>` +
    MONO.map((d, i) => `<path fill="${ICOON_KLEUREN[i]}" d="${d}"/>`).join('');
  return `<g transform="translate(${r(x)} ${r(y)}) scale(${r(hoogte / 100, 5)})">${inhoud}</g>`;
}

/**
 * Beeldmerk als SVG-groep van `hoogte` x `hoogte`, linksboven op (x, y). Met `kleur` de
 * eenkleurige versie.
 */
export function merkGroep({ x, y, hoogte, kleur }) {
  // xlink:href: ook oudere ontwerp- en kantoorprogramma's kennen dat (href alleen niet).
  const inhoud = kleur
    ? `<circle cx="50" cy="50" r="48.6" fill="none" stroke="${kleur}" stroke-width="2.4"/>` +
      `<circle cx="50" cy="50" r="45.3" fill="none" stroke="${kleur}" stroke-width="1.2"/>` +
      `<g fill="${kleur}">${MONO.map((d) => `<path d="${d}"/>`).join('')}</g>`
    : `<circle cx="50" cy="50" r="49.9" fill="${EMBLEEM.groen}"/>${ring(48.9, 2)}${ring(46, 1.8)}` +
      `<image xlink:href="${schaafGroot}" x="${SCHAAF.x}" y="${SCHAAF.y}" width="${SCHAAF.b}" height="${SCHAAF.h}"/>`;
  return `<g transform="translate(${r(x)} ${r(y)}) scale(${r(hoogte / 100, 5)})">${inhoud}</g>`;
}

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

/** Titels komen uit het CMS: een & of aanhalingsteken maakt de SVG anders ongeldig. */
const xml = (tekst) =>
  tekst.replace(/[&<>"]/g, (t) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[t]);

export function svg({ breedte, hoogte, inhoud, titel = NAAM }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${r(breedte)} ${r(hoogte)}" width="${r(breedte)}" height="${r(hoogte)}" role="img" aria-label="${xml(titel)}"><title>${xml(titel)}</title>${inhoud}</svg>\n`;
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
