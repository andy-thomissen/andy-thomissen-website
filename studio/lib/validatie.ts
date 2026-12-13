// Pure validatiefuncties voor de schema's (getest in validatie.test.ts).

/**
 * Belgisch ondernemingsnummer (KBO): 10 cijfers, beginnend met 0 of 1. De laatste
 * twee cijfers zijn 97 min (de eerste acht modulo 97). Spaties, punten en "BE" mogen.
 */
export function isKbo(invoer: string): boolean {
  const cijfers = invoer.replace(/^BE/i, '').replace(/[\s.]/g, '');
  if (!/^[01]\d{9}$/.test(cijfers)) return false;
  const basis = Number(cijfers.slice(0, 8));
  const controle = Number(cijfers.slice(8));
  return 97 - (basis % 97) === controle;
}

export { youtubeId } from '../../src/lib/youtube';

type NlEn = { nl?: unknown; en?: unknown } | undefined;

const heeftInhoud = (waarde: unknown): boolean => {
  if (typeof waarde === 'string') return waarde.trim().length > 0;
  if (Array.isArray(waarde)) return waarde.length > 0;
  if (waarde && typeof waarde === 'object' && 'current' in waarde) {
    return heeftInhoud((waarde as { current?: unknown }).current);
  }
  return false;
};

/** Validatie voor vertaalde velden: de Nederlandse waarde is verplicht. */
export function nlVerplicht(waarde: NlEn): true | string {
  return heeftInhoud(waarde?.nl) ? true : 'Vul de Nederlandse tekst in.';
}

/** Waarschuwing als een vertaalde tekst langer is dan `max` tekens (bijvoorbeeld meta-teksten). */
export function lengtePerTaal(max: number) {
  return (waarde: NlEn): true | string => {
    for (const taal of ['nl', 'en'] as const) {
      const tekst = waarde?.[taal];
      if (typeof tekst === 'string' && tekst.length > max) {
        return `${taal.toUpperCase()}: ${tekst.length} tekens, advies maximaal ${max}.`;
      }
    }
    return true;
  };
}
