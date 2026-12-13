// Cookieloze statistieken met Cloudflare Web Analytics (#36). Het beacon laadt alleen als
// er bij de build een sitetoken is (GitHub-variabele CF_BEACON_TOKEN, zie
// docs/handleidingen/hosting-cloudflare.md). Zonder token: geen statistieken, en de
// privacyverklaring noemt ze dan ook niet.

/**
 * Een bruikbaar sitetoken, of undefined. Bewust ruim (Cloudflare legt het formaat niet
 * vast; de tokens die we kennen zijn 32 hex-tekens), maar zonder tekens die in HTML of
 * JSON iets kunnen betekenen.
 */
export function beaconToken(waarde: string | undefined): string | undefined {
  const token = waarde?.trim();
  return token && /^[\w-]{16,64}$/.test(token) ? token : undefined;
}

/** De waarde van het attribuut data-cf-beacon. */
export const beaconConfig = (token: string) => JSON.stringify({ token });

/** Het token van deze build. */
export const BEACON_TOKEN = beaconToken(import.meta.env.PUBLIC_CF_BEACON_TOKEN);

if (import.meta.env.PUBLIC_CF_BEACON_TOKEN?.trim() && !BEACON_TOKEN) {
  // Niet stil uitzetten: een ongeldig token valt anders pas op in een leeg dashboard.
  console.warn('PUBLIC_CF_BEACON_TOKEN is gezet maar ongeldig: statistieken staan uit.');
}
