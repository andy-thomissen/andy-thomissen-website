// Cookieloze statistieken met Cloudflare Web Analytics (#36). Het beacon laadt alleen als
// er bij de build een sitetoken is (GitHub-variabele CF_BEACON_TOKEN, zie
// docs/handleidingen/hosting-cloudflare.md). Zonder token: geen statistieken, en de
// privacyverklaring noemt ze dan ook niet.

/** Een geldig sitetoken (32 hexadecimale tekens), of undefined. */
export function beaconToken(waarde: string | undefined): string | undefined {
  const token = waarde?.trim();
  return token && /^[0-9a-f]{32}$/i.test(token) ? token : undefined;
}

/** De waarde van het attribuut data-cf-beacon. */
export const beaconConfig = (token: string) => JSON.stringify({ token });

/** Het token van deze build. */
export const BEACON_TOKEN = beaconToken(import.meta.env.PUBLIC_CF_BEACON_TOKEN);
