// Maakt de kaart van de contactpagina: haalt eenmalig gegevens van OpenStreetMap op en
// schrijft een compact bestand voor de zoombare kaart, plus een SVG als beginbeeld (en voor
// bezoekers zonder JavaScript). De site zelf doet daardoor nooit een verzoek naar OSM.
// Gebruik: node scripts/kaart/genereer-kaart.mjs [bestand-met-overpass-antwoord.json]
// Gegevens: © OpenStreetMap-bijdragers, ODbL (https://www.openstreetmap.org/copyright).
import { readFile, writeFile, mkdir } from 'node:fs/promises';

// Het pand Kiezelweg 216 in OpenStreetMap (way 775347736).
const ATELIER = { straat: 'Kiezelweg 216', lat: 50.8631757, lng: 5.6245843 };
const UIT = new URL('../../public/kaart/', import.meta.url);
const REGIO = '50.80,5.49,50.925,5.76';
const BUURT = '50.846,5.590,50.880,5.660';
const STRAAT = '50.8590,5.6170,50.8674,5.6325';
const VRAAG = `[out:json][timeout:50];
(
 way["highway"~"^(motorway|trunk|primary|secondary|motorway_link|trunk_link)$"](${REGIO});
 way["waterway"~"^(river|canal)$"](${REGIO});
 way["boundary"="administrative"]["admin_level"="2"](${REGIO});
 node["place"~"^(city|town|village)$"](${REGIO});
 way["highway"~"^(tertiary|unclassified|residential|living_street)$"](${BUURT});
 way["landuse"~"^(forest|grass|meadow|orchard|cemetery)$"](${BUURT});
 way["natural"~"^(wood|water)$"](${REGIO});
 way["building"](${STRAAT});
);
out tags geom;`;

async function gegevens() {
  if (process.argv[2]) return JSON.parse(await readFile(process.argv[2], 'utf-8'));
  const r = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: { 'User-Agent': 'statische-kaart-script/1.0' },
    body: new URLSearchParams({ data: VRAAG }),
  });
  if (!r.ok) throw new Error(`Overpass antwoordt met ${r.status}`);
  return r.json();
}

// Meters ten opzichte van het atelier (x naar het oosten, y naar het zuiden).
const M_LAT = 111_320;
const M_LNG = M_LAT * Math.cos((ATELIER.lat * Math.PI) / 180);
const punt = ({ lat, lon }) => [(lon - ATELIER.lng) * M_LNG, (ATELIER.lat - lat) * M_LAT];
const vak = (tekst) => {
  const [z, w, n, o] = tekst.split(',').map(Number);
  const [x0, y0] = punt({ lat: n, lon: w });
  const [x1, y1] = punt({ lat: z, lon: o });
  return [x0, y0, x1, y1].map(Math.round);
};

/** Douglas-Peucker: laat punten weg die minder dan `marge` meter uitmaken. */
function vereenvoudig(p, marge) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)];
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const lengte = Math.hypot(dx, dy);
  let verst = 0;
  let index = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const [x, y] = [p[i][0] - a[0], p[i][1] - a[1]];
    const d = lengte ? Math.abs(x * dy - y * dx) / lengte : Math.hypot(x, y);
    if (d > verst) [verst, index] = [d, i];
  }
  if (verst <= marge) return [a, b];
  return [
    ...vereenvoudig(p.slice(0, index + 1), marge).slice(0, -1),
    ...vereenvoudig(p.slice(index), marge),
  ];
}

function soort({ highway: h, waterway, building, landuse, natural, boundary }) {
  if (/^(motorway|trunk)/.test(h ?? '')) return 'snelweg';
  if (h === 'primary' || h === 'secondary') return 'hoofdweg';
  if (h) return 'straat';
  if (building) return 'gebouw';
  if (natural === 'water') return 'water';
  if (waterway) return 'rivier';
  if (natural === 'wood' || landuse === 'forest') return 'bos';
  if (landuse) return 'groen';
  if (boundary) return 'grens';
  return undefined;
}

const MARGE = { gebouw: 0.6, straat: 1.5, bos: 5, groen: 4, water: 5, rivier: 5 };
const VLAK = new Set(['gebouw', 'water', 'bos', 'groen']);
const lagen = {};
const plaatsen = [];
for (const e of (await gegevens()).elements) {
  if (e.type === 'node') {
    const [x, y] = punt(e).map(Math.round);
    plaatsen.push({ n: e.tags.name, t: e.tags.place, x, y });
    continue;
  }
  const s = e.type === 'way' && e.geometry && soort(e.tags ?? {});
  if (!s) continue;
  const p = vereenvoudig(e.geometry.map(punt), MARGE[s] ?? 4).map((q) => q.map(Math.round));
  if (p.length < (VLAK.has(s) ? 4 : 2)) continue;
  if (VLAK.has(s) && s !== 'gebouw') {
    const xs = p.map((q) => q[0]);
    const ys = p.map((q) => q[1]);
    // Vijvers en grasveldjes van een paar meter zijn op geen enkel niveau te zien.
    if ((Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)) < 1500) continue;
  }
  // Eerste punt absoluut, daarna verschillen: dat scheelt de helft van het bestand.
  const c = p.flatMap(([x, y], i) => (i ? [x - p[i - 1][0], y - p[i - 1][1]] : [x, y]));
  const naam = s === 'straat' || s === 'hoofdweg' ? e.tags.name : undefined;
  (lagen[s] ??= []).push(naam ? { c, n: naam } : { c });
}
plaatsen.sort(
  (a, b) => ['city', 'town', 'village'].indexOf(a.t) - ['city', 'town', 'village'].indexOf(b.t),
);

const kaart = {
  bron: '© OpenStreetMap-bijdragers (ODbL)',
  atelier: ATELIER,
  vakken: { regio: vak(REGIO), buurt: vak(BUURT), straat: vak(STRAAT) },
  lagen,
  plaatsen,
};
await mkdir(UIT, { recursive: true });
await writeFile(new URL('veldwezelt.json', UIT), JSON.stringify(kaart));

// Beginbeeld: 1200 × 900 m rond het atelier.
const [B, H] = [1200, 900];
const pad = ({ c }, dicht) => {
  let [x, y] = c;
  let [binnen, d] = [false, `M${x} ${y}`];
  for (let i = 0; i < c.length; i += 2) {
    if (i) [x, y] = [x + c[i], y + c[i + 1]];
    if (i) d += `l${c[i]} ${c[i + 1]}`;
    if (Math.abs(x) < B && Math.abs(y) < H) binnen = true;
  }
  return binnen ? d + (dicht ? 'z' : '') : '';
};
const groep = (s, stijl) =>
  `<path d="${(lagen[s] ?? []).map((v) => pad(v, VLAK.has(s))).join('')}" ${stijl}/>`;
const lijn = (kleur, dikte) =>
  `fill="none" stroke="${kleur}" stroke-width="${dikte}" stroke-linecap="round" stroke-linejoin="round"`;
await writeFile(
  new URL('veldwezelt.svg', UIT),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-B / 2} ${-H / 2} ${B} ${H}" width="${B}" height="${H}"><rect x="${-B / 2}" y="${-H / 2}" width="${B}" height="${H}" fill="#f4eee4"/>${[
    groep('groen', 'fill="#e2e8d3"'),
    groep('bos', 'fill="#cfdcc3"'),
    groep('water', 'fill="#bcd5dc"'),
    groep('gebouw', 'fill="#e0d2bf"'),
    groep('straat', lijn('#fff', 9)),
    groep('hoofdweg', lijn('#e9c98f', 14)),
  ].join('')}</svg>\n`,
);
console.log(Object.fromEntries(Object.entries(lagen).map(([k, v]) => [k, v.length])));
