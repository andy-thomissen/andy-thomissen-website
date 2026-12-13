// Server-side validatie van het aanvraagformulier (#30, #31). Pure logica, getest.
// Spam (honeypot of te snel verstuurd) wordt apart gemeld: de bot krijgt een gewone
// bevestiging, maar er wordt niets verstuurd.

export const SOORTEN = ['meubel', 'kast', 'interieur', 'trap', 'anders'] as const;
export const BUDGETTEN = ['onbekend', 'tot-2500', '2500-5000', '5000-10000', 'meer-10000'] as const;
export const TERMIJNEN = ['flexibel', 'binnen-3-maanden', 'binnen-6-maanden', 'later'] as const;

export const LIMIETEN = {
  kort: 200,
  omschrijvingMin: 20,
  omschrijvingMax: 5000,
  bijlagen: 5,
  bijlageBytes: 5 * 1024 * 1024,
  bijlagenTotaalBytes: 15 * 1024 * 1024,
  /** Een mens heeft meer dan 3 seconden nodig om het formulier in te vullen. */
  minimaleTijdMs: 3000,
  /** Een formulier ouder dan een dag is verdacht (of een oude tab: dan gewoon opnieuw). */
  maximaleTijdMs: 24 * 60 * 60 * 1000,
} as const;

const BIJLAGETYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
  'application/pdf',
];

export type Fout =
  'verplicht' | 'te-kort' | 'te-lang' | 'ongeldig' | 'te-veel' | 'te-groot' | 'type';
export type Veld =
  | 'soort'
  | 'omschrijving'
  | 'afmetingen'
  | 'budget'
  | 'termijn'
  | 'plaats'
  | 'naam'
  | 'email'
  | 'telefoon'
  | 'toestemming'
  | 'bijlagen';

/** Naam van het honeypotveld: neutraal, zodat browser-autofill het niet invult. */
export const HONEYPOT = 'hp';

export interface Aanvraag {
  soort: (typeof SOORTEN)[number];
  omschrijving: string;
  afmetingen?: string;
  budget: (typeof BUDGETTEN)[number];
  termijn: (typeof TERMIJNEN)[number];
  plaats: string;
  naam: string;
  email: string;
  telefoon?: string;
  bijlagen: File[];
}

export interface Resultaat {
  /** Ingevulde tekstwaarden (bijgeknipt), om het formulier opnieuw te tonen. */
  waarden: Partial<Record<Veld, string>>;
  fouten: Partial<Record<Veld, Fout>>;
  aanvraag?: Aanvraag;
  /** Honeypot ingevuld of in minder dan 3 s verstuurd: niets versturen. */
  spam: boolean;
  /** Ongeldige of te oude starttijd: wel verwerken, maar markeren als niet geverifieerd. */
  verdacht: boolean;
}

// Eén adres: geen spaties, komma's, puntkomma's of hoekhaken (geen extra ontvangers).
const EMAIL = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const EXTENSIES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  heic: 'image/heic',
  heif: 'image/heif',
  pdf: 'application/pdf',
};

/** MIME-type van een bijlage; zonder type (bijv. HEIC op Windows) op de extensie. */
const typeVan = (b: File) =>
  b.type || EXTENSIES[b.name.split('.').pop()?.toLowerCase() ?? ''] || '';

export function valideerAanvraag(fd: FormData, nu = Date.now()): Resultaat {
  const tekst = (naam: string) => {
    const w = fd.get(naam);
    return typeof w === 'string' ? w.trim() : '';
  };
  const waarden: Resultaat['waarden'] = {};
  const fouten: Resultaat['fouten'] = {};
  for (const v of [
    'soort',
    'omschrijving',
    'afmetingen',
    'budget',
    'termijn',
    'plaats',
    'naam',
    'email',
    'telefoon',
  ] as const) {
    waarden[v] = tekst(v);
  }

  const verplicht = (v: Veld) => {
    if (!waarden[v]) fouten[v] = 'verplicht';
  };
  const max = (v: Veld, lengte: number = LIMIETEN.kort) => {
    if ((waarden[v]?.length ?? 0) > lengte) fouten[v] = 'te-lang';
  };
  const keuze = (v: Veld, opties: readonly string[], standaard?: string) => {
    if (!waarden[v] && standaard) waarden[v] = standaard;
    if (waarden[v] && !opties.includes(waarden[v]!)) fouten[v] = 'ongeldig';
  };

  verplicht('soort');
  keuze('soort', SOORTEN);
  verplicht('omschrijving');
  if (waarden.omschrijving && waarden.omschrijving.length < LIMIETEN.omschrijvingMin) {
    fouten.omschrijving = 'te-kort';
  }
  max('omschrijving', LIMIETEN.omschrijvingMax);
  max('afmetingen');
  keuze('budget', BUDGETTEN, 'onbekend');
  keuze('termijn', TERMIJNEN, 'flexibel');
  verplicht('plaats');
  max('plaats');
  verplicht('naam');
  max('naam');
  verplicht('email');
  if (waarden.email && !EMAIL.test(waarden.email)) fouten.email = 'ongeldig';
  max('email');
  max('telefoon');
  waarden.toestemming = tekst('toestemming');
  if (waarden.toestemming !== 'ja') fouten.toestemming = 'verplicht';

  // Bijlagen: een leeg bestandsveld zonder JavaScript komt binnen als lege File.
  const bijlagen = fd
    .getAll('bijlagen')
    .filter((b): b is File => b instanceof File && b.size > 0 && b.name !== '');
  if (bijlagen.length > LIMIETEN.bijlagen) fouten.bijlagen = 'te-veel';
  else if (bijlagen.some((b) => !BIJLAGETYPES.includes(typeVan(b)))) fouten.bijlagen = 'type';
  else if (
    bijlagen.some((b) => b.size > LIMIETEN.bijlageBytes) ||
    bijlagen.reduce((som, b) => som + b.size, 0) > LIMIETEN.bijlagenTotaalBytes
  ) {
    fouten.bijlagen = 'te-groot';
  }

  // Spam: honeypot en tijdval.
  const gestart = Number(tekst('t'));
  const duur = nu - gestart;
  const tijdBekend = tekst('t') !== '' && Number.isFinite(gestart);
  const spam = tekst(HONEYPOT) !== '' || (tijdBekend && duur < LIMIETEN.minimaleTijdMs);
  // Liever een spamberichtje dan een gemiste klant: een onbekende of te oude starttijd
  // (bijvoorbeeld een tab die een dag openstond) wordt verwerkt, maar gemarkeerd.
  const verdacht = !tijdBekend || duur > LIMIETEN.maximaleTijdMs;

  const geldig = Object.keys(fouten).length === 0;
  return {
    waarden,
    fouten,
    spam,
    verdacht,
    aanvraag: geldig
      ? {
          soort: waarden.soort as Aanvraag['soort'],
          omschrijving: waarden.omschrijving!,
          afmetingen: waarden.afmetingen || undefined,
          budget: waarden.budget as Aanvraag['budget'],
          termijn: waarden.termijn as Aanvraag['termijn'],
          plaats: waarden.plaats!,
          naam: waarden.naam!,
          email: waarden.email!,
          telefoon: waarden.telefoon || undefined,
          bijlagen,
        }
      : undefined,
  };
}
