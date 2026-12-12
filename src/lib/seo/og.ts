// Open Graph-afbeeldingen: pad per pagina en titelopmaak. Het renderen (sharp,
// opentype.js) gebeurt in de build-integratie (integraties/seo.mjs).

/** Pad van de OG-afbeelding voor een paginapad: '/' → '/og/index.png'. */
export function ogPad(pad: string): string {
  const schoon = pad.replace(/^\/+|\/+$/g, '');
  return schoon ? `/og/${schoon}/index.png` : '/og/index.png';
}

/**
 * Verdeelt een titel over regels van maximaal `maxTekens`, op woordgrenzen.
 * Te lange woorden worden hard afgebroken. Na `maxRegels` wordt afgekapt met '…'.
 */
export function titelRegels(titel: string, maxTekens: number, maxRegels: number): string[] {
  const woorden = titel.trim().split(/\s+/).filter(Boolean);
  const regels: string[] = [];
  let huidig = '';
  for (let woord of woorden) {
    while (woord.length > maxTekens) {
      if (huidig) {
        regels.push(huidig);
        huidig = '';
      }
      regels.push(woord.slice(0, maxTekens));
      woord = woord.slice(maxTekens);
    }
    const kandidaat = huidig ? `${huidig} ${woord}` : woord;
    if (kandidaat.length <= maxTekens) {
      huidig = kandidaat;
    } else {
      regels.push(huidig);
      huidig = woord;
    }
  }
  if (huidig) regels.push(huidig);
  if (regels.length <= maxRegels) return regels;
  const zichtbaar = regels.slice(0, maxRegels);
  const laatste = zichtbaar[maxRegels - 1];
  zichtbaar[maxRegels - 1] = `${laatste.slice(0, Math.max(0, maxTekens - 1))}…`;
  return zichtbaar;
}
