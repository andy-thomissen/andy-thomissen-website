// Open Graph-afbeeldingen: pad per pagina en titelopmaak. Het renderen (sharp,
// opentype.js) gebeurt in de build-integratie (integraties/seo.mjs).

/** Pad van de OG-afbeelding voor een paginapad: '/' → '/og/index.png'. */
export function ogPad(pad: string): string {
  const schoon = pad.replace(/^\/+|\/+$/g, '');
  return schoon ? `/og/${schoon}/index.png` : '/og/index.png';
}

/** Standaardmaat: aantal tekens. De integratie geeft de echte letterbreedte mee. */
const tekens = (tekst: string) => [...tekst].length;

/** Breekt een te breed woord hard af in stukken die elk binnen `max` passen. */
function splitsWoord(woord: string, max: number, meet: (t: string) => number): string[] {
  const stukken: string[] = [];
  let stuk = '';
  for (const teken of woord) {
    if (stuk && meet(stuk + teken) > max) {
      stukken.push(stuk);
      stuk = teken;
    } else {
      stuk += teken;
    }
  }
  if (stuk) stukken.push(stuk);
  return stukken;
}

/**
 * Verdeelt een titel over regels die elk binnen `maxBreedte` passen (gemeten met
 * `meet`), op woordgrenzen. Te brede woorden worden hard afgebroken. Na `maxRegels`
 * wordt afgekapt met '…' (zonder spatie ervoor), en ook dat past binnen de breedte.
 */
export function titelRegels(
  titel: string,
  maxBreedte: number,
  maxRegels: number,
  meet: (tekst: string) => number = tekens,
): string[] {
  const regels: string[] = [];
  let huidig = '';
  for (const woord of titel.trim().split(/\s+/).filter(Boolean)) {
    const delen = meet(woord) > maxBreedte ? splitsWoord(woord, maxBreedte, meet) : [woord];
    for (const deel of delen) {
      const kandidaat = huidig ? `${huidig} ${deel}` : deel;
      if (meet(kandidaat) <= maxBreedte) {
        huidig = kandidaat;
      } else {
        regels.push(huidig);
        huidig = deel;
      }
    }
  }
  if (huidig) regels.push(huidig);
  if (regels.length <= maxRegels) return regels;

  const zichtbaar = regels.slice(0, maxRegels);
  let laatste = zichtbaar[maxRegels - 1];
  while (laatste && meet(`${laatste.trimEnd()}…`) > maxBreedte) {
    laatste = [...laatste].slice(0, -1).join('');
  }
  zichtbaar[maxRegels - 1] = `${laatste.trimEnd()}…`;
  return zichtbaar;
}
