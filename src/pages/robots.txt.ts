import type { APIRoute } from 'astro';

// Alles toegestaan; de sitemap-index wordt vermeld. Expliciete regels voor AI-crawlers volgen in #33.
export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      'User-agent: *',
      'Allow: /',
      '',
      `Sitemap: ${new URL('/sitemap-index.xml', site).href}`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
