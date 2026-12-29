// Actuele leeftijd voor de pagina Over Andy: berekend per verzoek, zodat ze ook klopt als de
// site lang niet opnieuw gebouwd is. Geeft alleen het getal, nooit de geboortedatum.
import type { APIRoute } from 'astro';
import { leeftijdAndy } from '../lib/leeftijd';

export const prerender = false;

export const GET: APIRoute = () =>
  Response.json(
    { leeftijd: leeftijdAndy() },
    { headers: { 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex' } },
  );
