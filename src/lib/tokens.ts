// Leest design tokens uit de tekst van tokens.css. Gebruikt door de
// contrasttests en door de brandguide, zodat beide dezelfde waarden zien.

const zonderCommentaar = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/**
 * Inhoud van het blok met deze selector. Bij meerdere treffers wint het minst diep
 * geneste blok (zo telt een :root binnen @media niet mee).
 */
export function blok(css: string, selector: string): string {
  const schoon = zonderCommentaar(css);
  const letterlijk = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const patroon = new RegExp(`(^|[{};\\s])${letterlijk}\\s*\\{`, 'g');
  let beste: { start: number; diepte: number } | undefined;
  for (const m of schoon.matchAll(patroon)) {
    const start = m.index! + m[1].length;
    const voor = schoon.slice(0, start);
    const diepte = (voor.match(/\{/g)?.length ?? 0) - (voor.match(/\}/g)?.length ?? 0);
    if (!beste || diepte < beste.diepte) beste = { start, diepte };
  }
  if (!beste) throw new Error(`Blok ${selector} ontbreekt`);
  let diepte = 0;
  for (let i = schoon.indexOf('{', beste.start); i < schoon.length; i++) {
    if (schoon[i] === '{') diepte++;
    if (schoon[i] === '}' && --diepte === 0) return schoon.slice(beste.start, i);
  }
  throw new Error(`Blok ${selector} niet afgesloten`);
}

export function declaraties(tekst: string): Record<string, string> {
  const uit: Record<string, string> = {};
  for (const m of tekst.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) uit[m[1]] ??= m[2].trim();
  return uit;
}

/** Lost var()-verwijzingen op: eerst in `eigen`, daarna in de al opgeloste `geerfd`. */
function losOp(
  eigen: Record<string, string>,
  geerfd: Record<string, string> = {},
): Record<string, string> {
  const los = (v: string, diepte = 0): string => {
    const m = /^var\((--[\w-]+)\)$/.exec(v);
    if (!m || diepte > 5) return v;
    if (m[1] in eigen) return los(eigen[m[1]], diepte + 1);
    if (m[1] in geerfd) return geerfd[m[1]];
    throw new Error(`Onbekend token ${m[1]}`);
  };
  return Object.fromEntries(Object.entries(eigen).map(([k, v]) => [k, los(v)]));
}

/**
 * Tokens zoals de browser ze ziet. Op :root berekende waarden worden als berekende
 * waarde geërfd; een thema (bijvoorbeeld '.donker') overschrijft alleen zijn eigen
 * declaraties, en die verwijzen naar themawaarden of naar de geërfde :root-waarden.
 */
export function tokens(css: string, thema?: string): Record<string, string> {
  const root = losOp(declaraties(blok(css, ':root')));
  if (!thema) return root;
  return { ...root, ...losOp(declaraties(blok(css, thema)), root) };
}
