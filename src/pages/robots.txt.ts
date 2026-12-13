import type { APIRoute } from 'astro';
import { robotsTxt } from '../lib/seo/llms';

// Alles toegestaan, AI-crawlers expliciet welkom (#33), met de sitemap-index.
export const GET: APIRoute = ({ site }) =>
  new Response(robotsTxt(site!.href), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
