// Veilige JSON-LD voor <script type="application/ld+json">: elk `<` wordt de
// JSON-escape u003c (met backslash), zodat inhoud (bijvoorbeeld uit het CMS) nooit
// een script-tag kan afsluiten of een HTML-commentaar kan openen. De regelscheiders
// U+2028 en U+2029 worden ook ge-escapet. Het resultaat blijft geldige JSON.
// De backslash wordt bewust opgebouwd met fromCharCode: zo kan geen formatter of
// editor de escape ongemerkt omzetten in het teken zelf.
const BACKSLASH = String.fromCharCode(92);
const VERVANGINGEN: [string, string][] = [
  ['<', `${BACKSLASH}u003c`],
  [String.fromCharCode(0x2028), `${BACKSLASH}u2028`],
  [String.fromCharCode(0x2029), `${BACKSLASH}u2029`],
];

export function jsonLd(data: unknown): string {
  return VERVANGINGEN.reduce(
    (json, [teken, escape]) => json.split(teken).join(escape),
    JSON.stringify(data),
  );
}
