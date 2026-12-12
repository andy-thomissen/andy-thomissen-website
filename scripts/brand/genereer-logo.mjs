// Genereert de volledige logoset van Atelier Thomissen (concept 4: AT-zwaluwstaart).
// Letters worden met opentype.js omgezet naar paden, zodat de SVG's zonder fonts werken.
// PNG's en de favicon worden met sharp gerasterd.
//
// Gebruik: pnpm brand:genereer
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import opentype from 'opentype.js';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const PUBLIC = join(ROOT, 'public');

// ---------- Kleuren (OKLCH -> hex, zodat ook librsvg/sharp en oudere tools ze begrijpen) ----------
function oklchNaarHex(l, c, hGraden) {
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
const MERK = { x: 16, y: 15, b: 72, h: 70 };
const PAD_A = 'M30 15H44L58 85H45L42.5 72H31.5L29 85H16Z M37 33L42.4 57H31.6Z';
const PAD_T = 'M48 15H88V30H75V85H62Z';

/** Beeldmerk als SVG-groep, geschaald naar hoogte `hoogte`, linksboven op (x, y). */
function merkGroep({ x, y, hoogte, kleurA, kleurT }) {
  const s = hoogte / MERK.h;
  return `<g transform="translate(${r(x)} ${r(y)}) scale(${r(s, 5)}) translate(${-MERK.x} ${-MERK.y})"><path fill="${kleurA}" fill-rule="evenodd" d="${PAD_A}"/><path fill="${kleurT}" d="${PAD_T}"/></g>`;
}

const r = (n, d = 2) => Number(n.toFixed(d));

// ---------- Tekst naar paden ----------
const fontPad = (pakket, bestand) => require.resolve(`${pakket}/files/${bestand}`);
const laadFont = (pakket, bestand) => {
  const b = readFileSync(fontPad(pakket, bestand));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const FRAUNCES = laadFont('@fontsource/fraunces', 'fraunces-latin-500-normal.woff');
const INTER = laadFont('@fontsource/inter', 'inter-latin-500-normal.woff');

/** Tekst als pad, met optionele letterspatiëring (in em). Geeft { d, breedte }. */
function tekstPad(font, tekst, grootte, { spatiering = 0 } = {}) {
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

const NAAM = 'Atelier Thomissen';
const ONDERTITEL = 'SCHRIJNWERK & MAATMEUBELEN';

function svg({ breedte, hoogte, inhoud, titel = NAAM }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r(breedte)} ${r(hoogte)}" width="${r(breedte)}" height="${r(hoogte)}" role="img" aria-label="${titel}"><title>${titel}</title>${inhoud}</svg>\n`;
}

// ---------- Logo's ----------
function beeldmerk({ kleurA, kleurT, kader = false, kaderKleur = kleurA, achtergrond }) {
  const grootte = 100;
  const pad = kader ? 22 : 8;
  const h = grootte - pad * 2;
  const b = (h * MERK.b) / MERK.h;
  let inhoud = '';
  if (achtergrond) inhoud += `<rect width="100" height="100" rx="22" fill="${achtergrond}"/>`;
  if (kader) {
    inhoud += `<rect x="4" y="4" width="92" height="92" rx="14" fill="none" stroke="${kaderKleur}" stroke-width="4"/>`;
  }
  inhoud += merkGroep({ x: (grootte - b) / 2, y: pad, hoogte: h, kleurA, kleurT });
  return svg({ breedte: grootte, hoogte: grootte, inhoud });
}

function logoHorizontaal({ kleurA, kleurT, kleurTekst, kleurOndertitel }) {
  const merkH = 80;
  const merkB = (merkH * MERK.b) / MERK.h;
  const naam = tekstPad(FRAUNCES, NAAM, 52, { spatiering: -0.005 });
  const onder = tekstPad(INTER, ONDERTITEL, 13.5, { spatiering: 0.2 });
  const tekstX = merkB + 26;
  const breedte = tekstX + Math.max(naam.breedte, onder.breedte);
  const inhoud =
    merkGroep({ x: 0, y: 0, hoogte: merkH, kleurA, kleurT }) +
    `<path fill="${kleurTekst}" transform="translate(${r(tekstX)} 47)" d="${naam.d}"/>` +
    `<path fill="${kleurOndertitel}" transform="translate(${r(tekstX + 2)} 76)" d="${onder.d}"/>`;
  return svg({ breedte, hoogte: merkH, inhoud });
}

function logoGestapeld({ kleurA, kleurT, kleurTekst, kleurOndertitel }) {
  const merkH = 110;
  const merkB = (merkH * MERK.b) / MERK.h;
  const naam = tekstPad(FRAUNCES, NAAM, 54, { spatiering: -0.005 });
  const onder = tekstPad(INTER, ONDERTITEL, 14, { spatiering: 0.2 });
  const breedte = Math.max(naam.breedte, onder.breedte, merkB);
  const inhoud =
    merkGroep({ x: (breedte - merkB) / 2, y: 0, hoogte: merkH, kleurA, kleurT }) +
    `<path fill="${kleurTekst}" transform="translate(${r((breedte - naam.breedte) / 2)} ${merkH + 62})" d="${naam.d}"/>` +
    `<path fill="${kleurOndertitel}" transform="translate(${r((breedte - onder.breedte) / 2)} ${merkH + 96})" d="${onder.d}"/>`;
  return svg({ breedte, hoogte: merkH + 102, inhoud });
}

// ---------- YouTube ----------
function houtnerf(breedte, hoogte, kleur) {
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

function youtubeBanner() {
  const B = 2560;
  const H = 1440;
  // Veilige zone (zichtbaar op alle apparaten): 1546 x 423, gecentreerd.
  const merkH = 230;
  const merkB = (merkH * MERK.b) / MERK.h;
  const naam = tekstPad(FRAUNCES, NAAM, 132, { spatiering: -0.005 });
  const onder = tekstPad(INTER, ONDERTITEL, 34, { spatiering: 0.2 });
  const tekstB = Math.max(naam.breedte, onder.breedte);
  const totaal = merkB + 60 + tekstB;
  const x0 = (B - totaal) / 2;
  const y0 = (H - merkH) / 2;
  const nerf = houtnerf(B, H, '#ffffff0d');
  const inhoud =
    `<rect width="${B}" height="${H}" fill="${KLEUREN.antraciet}"/>` +
    nerf +
    merkGroep({ x: x0, y: y0, hoogte: merkH, kleurA: KLEUREN.creme, kleurT: KLEUREN.hout }) +
    `<path fill="${KLEUREN.creme}" transform="translate(${r(x0 + merkB + 60)} ${r(y0 + 132)})" d="${naam.d}"/>` +
    `<path fill="${KLEUREN.hout}" transform="translate(${r(x0 + merkB + 64)} ${r(y0 + 214)})" d="${onder.d}"/>`;
  return svg({ breedte: B, hoogte: H, inhoud });
}

function youtubeProfiel() {
  // Profielfoto wordt rond bijgesneden: merk binnen het middelste deel houden.
  const g = 800;
  const merkH = 380;
  const merkB = (merkH * MERK.b) / MERK.h;
  const inhoud =
    `<rect width="${g}" height="${g}" fill="${KLEUREN.antraciet}"/>` +
    merkGroep({
      x: (g - merkB) / 2,
      y: (g - merkH) / 2,
      hoogte: merkH,
      kleurA: KLEUREN.creme,
      kleurT: KLEUREN.hout,
    });
  return svg({ breedte: g, hoogte: g, inhoud });
}

// ---------- Favicons ----------
function icoonSvg({ volvlak = false, vierkant = false } = {}) {
  // volvlak: achtergrond tot de rand (maskable), merk binnen de veilige zone (80%).
  const merkH = volvlak ? 50 : 62;
  const merkB = (merkH * MERK.b) / MERK.h;
  // vierkant/volvlak: geen afgeronde hoeken, want iOS en Android maskeren zelf
  // en kleuren transparante hoeken anders zwart in.
  const achtergrond =
    volvlak || vierkant
      ? `<rect width="100" height="100" fill="${KLEUREN.creme}"/>`
      : `<rect width="100" height="100" rx="22" fill="${KLEUREN.creme}"/>`;
  const inhoud =
    achtergrond +
    merkGroep({
      x: (100 - merkB) / 2,
      y: (100 - merkH) / 2,
      hoogte: merkH,
      kleurA: KLEUREN.antraciet,
      kleurT: KLEUREN.hout,
    });
  return svg({ breedte: 100, hoogte: 100, inhoud });
}

async function png(svgTekst, breedte, hoogte, pad) {
  const buffer = await sharp(Buffer.from(svgTekst), { density: 400 })
    .resize(breedte, hoogte)
    .png({ compressionLevel: 9 })
    .toBuffer();
  schrijf(pad, buffer);
  return buffer;
}

function ico(pngs) {
  // ICO-container met PNG-afbeeldingen (ondersteund door alle moderne browsers).
  const kop = Buffer.alloc(6 + pngs.length * 16);
  kop.writeUInt16LE(0, 0);
  kop.writeUInt16LE(1, 2);
  kop.writeUInt16LE(pngs.length, 4);
  let offset = kop.length;
  pngs.forEach(({ maat, data }, i) => {
    const o = 6 + i * 16;
    kop.writeUInt8(maat, o);
    kop.writeUInt8(maat, o + 1);
    kop.writeUInt8(0, o + 2);
    kop.writeUInt8(0, o + 3);
    kop.writeUInt16LE(1, o + 4);
    kop.writeUInt16LE(32, o + 6);
    kop.writeUInt32LE(data.length, o + 8);
    kop.writeUInt32LE(offset, o + 12);
    offset += data.length;
  });
  return Buffer.concat([kop, ...pngs.map((p) => p.data)]);
}

function schrijf(pad, inhoud) {
  const vol = join(PUBLIC, pad);
  mkdirSync(dirname(vol), { recursive: true });
  writeFileSync(vol, inhoud);
}

// ---------- Uitvoeren ----------
const { antraciet, hout, creme } = KLEUREN;

schrijf('brand/logo/beeldmerk.svg', beeldmerk({ kleurA: antraciet, kleurT: hout }));
schrijf(
  'brand/logo/beeldmerk-mono-donker.svg',
  beeldmerk({ kleurA: antraciet, kleurT: antraciet }),
);
schrijf('brand/logo/beeldmerk-mono-licht.svg', beeldmerk({ kleurA: creme, kleurT: creme }));
schrijf(
  'brand/logo/beeldmerk-kader.svg',
  beeldmerk({ kleurA: antraciet, kleurT: hout, kader: true, kaderKleur: antraciet }),
);
schrijf(
  'brand/logo/logo-horizontaal.svg',
  logoHorizontaal({
    kleurA: antraciet,
    kleurT: hout,
    kleurTekst: antraciet,
    kleurOndertitel: antraciet,
  }),
);
schrijf(
  'brand/logo/logo-horizontaal-licht.svg',
  logoHorizontaal({ kleurA: creme, kleurT: hout, kleurTekst: creme, kleurOndertitel: hout }),
);
schrijf(
  'brand/logo/logo-gestapeld.svg',
  logoGestapeld({
    kleurA: antraciet,
    kleurT: hout,
    kleurTekst: antraciet,
    kleurOndertitel: antraciet,
  }),
);

const favicon = icoonSvg();
schrijf('favicon.svg', favicon);
const icoPngs = [];
for (const maat of [16, 32, 48]) {
  const data = await sharp(Buffer.from(favicon), { density: 400 })
    .resize(maat, maat)
    .png()
    .toBuffer();
  icoPngs.push({ maat, data });
}
schrijf('favicon.ico', ico(icoPngs));
await png(icoonSvg({ vierkant: true }), 180, 180, 'apple-touch-icon.png');
await png(favicon, 192, 192, 'icon-192.png');
await png(favicon, 512, 512, 'icon-512.png');
await png(icoonSvg({ volvlak: true }), 512, 512, 'icon-maskable-512.png');

const profiel = youtubeProfiel();
schrijf('brand/youtube/profiel-800.svg', profiel);
await png(profiel, 800, 800, 'brand/youtube/profiel-800.png');
const banner = youtubeBanner();
schrijf('brand/youtube/banner-2560x1440.svg', banner);
await png(banner, 2560, 1440, 'brand/youtube/banner-2560x1440.png');

schrijf(
  'site.webmanifest',
  JSON.stringify(
    {
      name: NAAM,
      short_name: NAAM,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
      theme_color: antraciet,
      background_color: creme,
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
);

console.log('Logoset gegenereerd in public/.', KLEUREN);
