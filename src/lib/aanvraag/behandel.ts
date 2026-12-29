// Afhandeling van het aanvraagformulier, aangeroepen vanuit de route (de enige plek
// waar status en redirect nog gezet kunnen worden, vóór het renderen begint).
import { LIMIETEN, valideerAanvraag, type Resultaat } from './validatie';
import { mailConfig, verwerkAanvraag } from './verwerk';
import { controleerTurnstile } from './turnstile';
import { Snelheidsbegrenzer } from './begrenzer';
import { bezoekersIp } from './ip';
import type { Fetcher } from './mail';
import type { Taal } from '../i18n/talen';

export const BEDANKT: Record<Taal, string> = {
  nl: '/aanvraag/bedankt/',
  en: '/en/request/thanks/',
};

export interface Afhandeling {
  /** Doorsturen naar de bedankpagina (303). */
  redirect?: string;
  status: number;
  resultaat?: Resultaat;
  nietVerzonden: boolean;
  actief: boolean;
  /** De upload was groter dan toegestaan (413). */
  teGroot?: boolean;
  /** Te veel aanvragen van hetzelfde adres (429). */
  teVeel?: boolean;
  /** Turnstile-sitekey als die is ingesteld (dan toont het formulier de widget). */
  turnstileSiteKey?: string;
}

/** Gedeeld per serverproces: hooguit 5 aanvragen per 10 minuten per IP-adres. */
const BEGRENZER = new Snelheidsbegrenzer(5, 10 * 60 * 1000);

interface Afhankelijkheden {
  fetcher: Fetcher;
  begrenzer: Snelheidsbegrenzer;
}

export async function behandelAanvraag(
  request: Request,
  taal: Taal,
  env: Record<string, unknown> | undefined,
  nu = Date.now(),
  deps: Afhankelijkheden = { fetcher: fetch, begrenzer: BEGRENZER },
): Promise<Afhandeling> {
  const config = mailConfig(env);
  const actief = config !== undefined;
  // De widget alleen tonen als ook het geheim er is: anders zou elke aanvraag stil
  // "niet geverifieerd" worden ondanks de widget.
  const siteKey = env?.TURNSTILE_SITE_KEY;
  const geheim = env?.TURNSTILE_SECRET;
  const turnstileSiteKey =
    typeof siteKey === 'string' && siteKey && typeof geheim === 'string' && geheim
      ? siteKey
      : undefined;
  const basis = { actief, turnstileSiteKey };
  if (request.method !== 'POST') return { status: 200, nietVerzonden: false, ...basis };
  // Te grote body: weigeren vóór het parsen (bijlagen + ruimte voor de tekstvelden).
  const lengte = Number(request.headers.get('content-length') ?? 0);
  if (lengte > LIMIETEN.bijlagenTotaalBytes + 1024 * 1024) {
    return { status: 413, nietVerzonden: false, ...basis, teGroot: true };
  }
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return { status: 400, nietVerzonden: false, ...basis };
  }
  const resultaat = valideerAanvraag(fd, nu);
  if (resultaat.aanvraag) {
    // Spam krijgt dezelfde bedankpagina, maar er wordt niets verstuurd.
    if (resultaat.spam) {
      return { redirect: BEDANKT[taal], status: 303, nietVerzonden: false, ...basis };
    }
    const ip = bezoekersIp(request.headers);
    if (!deps.begrenzer.toegestaan(ip, nu)) {
      return { status: 429, resultaat, nietVerzonden: false, ...basis, teVeel: true };
    }
    const token = fd.get('cf-turnstile-response');
    const turnstileOk = await controleerTurnstile(
      typeof token === 'string' ? token : undefined,
      typeof env?.TURNSTILE_SECRET === 'string' ? env.TURNSTILE_SECRET : undefined,
      ip,
      deps.fetcher,
    );
    const verwerking = await verwerkAanvraag(
      resultaat.aanvraag,
      config,
      { geverifieerd: turnstileOk && !resultaat.verdacht, taal },
      deps.fetcher,
    );
    if (verwerking.verzonden) {
      return { redirect: BEDANKT[taal], status: 303, nietVerzonden: false, ...basis };
    }
    return { status: 422, resultaat, nietVerzonden: true, ...basis };
  }
  return { status: 422, resultaat, nietVerzonden: false, ...basis };
}
