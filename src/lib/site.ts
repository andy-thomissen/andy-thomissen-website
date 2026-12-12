export const SITE_NAME = 'Atelier Thomissen';

/** Publieke basis-URL. Tijdelijk het workers.dev-adres; wordt atelierthomissen.be bij #40. */
export const SITE_URL = 'https://andy-thomissen-website.andy-thomissen.workers.dev';

/** Bouwt de documenttitel: "Pagina | Sitenaam", of alleen de sitenaam. */
export function pageTitle(title?: string): string {
  const trimmed = title?.trim();
  return trimmed ? `${trimmed} | ${SITE_NAME}` : SITE_NAME;
}
