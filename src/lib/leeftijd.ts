// Leeftijd in teksten: {leeftijd} wordt het actuele getal. De exacte geboortedatum is een
// persoonsgegeven en deze repository is openbaar: ze staat daarom alleen als GEBOORTEDATUM
// (jjjj-mm-dd) in de omgevingsvariabelen van de server. Zonder die variabele geldt de
// afgeronde datum hieronder.
const AFGEROND = '1981-06-01';
const DATUM = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

/** Leeftijd op een moment, met de kalenderdag in België. */
export function leeftijdOp(geboortedatum: string, nu: Date): number {
  const [jaar, maand, dag] = geboortedatum.split('-').map(Number) as [number, number, number];
  const delen = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Brussels',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(nu);
  const deel = (type: string) => Number(delen.find((d) => d.type === type)!.value);
  const jarigGeweest = deel('month') > maand || (deel('month') === maand && deel('day') >= dag);
  return deel('year') - jaar - (jarigGeweest ? 0 : 1);
}

export function leeftijdAndy(
  env: Record<string, string | undefined> = process.env,
  nu = new Date(),
): number {
  const ingesteld = env.GEBOORTEDATUM?.trim() ?? '';
  return leeftijdOp(DATUM.test(ingesteld) ? ingesteld : AFGEROND, nu);
}

/** Vervangt {leeftijd} in HTML. Het script op de pagina ververst het getal (/leeftijd.json). */
export const metLeeftijd = (html: string, leeftijd: number) =>
  html.replaceAll('{leeftijd}', `<span data-leeftijd>${leeftijd}</span>`);
