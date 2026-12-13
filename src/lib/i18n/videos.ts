// Teksten van de videopagina. NL in de u-vorm; EN vertaald door Claude, Andy leest na.
import type { Taal } from './talen';

const nl = {
  titel: 'Video’s',
  beschrijving: 'Video’s van Atelier Thomissen: zien hoe meubels en interieurs op maat ontstaan.',
  kicker: 'Op YouTube',
  intro: 'Kijk mee hoe meubels en interieurs op maat ontstaan, van ruw hout tot afgewerkt stuk.',
  leeg: 'Binnenkort verschijnen hier de eerste video’s.',
  bekijkProject: 'Bekijk het project',
  abonneerTitel: 'Volg Atelier Thomissen op YouTube',
  abonneerTekst: 'Abonneer u op het kanaal om nieuwe video’s niet te missen.',
  abonneerKnop: 'Naar het YouTube-kanaal',
  kanaalLink: 'Abonneer u op het YouTube-kanaal',
};

export type VideoTeksten = typeof nl;

const en: VideoTeksten = {
  titel: 'Videos',
  beschrijving: 'Videos by Atelier Thomissen: see how bespoke furniture and interiors are made.',
  kicker: 'On YouTube',
  intro: 'Watch how bespoke furniture and interiors are made, from rough timber to finished piece.',
  leeg: 'The first videos will appear here soon.',
  bekijkProject: 'View the project',
  abonneerTitel: 'Follow Atelier Thomissen on YouTube',
  abonneerTekst: 'Subscribe to the channel so you don’t miss new videos.',
  abonneerKnop: 'Go to the YouTube channel',
  kanaalLink: 'Subscribe to the YouTube channel',
};

export const VIDEOS: Record<Taal, VideoTeksten> = { nl, en };
