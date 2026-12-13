import type { APIRoute } from 'astro';
import { inhoud } from '../lib/content/inhoud';
import { llmsTxt } from '../lib/seo/llms';

// llms.txt voor AI-assistenten (#33), gegenereerd uit de content (zonder voorbeeldinhoud).
export const GET: APIRoute = async ({ site }) =>
  new Response(llmsTxt(await inhoud(), site!.href), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
