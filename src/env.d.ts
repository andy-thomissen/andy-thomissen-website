// Typen voor de Cloudflare Workers-runtime (alleen wat de site gebruikt).
declare module 'cloudflare:workers' {
  /** Omgevingsvariabelen en secrets van de Worker (zie docs/handleidingen/aanvraag.md). */
  export const env: Record<string, unknown>;
}

interface ImportMetaEnv {
  /** Sitetoken van Cloudflare Web Analytics (#36); leeg = geen statistieken. */
  readonly PUBLIC_CF_BEACON_TOKEN?: string;
}
