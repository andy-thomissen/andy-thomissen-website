// Mail aan Andy via Resend (gratis laag). Tot het eigen domein geverifieerd is (#40),
// mag Resend alleen naar het eigen accountadres mailen: dat is precies Andy.
// Er wordt niets opgeslagen: de aanvraag gaat rechtstreeks in de mail.
import type { Aanvraag } from './validatie';
import type { MailConfig } from './verwerk';

export type Fetcher = (url: string, init: RequestInit) => Promise<Response>;

const AFZENDER = 'Atelier Thomissen <onboarding@resend.dev>';

/** Eén regel, zonder regeleinden (onderwerp en namen). */
const regel = (t: string) => t.replace(/[\r\n]+/g, ' ').trim();

/** Bestandsnaam zonder pad of regeleinden; nooit leeg. */
export const bestandsnaam = (naam: string) => regel(naam.split(/[\\/]/).pop() ?? '') || 'bijlage';

export function mailVoorAndy(aanvraag: Aanvraag, { geverifieerd }: { geverifieerd: boolean }) {
  const markering = geverifieerd ? '' : '[niet geverifieerd] ';
  const onderwerp = regel(`${markering}Nieuwe aanvraag: ${aanvraag.soort} – ${aanvraag.naam}`);
  const tekst = [
    geverifieerd
      ? 'Nieuwe aanvraag via de website.'
      : 'Nieuwe aanvraag via de website. Let op: niet geverifieerd (geen Turnstile-controle), mogelijk spam.',
    '',
    `Soort: ${aanvraag.soort}`,
    `Omschrijving:\n${aanvraag.omschrijving}`,
    `Afmetingen: ${aanvraag.afmetingen ?? '-'}`,
    `Budget: ${aanvraag.budget}`,
    `Termijn: ${aanvraag.termijn}`,
    `Plaats en land: ${aanvraag.plaats}`,
    '',
    `Naam: ${regel(aanvraag.naam)}`,
    `E-mail: ${aanvraag.email}`,
    `Telefoon: ${aanvraag.telefoon ?? '-'}`,
    '',
    `Bijlagen: ${aanvraag.bijlagen.map((b) => bestandsnaam(b.name)).join(', ') || '-'}`,
    '',
    'Beantwoorden van deze mail gaat rechtstreeks naar de aanvrager.',
  ].join('\n');
  return { onderwerp, tekst };
}

/**
 * Bytes naar base64. Native (`toBase64`) als de runtime dat kent: sneller en zuiniger.
 * Anders in stukken via btoa (geen stack-overflow bij grote bestanden).
 */
export function base64(bytes: Uint8Array): string {
  const native = (bytes as Uint8Array & { toBase64?: () => string }).toBase64;
  if (typeof native === 'function') return native.call(bytes);
  let binair = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binair += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binair);
}

export async function verstuurViaResend(
  aanvraag: Aanvraag,
  config: MailConfig,
  opties: { geverifieerd: boolean },
  fetcher: Fetcher = fetch,
): Promise<boolean> {
  const { onderwerp, tekst } = mailVoorAndy(aanvraag, opties);
  // Eén voor één, zodat niet alle bijlagen tegelijk dubbel in het geheugen staan.
  const attachments: { filename: string; content: string }[] = [];
  for (const b of aanvraag.bijlagen) {
    attachments.push({
      filename: bestandsnaam(b.name),
      content: base64(new Uint8Array(await b.arrayBuffer())),
    });
  }
  try {
    const antwoord = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.apiSleutel}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: AFZENDER,
        to: [config.ontvanger],
        reply_to: aanvraag.email,
        subject: onderwerp,
        text: tekst,
        attachments,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!antwoord.ok) {
      // Alleen status en foutnaam loggen (zichtbaar in Cloudflare → Workers → Logs):
      // geen sleutel, geen adressen, geen inhoud van de aanvraag.
      const fout = (await antwoord.json().catch(() => ({}))) as { name?: string };
      console.error(
        `Resend weigerde de mail: status ${antwoord.status}, ${fout.name ?? 'onbekend'}`,
      );
    }
    return antwoord.ok;
  } catch (fout) {
    console.error(`Resend niet bereikbaar: ${fout instanceof Error ? fout.name : 'onbekend'}`);
    return false;
  }
}
