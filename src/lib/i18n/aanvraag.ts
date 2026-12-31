// Teksten van het aanvraagformulier. NL in de u-vorm; EN door Claude, Andy leest na.
// De budget- en termijnkeuzes zijn voorlopig en moeten door Andy bevestigd worden.
import type { Taal } from './talen';
import type { Fout, Veld } from '../aanvraag/validatie';

const nl = {
  titel: 'Iets op maat laten maken',
  beschrijving:
    'Vraag een meubel of interieur op maat aan bij Atelier Thomissen. Beschrijf wat u zoekt en voeg eventueel foto’s of een schets toe.',
  kicker: 'Aanvraag',
  intro:
    'Beschrijf wat u zoekt. Hoe meer Andy weet, hoe beter hij kan inschatten wat mogelijk is. Een aanvraag is vrijblijvend en verplicht u niet tot aankoop. Velden zonder “(optioneel)” zijn verplicht.',
  nietActief:
    'Dit formulier verstuurt op dit moment nog geen aanvragen. Neem voor een vrijblijvende offerte rechtstreeks contact op via e-mail of telefoon.',
  nietVerzonden:
    'Uw aanvraag kon niet verzonden worden. Probeer het later opnieuw; uw tekst staat nog in het formulier, maar kies eventuele bijlagen opnieuw.',
  teGroot: 'De bijlagen zijn samen te groot (hooguit 15 MB). Kies kleinere of minder bestanden.',
  teVeel:
    'Er zijn net te veel aanvragen verstuurd vanaf dit adres. Probeer het over een tiental minuten opnieuw.',
  bijlagenOpnieuw: 'Had u bijlagen gekozen? Kies ze opnieuw: de browser kan ze niet bewaren.',
  honeypot: 'Laat dit veld leeg',
  foutTitel: 'Controleer deze velden',
  opdracht: 'Uw opdracht',
  soort: 'Wat wilt u laten maken?',
  soorten: {
    meubel: 'Een meubel (tafel, dressoir, bureau …)',
    kast: 'Een kast of inbouwmeubel',
    interieur: 'Interieur (badkamer, tv-meubel, wandbekleding …)',
    trap: 'Een trap',
    anders: 'Iets anders',
  },
  omschrijving: 'Omschrijving',
  omschrijvingHint: 'Wat zoekt u, voor welke ruimte, welk hout of welke stijl?',
  afmetingen: 'Afmetingen',
  afmetingenHint: 'Bijvoorbeeld “ongeveer 220 × 100 cm” of “nog niet bekend”.',
  budget: 'Budgetindicatie',
  budgetten: {
    onbekend: 'Weet ik nog niet',
    'tot-2500': 'Tot € 2.500',
    '2500-5000': '€ 2.500 – € 5.000',
    '5000-10000': '€ 5.000 – € 10.000',
    'meer-10000': 'Meer dan € 10.000',
  },
  termijn: 'Gewenste termijn',
  termijnen: {
    flexibel: 'Geen haast',
    'binnen-3-maanden': 'Binnen drie maanden',
    'binnen-6-maanden': 'Binnen zes maanden',
    later: 'Later',
  },
  plaats: 'Plaats en land',
  plaatsHint:
    'Woont u verder weg? Dan kan het meubel verzonden worden; de transportkosten zijn voor de klant.',
  bijlagen: 'Foto’s of schets',
  bijlagenHint:
    'Hooguit 5 bestanden (jpg, png, webp, heic of pdf), elk tot 5 MB en samen tot 15 MB.',
  contact: 'Uw gegevens',
  naam: 'Naam',
  email: 'E-mailadres',
  telefoon: 'Telefoon',
  toestemming: 'Privacy',
  toestemmingLabel:
    'Ik heb kennisgenomen van de privacyverklaring. Atelier Thomissen gebruikt mijn gegevens om mijn aanvraag te beantwoorden.',
  privacyLink: 'Lees de privacyverklaring',
  verstuur: 'Aanvraag versturen',
  fouten: {
    verplicht: 'Vul dit veld in.',
    'te-kort': 'Vertel iets meer (minstens 20 tekens).',
    'te-lang': 'Dit is te lang.',
    ongeldig: 'Dit is geen geldige waarde.',
    'te-veel': 'Voeg hooguit 5 bestanden toe.',
    'te-groot': 'Een bestand is te groot (hooguit 5 MB per bestand, 15 MB samen).',
    type: 'Alleen jpg, png, webp, heic of pdf.',
  } satisfies Record<Fout, string>,
  foutVeld: {
    email: { ongeldig: 'Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.be.' },
    toestemming: { verplicht: 'Bevestig dat u kennis hebt genomen van de privacyverklaring.' },
  } as Partial<Record<Veld, Partial<Record<Fout, string>>>>,
  bedankt: {
    titel: 'Bedankt voor uw aanvraag',
    beschrijving: 'Uw aanvraag is goed ontvangen.',
    tekst: 'Uw aanvraag is goed ontvangen. Dank u wel voor uw interesse in Atelier Thomissen.',
    terug: 'Terug naar de startpagina',
  },
};

export type AanvraagTeksten = typeof nl;

const en: AanvraagTeksten = {
  titel: 'Request a bespoke piece',
  beschrijving:
    'Request bespoke furniture or interiors from Atelier Thomissen. Describe what you are looking for and add photos or a sketch if you like.',
  kicker: 'Request',
  intro:
    'Describe what you are looking for. The more Andy knows, the better he can judge what is possible. A request is non-binding and does not commit you to a purchase. Fields without “(optional)” are required.',
  nietActief:
    'This form does not currently send requests. For a non-binding quote, please contact us directly by email or telephone.',
  nietVerzonden:
    'Your request could not be sent. Please try again later; your text is still in the form, but please choose any attachments again.',
  teGroot: 'The attachments are too large in total (at most 15 MB). Choose smaller or fewer files.',
  teVeel:
    'Too many requests were just sent from this address. Please try again in about ten minutes.',
  bijlagenOpnieuw:
    'Had you chosen attachments? Please choose them again: the browser cannot keep them.',
  honeypot: 'Leave this field empty',
  foutTitel: 'Please check these fields',
  opdracht: 'Your project',
  soort: 'What would you like to have made?',
  soorten: {
    meubel: 'A piece of furniture (table, sideboard, desk …)',
    kast: 'A cabinet or built-in',
    interieur: 'Interior (bathroom, TV unit, wall panelling …)',
    trap: 'A staircase',
    anders: 'Something else',
  },
  omschrijving: 'Description',
  omschrijvingHint: 'What are you looking for, for which room, which wood or style?',
  afmetingen: 'Dimensions',
  afmetingenHint: 'For example “about 220 × 100 cm” or “not known yet”.',
  budget: 'Budget indication',
  budgetten: {
    onbekend: 'Not sure yet',
    'tot-2500': 'Up to € 2,500',
    '2500-5000': '€ 2,500 – € 5,000',
    '5000-10000': '€ 5,000 – € 10,000',
    'meer-10000': 'More than € 10,000',
  },
  termijn: 'Preferred timing',
  termijnen: {
    flexibel: 'No rush',
    'binnen-3-maanden': 'Within three months',
    'binnen-6-maanden': 'Within six months',
    later: 'Later',
  },
  plaats: 'Town and country',
  plaatsHint:
    'Live further away? The piece can be shipped; transport costs are paid by the customer.',
  bijlagen: 'Photos or sketch',
  bijlagenHint: 'Up to 5 files (jpg, png, webp, heic or pdf), each up to 5 MB and 15 MB in total.',
  contact: 'Your details',
  naam: 'Name',
  email: 'Email address',
  telefoon: 'Phone',
  toestemming: 'Privacy',
  toestemmingLabel:
    'I have read the privacy statement. Atelier Thomissen uses my details to respond to my request.',
  privacyLink: 'Read the privacy statement',
  verstuur: 'Send request',
  fouten: {
    verplicht: 'Please fill in this field.',
    'te-kort': 'Please tell a bit more (at least 20 characters).',
    'te-lang': 'This is too long.',
    ongeldig: 'This is not a valid value.',
    'te-veel': 'Add at most 5 files.',
    'te-groot': 'A file is too large (at most 5 MB per file, 15 MB in total).',
    type: 'Only jpg, png, webp, heic or pdf.',
  },
  foutVeld: {
    email: { ongeldig: 'Please enter a valid email address, for example name@example.com.' },
    toestemming: { verplicht: 'Please confirm that you have read the privacy statement.' },
  },
  bedankt: {
    titel: 'Thank you for your request',
    beschrijving: 'Your request has been received.',
    tekst: 'Your request has been received. Thank you for your interest in Atelier Thomissen.',
    terug: 'Back to the home page',
  },
};

export const AANVRAAG: Record<Taal, AanvraagTeksten> = { nl, en };

/** Foutmelding voor een veld: eerst een veldspecifieke tekst, anders de algemene. */
export function foutTekst(taal: Taal, veld: Veld, fout: Fout): string {
  const t = AANVRAAG[taal];
  return t.foutVeld[veld]?.[fout] ?? t.fouten[fout];
}
