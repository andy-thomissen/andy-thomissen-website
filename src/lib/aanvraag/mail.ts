// Mail aan Andy via Resend (gratis laag). Tot het eigen domein geverifieerd is (#40),
// mag Resend alleen naar het eigen accountadres mailen: dat is precies Andy.
// Er wordt niets opgeslagen: de aanvraag gaat rechtstreeks in de mail.
import type { Aanvraag } from './validatie';
import type { MailConfig } from './verwerk';

export type Fetcher = (url: string, init: RequestInit) => Promise<Response>;

const AFZENDER = 'Atelier Thomissen <onboarding@resend.dev>';

/** Eén regel, zonder regeleinden (onderwerp en namen). */
const regel = (t: string) => t.replace(/[\r\n]+/g, ' ').trim();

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
    `Bijlagen: ${aanvraag.bijlagen.map((b) => b.name).join(', ') || '-'}`,
    '',
    'Beantwoorden van deze mail gaat rechtstreeks naar de aanvrager.',
  ].join('\n');
  return { onderwerp, tekst };
}

/** Bytes naar base64, in stukken (geen stack-overflow bij grote bestanden). */
function base64(bytes: Uint8Array): string {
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
  const attachments = await Promise.all(
    aanvraag.bijlagen.map(async (b) => ({
      // Alleen de bestandsnaam, zonder pad of regeleinden.
      filename: regel(b.name.split(/[\\/]/).pop() ?? 'bijlage'),
      content: base64(new Uint8Array(await b.arrayBuffer())),
    })),
  );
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
    });
    return antwoord.ok;
  } catch {
    return false;
  }
}
