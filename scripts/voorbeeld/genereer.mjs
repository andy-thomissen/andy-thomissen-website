// Tijdelijke voorbeeldbeelden (SVG) tot de echte foto's van Andy er zijn (#18).
// Gebruik: node scripts/voorbeeld/genereer.mjs  →  public/voorbeeld/<naam>.svg
import { mkdirSync, writeFileSync } from 'node:fs';

const BREEDTE = 1600;
const HOOGTE = 1200;

/** naam, onderwerp, licht en donker hout (OKLCH). */
const BEELDEN = [
  ['tafel', 'Tafel', 'oklch(78% 0.07 70)', 'oklch(58% 0.09 60)'],
  ['kast', 'Kast', 'oklch(72% 0.06 60)', 'oklch(50% 0.08 50)'],
  ['trap', 'Trap', 'oklch(82% 0.05 80)', 'oklch(62% 0.07 70)'],
  ['verbinding', 'Houtverbinding', 'oklch(68% 0.08 55)', 'oklch(45% 0.08 45)'],
  ['werkplaats', 'Werkplaats', 'oklch(75% 0.04 85)', 'oklch(52% 0.05 75)'],
  ['dressoir', 'Dressoir', 'oklch(64% 0.07 45)', 'oklch(42% 0.07 40)'],
];

/** Golvende nerflijnen, deterministisch per beeld. */
function nerf(zaad) {
  const lijnen = [];
  for (let i = 0; i < 26; i++) {
    const y = 40 + i * 45 + ((zaad * 7 + i * 13) % 20);
    const a = 18 + ((zaad + i * 5) % 22);
    const f = 3 + ((zaad + i) % 3);
    let d = `M0 ${y}`;
    for (let x = 0; x <= BREEDTE; x += 100) {
      d += ` L${x} ${(y + a * Math.sin((x / BREEDTE) * Math.PI * f + i)).toFixed(1)}`;
    }
    lijnen.push(`<path d="${d}" />`);
  }
  return lijnen.join('');
}

mkdirSync('public/voorbeeld', { recursive: true });
BEELDEN.forEach(([naam, onderwerp, licht, donker], zaad) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BREEDTE} ${HOOGTE}" width="${BREEDTE}" height="${HOOGTE}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${licht}"/><stop offset="1" stop-color="${donker}"/></linearGradient></defs>
<rect width="100%" height="100%" fill="url(#g)"/>
<g fill="none" stroke="${donker}" stroke-opacity="0.35" stroke-width="3">${nerf(zaad + 1)}</g>
<rect x="500" y="490" width="600" height="220" rx="16" fill="oklch(97% 0.01 80)" fill-opacity="0.9"/>
<text x="800" y="585" text-anchor="middle" font-family="Georgia, serif" font-size="64" fill="oklch(25% 0.01 60)">${onderwerp}</text>
<text x="800" y="660" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" letter-spacing="4" fill="oklch(35% 0.01 60)">VOORBEELDBEELD</text>
</svg>
`;
  writeFileSync(`public/voorbeeld/${naam}.svg`, svg);
});
console.log(`${BEELDEN.length} voorbeeldbeelden geschreven naar public/voorbeeld/`);
