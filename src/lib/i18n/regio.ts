// Teksten van de regiopagina's. NL in de u-vorm; EN door Claude, Andy leest na.
import type { Taal } from './talen';

const nl = {
  kicker: 'Werkgebied',
  beschrijving: (regio: string) =>
    `Atelier Thomissen in ${regio}: schrijnwerk, meubels en interieurs op maat.`,
  gemeenten: 'Gemeenten',
  projecten: (regio: string) => `Projecten in ${regio}`,
  diensten: 'Diensten',
};

export type RegioTeksten = typeof nl;

const en: RegioTeksten = {
  kicker: 'Service area',
  beschrijving: (regio: string) =>
    `Atelier Thomissen in ${regio}: joinery, bespoke furniture and interiors.`,
  gemeenten: 'Municipalities',
  projecten: (regio: string) => `Projects in ${regio}`,
  diensten: 'Services',
};

export const REGIO: Record<Taal, RegioTeksten> = { nl, en };
