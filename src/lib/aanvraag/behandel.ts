// Afhandeling van het aanvraagformulier, aangeroepen vanuit de route (de enige plek
// waar status en redirect nog gezet kunnen worden, vóór het renderen begint).
import { valideerAanvraag, type Resultaat } from './validatie';
import { mailConfig, verwerkAanvraag } from './verwerk';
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
}

export async function behandelAanvraag(
  request: Request,
  taal: Taal,
  env: Record<string, unknown> | undefined,
  nu = Date.now(),
): Promise<Afhandeling> {
  const config = mailConfig(env);
  const actief = config !== undefined;
  if (request.method !== 'POST') return { status: 200, nietVerzonden: false, actief };
  const resultaat = valideerAanvraag(await request.formData(), nu);
  if (resultaat.aanvraag) {
    // Spam krijgt dezelfde bedankpagina, maar er wordt niets verstuurd.
    if (resultaat.spam)
      return { redirect: BEDANKT[taal], status: 303, nietVerzonden: false, actief };
    const verwerking = await verwerkAanvraag(resultaat.aanvraag, config);
    if (verwerking.verzonden)
      return { redirect: BEDANKT[taal], status: 303, nietVerzonden: false, actief };
    return { status: 422, resultaat, nietVerzonden: true, actief };
  }
  return { status: 422, resultaat, nietVerzonden: false, actief };
}
