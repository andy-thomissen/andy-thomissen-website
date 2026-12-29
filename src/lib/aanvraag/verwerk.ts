// Verwerking van een geldige aanvraag. Zonder mailconfiguratie (omgevingsvariabelen bij Hostinger)
// is het formulier "niet actief": dan wordt eerlijk gemeld dat er niets verstuurd is.
import type { Aanvraag } from './validatie';
import { verstuurBevestiging, verstuurViaResend, type Fetcher } from './mail';
import type { Taal } from '../i18n/talen';

export interface MailConfig {
  apiSleutel: string;
  ontvanger: string;
  /**
   * Afzender op het eigen, bij Resend geverifieerde domein (#40), bijvoorbeeld
   * "Atelier Thomissen <aanvraag@atelierthomissen.be>". Zonder: het testadres van Resend,
   * en geen bevestiging aan de aanvrager (dat mag Resend dan niet).
   */
  afzender?: string;
}

const ADRES = String.raw`[^\s@<>",]+@[^\s@<>",]+\.[^\s@<>",]+`;
const AFZENDER = new RegExp(String.raw`^(?:${ADRES}|[^<>\r\n"]{1,60} <${ADRES}>)$`);

/** Een bruikbare afzender ("Naam <adres>" of een kaal adres), of undefined. */
export function geldigeAfzender(waarde: unknown): string | undefined {
  return typeof waarde === 'string' && AFZENDER.test(waarde.trim()) ? waarde.trim() : undefined;
}

export type Verwerking = { verzonden: true } | { verzonden: false; reden: 'niet-actief' | 'fout' };

/** Mailconfiguratie uit de omgeving, of undefined als die (nog) ontbreekt. */
export function mailConfig(env: Record<string, unknown> | undefined): MailConfig | undefined {
  const apiSleutel = env?.RESEND_API_KEY;
  const ontvanger = env?.AANVRAAG_ONTVANGER;
  return typeof apiSleutel === 'string' && apiSleutel && typeof ontvanger === 'string' && ontvanger
    ? { apiSleutel, ontvanger, afzender: geldigeAfzender(env?.AANVRAAG_AFZENDER) }
    : undefined;
}

export async function verwerkAanvraag(
  aanvraag: Aanvraag,
  config: MailConfig | undefined,
  opties: { geverifieerd: boolean; taal?: Taal },
  fetcher: Fetcher = fetch,
): Promise<Verwerking> {
  if (!config) return { verzonden: false, reden: 'niet-actief' };
  const ok = await verstuurViaResend(aanvraag, config, opties, fetcher);
  if (!ok) return { verzonden: false, reden: 'fout' };
  // Alleen na een geslaagde controle: anders kan iedereen via het formulier mails naar
  // willekeurige adressen laten sturen. Een mislukte bevestiging maakt de aanvraag niet
  // ongedaan (Andy heeft ze al).
  if (config.afzender && opties.geverifieerd) {
    await verstuurBevestiging(
      aanvraag,
      config.afzender,
      config.apiSleutel,
      opties.taal ?? 'nl',
      fetcher,
    );
  }
  return { verzonden: true };
}
