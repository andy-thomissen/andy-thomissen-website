// Lanceringspoort (#42): wat de lancering tegenhoudt. De test in lancering.test.ts
// draait deze controle op de echte site zodra VOOR_LANCERING op false staat. De
// voorbeeldinhoud bewaakt de build zelf al (controleerLancering).

export interface LanceringsInvoer {
  siteUrl: string;
  /** Teksten die op de site staan en geen placeholders mogen bevatten. */
  teksten: string[];
  /** De conceptmelding van de privacyverklaring (leeg = definitief). */
  concept: string;
}

export function lanceringsBlokkades({ siteUrl, teksten, concept }: LanceringsInvoer): string[] {
  const blokkades: string[] = [];
  const { protocol, hostname } = new URL(siteUrl);
  const tijdelijk = /(^|\.)(workers\.dev|pages\.dev)$|^localhost$|^127\./.test(hostname);
  if (protocol !== 'https:' || tijdelijk) {
    blokkades.push(
      `SITE_URL is geen definitief https-adres (${siteUrl}); zie docs/handleidingen/domein.md`,
    );
  }
  // Alles tussen vierkante haken telt als placeholder. Een echte tekst met [sic] of [...]
  // zou ook blokkeren; schrijf die dan anders.
  for (const t of teksten) {
    for (const placeholder of t.match(/\[[^\]]*\]/g) ?? []) {
      blokkades.push(`placeholder in een tekst: ${placeholder}`);
    }
  }
  if (concept.trim()) {
    blokkades.push('de privacyverklaring is nog als concept gemarkeerd');
  }
  return blokkades;
}
