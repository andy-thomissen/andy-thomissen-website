// Tijdelijke voorbeeldbeelden (public/voorbeeld/, gemaakt met scripts/voorbeeld/genereer.mjs).
// Ze dragen zichtbaar het label "Voorbeeldbeeld" en worden vervangen door echte foto's.
import type { BeeldBronnen } from './sanity/beeld';

export const VOORBEELDEN = [
  'tafel',
  'kast',
  'trap',
  'verbinding',
  'werkplaats',
  'dressoir',
] as const;
export type Voorbeeld = (typeof VOORBEELDEN)[number];

const BREEDTE = 1600;
const HOOGTE = 1200;

/** Bronnen voor de beeldcomponent. Een SVG schaalt zelf, dus één bron volstaat. */
export function voorbeeldBeeld(naam: Voorbeeld): BeeldBronnen {
  const src = `/voorbeeld/${naam}.svg`;
  return {
    src,
    srcset: `${src} ${BREEDTE}w`,
    breedte: BREEDTE,
    hoogte: HOOGTE,
    positie: '50% 50%',
  };
}
