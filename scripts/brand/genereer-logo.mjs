// Genereert de volledige logoset van Atelier Thomissen (concept 4: AT-zwaluwstaart).
// Letters worden met opentype.js omgezet naar paden, zodat de SVG's zonder fonts werken.
// PNG's en de favicon worden met sharp gerasterd.
//
// Gebruik: pnpm brand:genereer
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import {
  KLEUREN,
  MERK,
  merkGroep,
  r,
  FRAUNCES,
  INTER,
  tekstPad,
  NAAM,
  ONDERTITEL,
  svg,
  houtnerf,
} from './merk-svg.mjs';

const ROOT = process.cwd();
const PUBLIC = join(ROOT, 'public');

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
