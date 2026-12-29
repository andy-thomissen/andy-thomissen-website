import { isIP } from 'node:net';

/**
 * Het adres van de bezoeker achter de proxy van Hostinger, voor de snelheidsbegrenzer en
 * Turnstile. Een bezoeker kan deze header zelf meesturen: het is een rem op simpele spam,
 * geen harde beveiliging. Zonder bruikbaar adres liever niet begrenzen dan alle bezoekers
 * samen één limiet geven.
 */
export function bezoekersIp(headers: Headers): string | undefined {
  const ip = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (!ip || !isIP(ip) || ip.startsWith('127.') || ip === '::1') return undefined;
  return ip;
}
