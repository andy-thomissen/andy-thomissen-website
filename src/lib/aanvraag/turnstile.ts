// Cloudflare Turnstile: server-side controle van het token. Zonder token (bijvoorbeeld
// zonder JavaScript) of bij een fout wordt de aanvraag NIET geweigerd, maar als "niet
// geverifieerd" gemarkeerd in de mail aan Andy (ontwerp 5.5).
import type { Fetcher } from './mail';

export async function controleerTurnstile(
  token: string | undefined,
  geheim: string | undefined,
  ip: string | undefined,
  fetcher: Fetcher = fetch,
): Promise<boolean> {
  if (!token || !geheim) return false;
  const fd = new FormData();
  fd.set('secret', geheim);
  fd.set('response', token);
  if (ip) fd.set('remoteip', ip);
  try {
    const antwoord = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: fd,
      signal: AbortSignal.timeout(5000),
    });
    const data = (await antwoord.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
