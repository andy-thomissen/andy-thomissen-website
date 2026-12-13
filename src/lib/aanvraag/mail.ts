// Mail aan Andy via Resend (gratis laag). Tot het eigen domein geverifieerd is (#40),
// mag Resend alleen naar het eigen accountadres mailen: dat is precies Andy.
// Er wordt niets opgeslagen: de aanvraag gaat rechtstreeks in de mail.
import type { Aanvraag } from './validatie';
import type { MailConfig } from './verwerk';
import type { Taal } from '../i18n/talen';

export type Fetcher = (url: string, init: RequestInit) => Promise<Response>;

/** Testadres van Resend: werkt zonder eigen domein, maar alleen naar het eigen account. */
const TEST_AFZENDER = 'Atelier Thomissen <onboarding@resend.dev>';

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
        from: config.afzender ?? TEST_AFZENDER,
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

const BEVESTIGING: Record<Taal, { onderwerp: string; tekst: (naam: string) => string }> = {
  nl: {
    onderwerp: 'Uw aanvraag bij Atelier Thomissen is ontvangen',
    tekst: (naam) =>
      [
        `Beste ${naam},`,
        '',
        'Bedankt voor uw aanvraag. Andy Thomissen heeft ze goed ontvangen en neemt zo snel mogelijk contact met u op.',
        '',
        'Dit is een automatisch bericht.',
        '',
        'Met vriendelijke groet,',
        'Atelier Thomissen',
      ].join('\n'),
  },
  en: {
    onderwerp: 'Your request to Atelier Thomissen has been received',
    tekst: (naam) =>
      [
        `Dear ${naam},`,
        '',
        'Thank you for your request. Andy Thomissen has received it and will get back to you as soon as possible.',
        '',
        'This is an automated message.',
        '',
        'Kind regards,',
        'Atelier Thomissen',
      ].join('\n'),
  },
};

/** Korte bevestiging voor de aanvrager. Herhaalt bewust geen vrije tekst uit het formulier. */
export function bevestigingVoorAanvrager(aanvraag: Aanvraag, taal: Taal) {
  const b = BEVESTIGING[taal];
  return { onderwerp: b.onderwerp, tekst: b.tekst(regel(aanvraag.naam)) };
}

export async function verstuurBevestiging(
  aanvraag: Aanvraag,
  afzender: string,
  apiSleutel: string,
  taal: Taal,
  fetcher: Fetcher = fetch,
): Promise<boolean> {
  const { onderwerp, tekst } = bevestigingVoorAanvrager(aanvraag, taal);
  try {
    const antwoord = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiSleutel}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: afzender,
        to: [aanvraag.email],
        subject: onderwerp,
        text: tekst,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!antwoord.ok) console.error(`Bevestiging niet verstuurd: status ${antwoord.status}`);
    return antwoord.ok;
  } catch (fout) {
    console.error(`Bevestiging niet verstuurd: ${fout instanceof Error ? fout.name : 'onbekend'}`);
    return false;
  }
}
