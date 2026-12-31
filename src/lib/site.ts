export const SITE_NAME = 'Atelier Thomissen';

/** Publieke basis-URL (#40). */
export const SITE_URL = 'https://atelierthomissen.be';

/**
 * Zolang de site niet gelanceerd is (#42), staan alle pagina's op noindex en toont de
 * site een melding "in opbouw" als er voorbeeldinhoud op staat.
 */
export const VOOR_LANCERING = false;

/**
 * Video's en het YouTube-kanaal staan voorlopig uit (#99). Weer aanzetten: op `true`, en
 * volg docs/features/99-videos-uit.md (videopagina's, privacytekst en Studio).
 */
export const VIDEOS_AAN: boolean = false;

/** Bouwt de documenttitel: "Pagina | Sitenaam", of alleen de sitenaam. */
export function pageTitle(title?: string): string {
  const trimmed = title?.trim();
  return trimmed ? `${trimmed} | ${SITE_NAME}` : SITE_NAME;
}
