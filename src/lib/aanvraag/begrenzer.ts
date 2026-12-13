// Eenvoudige snelheidsbegrenzing per IP-adres, in het geheugen van de Worker-isolate.
// Niet waterdicht (elke isolate heeft een eigen geheugen), wel een rem op simpele
// herhaalde spam. Een Cloudflare-regel in het dashboard kan dit aanvullen
// (zie docs/handleidingen/aanvraag.md).
export class Snelheidsbegrenzer {
  private readonly verzoeken = new Map<string, number[]>();

  constructor(
    private readonly maximum: number,
    private readonly vensterMs: number,
  ) {}

  /** Mag dit adres nu nog een aanvraag doen? Telt de aanvraag mee als ze mag. */
  toegestaan(ip: string | undefined, nu = Date.now()): boolean {
    if (!ip) return true;
    const recent = (this.verzoeken.get(ip) ?? []).filter((t) => nu - t < this.vensterMs);
    if (recent.length >= this.maximum) {
      this.verzoeken.set(ip, recent);
      return false;
    }
    recent.push(nu);
    this.verzoeken.set(ip, recent);
    // Harde geheugengrens: boven 1000 adressen eerst de verlopen, dan de oudste weg
    // (een Map houdt de invoegvolgorde bij).
    if (this.verzoeken.size > 1000) {
      for (const [sleutel, tijden] of this.verzoeken) {
        if (tijden.every((t) => nu - t >= this.vensterMs)) this.verzoeken.delete(sleutel);
      }
      while (this.verzoeken.size > 1000) {
        const oudste = this.verzoeken.keys().next().value;
        if (oudste === undefined) break;
        this.verzoeken.delete(oudste);
      }
    }
    return true;
  }
}
