// Leest design tokens uit de tekst van tokens.css. Gebruikt door de
// contrasttests en door de brandguide, zodat beide dezelfde waarden zien.

const zonderCommentaar = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/** Inhoud van het eerste blok met deze selector (bijvoorbeeld ':root' of '.donker'). */
export function blok(css: string, selector: string): string {
  const schoon = zonderCommentaar(css);
  const start = schoon.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`Blok ${selector} ontbreekt`);
  let diepte = 0;
  for (let i = schoon.indexOf('{', start); i < schoon.length; i++) {
    if (schoon[i] === '{') diepte++;
    if (schoon[i] === '}' && --diepte === 0) return schoon.slice(start, i);
  }
  throw new Error(`Blok ${selector} niet afgesloten`);
}

export function declaraties(tekst: string): Record<string, string> {
  const uit: Record<string, string> = {};
  for (const m of tekst.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) uit[m[1]] ??= m[2].trim();
  return uit;
}

/** Tokens van :root, eventueel met de overrides van een thema-selector, met var() opgelost. */
export function tokens(css: string, thema?: string): Record<string, string> {
  const ruw = {
    ...declaraties(blok(css, ':root')),
    ...(thema ? declaraties(blok(css, thema)) : {}),
  };
  const los = (v: string, diepte = 0): string => {
    const m = /^var\((--[\w-]+)\)$/.exec(v);
    if (!m || diepte > 5) return v;
    if (!(m[1] in ruw)) throw new Error(`Onbekend token ${m[1]}`);
    return los(ruw[m[1]], diepte + 1);
  };
  return Object.fromEntries(Object.entries(ruw).map(([k, v]) => [k, los(v)]));
}
