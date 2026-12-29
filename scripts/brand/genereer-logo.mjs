// Genereert de volledige logoset van Atelier Thomissen (houtschaaf in een cirkel, #98).
// Letters worden met opentype.js omgezet naar paden, zodat de SVG's zonder fonts werken.
// PNG's en de favicon worden met sharp gerasterd.
//
// Gebruik: pnpm brand:genereer
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import {
  KLEUREN,
  EMBLEEM,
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
function beeldmerk(kleur) {
  return svg({
    breedte: 100,
    hoogte: 100,
    inhoud: merkGroep({ x: 0, y: 0, hoogte: 100, kleur }),
  });
}

function logoHorizontaal({ kleurTekst, kleurOndertitel }) {
  const merkH = 104;
  const naam = tekstPad(FRAUNCES, NAAM, 52, { spatiering: -0.005 });
  const onder = tekstPad(INTER, ONDERTITEL, 13.5, { spatiering: 0.2 });
  const tekstX = merkH + 24;
  const breedte = tekstX + Math.max(naam.breedte, onder.breedte);
  const inhoud =
    merkGroep({ x: 0, y: 0, hoogte: merkH }) +
    `<path fill="${kleurTekst}" transform="translate(${r(tekstX)} 59)" d="${naam.d}"/>` +
    `<path fill="${kleurOndertitel}" transform="translate(${r(tekstX + 2)} 88)" d="${onder.d}"/>`;
  return svg({ breedte, hoogte: merkH, inhoud });
}

function logoGestapeld({ kleurTekst, kleurOndertitel }) {
  const merkH = 190;
  const naam = tekstPad(FRAUNCES, NAAM, 54, { spatiering: -0.005 });
  const onder = tekstPad(INTER, ONDERTITEL, 14, { spatiering: 0.2 });
  const breedte = Math.max(naam.breedte, onder.breedte, merkH);
  const inhoud =
    merkGroep({ x: (breedte - merkH) / 2, y: 0, hoogte: merkH }) +
    `<path fill="${kleurTekst}" transform="translate(${r((breedte - naam.breedte) / 2)} ${merkH + 62})" d="${naam.d}"/>` +
    `<path fill="${kleurOndertitel}" transform="translate(${r((breedte - onder.breedte) / 2)} ${merkH + 96})" d="${onder.d}"/>`;
  return svg({ breedte, hoogte: merkH + 102, inhoud });
}

// ---------- YouTube ----------
function youtubeBanner() {
  const B = 2560;
  const H = 1440;
  // Veilige zone (zichtbaar op alle apparaten): 1546 x 423, gecentreerd.
  const merkH = 330;
  const naam = tekstPad(FRAUNCES, NAAM, 132, { spatiering: -0.005 });
  const onder = tekstPad(INTER, ONDERTITEL, 34, { spatiering: 0.2 });
  const tekstB = Math.max(naam.breedte, onder.breedte);
  const totaal = merkH + 60 + tekstB;
  const x0 = (B - totaal) / 2;
  const y0 = (H - merkH) / 2;
  const nerf = houtnerf(B, H, '#ffffff0d');
  const inhoud =
    `<rect width="${B}" height="${H}" fill="${KLEUREN.antraciet}"/>` +
    nerf +
    merkGroep({ x: x0, y: y0, hoogte: merkH }) +
    `<path fill="${KLEUREN.creme}" transform="translate(${r(x0 + merkH + 60)} ${r(y0 + 182)})" d="${naam.d}"/>` +
    `<path fill="${KLEUREN.hout}" transform="translate(${r(x0 + merkH + 64)} ${r(y0 + 264)})" d="${onder.d}"/>`;
  return svg({ breedte: B, hoogte: H, inhoud });
}

/** Vierkant vlak in het groen van het embleem, met het beeldmerk gecentreerd. */
function opGroen(maat, hoogte, klein = false) {
  const inhoud =
    `<rect width="${maat}" height="${maat}" fill="${EMBLEEM.groen}"/>` +
    merkGroep({ x: (maat - hoogte) / 2, y: (maat - hoogte) / 2, hoogte, klein });
  return svg({ breedte: maat, hoogte: maat, inhoud });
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

schrijf('brand/logo/beeldmerk.svg', beeldmerk());
schrijf('brand/logo/beeldmerk-mono-donker.svg', beeldmerk(antraciet));
schrijf('brand/logo/beeldmerk-mono-licht.svg', beeldmerk(creme));
await png(beeldmerk(), 1024, 1024, 'brand/logo/beeldmerk-1024.png');
// Voor de website zelf: de kop (44 px, tot 3x) en de homepage (320 px, tot 2x).
for (const maat of [132, 640]) {
  schrijf(
    `brand/logo/beeldmerk-${maat}.webp`,
    await sharp(Buffer.from(beeldmerk()), { density: 600 })
      .resize(maat, maat)
      .webp({ quality: 88, effort: 6 })
      .toBuffer(),
  );
}
schrijf(
  'brand/logo/logo-horizontaal.svg',
  logoHorizontaal({ kleurTekst: antraciet, kleurOndertitel: antraciet }),
);
schrijf(
  'brand/logo/logo-horizontaal-licht.svg',
  logoHorizontaal({ kleurTekst: creme, kleurOndertitel: hout }),
);
schrijf(
  'brand/logo/logo-gestapeld.svg',
  logoGestapeld({ kleurTekst: antraciet, kleurOndertitel: antraciet }),
);

const favicon = svg({
  breedte: 100,
  hoogte: 100,
  inhoud: merkGroep({ x: 0, y: 0, hoogte: 100, klein: true }),
});
schrijf('favicon.svg', favicon);
const icoPngs = [];
for (const maat of [16, 32, 48]) {
  const data = await sharp(Buffer.from(beeldmerk()), { density: 400 })
    .resize(maat, maat)
    .png()
    .toBuffer();
  icoPngs.push({ maat, data });
}
schrijf('favicon.ico', ico(icoPngs));
// iOS en Android maskeren zelf: dekkend tot de rand, embleem binnen de veilige zone.
await png(opGroen(100, 90), 180, 180, 'apple-touch-icon.png');
await png(beeldmerk(), 192, 192, 'icon-192.png');
await png(beeldmerk(), 512, 512, 'icon-512.png');
await png(opGroen(100, 78), 512, 512, 'icon-maskable-512.png');

// De profielfoto wordt rond bijgesneden.
const profiel = opGroen(800, 760);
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
