// YouTube-video-ID herkennen. Gedeeld door de site en de Studio (studio/lib/validatie.ts).

const ID = /^[\w-]{11}$/;

/** YouTube-video-ID uit een ID of een URL (watch, youtu.be, shorts, embed); anders null. */
export function youtubeId(invoer: string): string | null {
  const tekst = invoer.trim();
  if (ID.test(tekst)) return tekst;
  let url: URL;
  try {
    url = new URL(tekst);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, '');
  let kandidaat: string | null = null;
  if (host === 'youtu.be') kandidaat = url.pathname.slice(1);
  else if (host === 'youtube.com' || host === 'm.youtube.com') {
    kandidaat =
      url.searchParams.get('v') ??
      /^\/(?:shorts|embed|live)\/([^/]+)/.exec(url.pathname)?.[1] ??
      null;
  } else if (host === 'youtube-nocookie.com') {
    kandidaat = /^\/embed\/([^/]+)/.exec(url.pathname)?.[1] ?? null;
  }
  return kandidaat && ID.test(kandidaat) ? kandidaat : null;
}
