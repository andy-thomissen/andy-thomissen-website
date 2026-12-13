// Welke vertaalde velden per type in elke gepubliceerde taal gevuld moeten zijn.
// Pagina's (taalPaden) en links (padIn) gebruiken dezelfde lijst, zodat een link
// alleen verschijnt als de pagina in die taal ook echt gebouwd wordt.
type Of<T> = T | null | undefined;
type Veld = Of<{ nl?: unknown; en?: unknown }>;
type MetAlt = Of<{ alt?: Veld }>;

const altVan = (beeld: MetAlt): Veld[] => (beeld ? [beeld.alt] : []);

export const VEREIST = {
  project: (d: { titel?: Veld; samenvatting?: Veld; fotos?: Of<MetAlt[]> }): Veld[] => [
    d.titel,
    d.samenvatting,
    ...(d.fotos ?? []).flatMap(altVan),
  ],
  dienst: (d: { titel?: Veld; kort?: Veld; afbeelding?: MetAlt }): Veld[] => [
    d.titel,
    d.kort,
    ...altVan(d.afbeelding),
  ],
  regio: (d: { titel?: Veld; intro?: Veld }): Veld[] => [d.titel, d.intro],
  pagina: (d: { titel?: Veld; inhoud?: Veld; afbeelding?: MetAlt }): Veld[] => [
    d.titel,
    d.inhoud,
    ...altVan(d.afbeelding),
  ],
  faqItem: (d: { vraag?: Veld; antwoord?: Veld }): Veld[] => [d.vraag, d.antwoord],
};
