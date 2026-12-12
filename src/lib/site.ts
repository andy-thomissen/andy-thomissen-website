export const SITE_NAME = 'Andy Thomissen Schrijnwerk';

/** Bouwt de documenttitel: "Pagina | Sitenaam", of alleen de sitenaam. */
export function pageTitle(title?: string): string {
  const trimmed = title?.trim();
  return trimmed ? `${trimmed} | ${SITE_NAME}` : SITE_NAME;
}
