// Verwerking van een geldige aanvraag. Zonder mailconfiguratie (secrets in Cloudflare)
// is het formulier "niet actief": dan wordt eerlijk gemeld dat er niets verstuurd is.
import type { Aanvraag } from './validatie';
import { verstuurViaResend, type Fetcher } from './mail';

export interface MailConfig {
  apiSleutel: string;
  ontvanger: string;
}

export type Verwerking = { verzonden: true } | { verzonden: false; reden: 'niet-actief' | 'fout' };

/** Mailconfiguratie uit de omgeving, of undefined als die (nog) ontbreekt. */
export function mailConfig(env: Record<string, unknown> | undefined): MailConfig | undefined {
  const apiSleutel = env?.RESEND_API_KEY;
  const ontvanger = env?.AANVRAAG_ONTVANGER;
  return typeof apiSleutel === 'string' && apiSleutel && typeof ontvanger === 'string' && ontvanger
    ? { apiSleutel, ontvanger }
    : undefined;
}

export async function verwerkAanvraag(
  aanvraag: Aanvraag,
  config: MailConfig | undefined,
  opties: { geverifieerd: boolean },
  fetcher: Fetcher = fetch,
): Promise<Verwerking> {
  if (!config) return { verzonden: false, reden: 'niet-actief' };
  const ok = await verstuurViaResend(aanvraag, config, opties, fetcher);
  return ok ? { verzonden: true } : { verzonden: false, reden: 'fout' };
}
