import type { APIRoute } from 'astro';
import { inhoud } from '../lib/content/inhoud';
import { llmsFullTxt } from '../lib/seo/llms';

// llms-full.txt voor AI-assistenten (#33), gegenereerd uit de content (zonder voorbeeldinhoud).
export const GET: APIRoute = async ({ site }) =>
  new Response(llmsFullTxt(await inhoud(), site!.href), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
