// Verwerking van een geldige aanvraag. Zonder mailconfiguratie (secrets in Cloudflare)
// is het formulier "niet actief": dan wordt eerlijk gemeld dat er niets verstuurd is.
import type { Aanvraag } from './validatie';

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
  _aanvraag: Aanvraag,
  config: MailConfig | undefined,
): Promise<Verwerking> {
  if (!config) return { verzonden: false, reden: 'niet-actief' };
  // Het versturen zelf volgt in #31.
  return { verzonden: false, reden: 'niet-actief' };
}
