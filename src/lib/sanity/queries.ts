// GROQ-queries voor de site. Sanity TypeGen leest de defineQuery-aanroepen en schrijft
// de resultaattypes naar sanity.types.ts (`pnpm --filter studio typegen`).
//
// Vertaalde velden komen als { nl, en } terug; de site kiest de taal (zie taal.ts).
// Nooit coalesce(en, nl): een ontbrekende vertaling mag niet stil Nederlands worden.
import { defineQuery } from 'groq';

const AFBEELDING = `{
  "asset": asset->{_id, url, metadata{lqip, dimensions{width, height}}},
  hotspot,
  crop,
  alt,
  bijschrift
}`;

// Verwijzingen naar andere documenten bevatten de velden die vertaling.ts nodig heeft
// om te bepalen of de pagina in een taal bestaat (zo ontstaan er geen dode links).
const PROJECT_LINK = `{_id, titel, slug, samenvatting, "fotos": fotos[]{alt}}`;
const DIENST_LINK = `{_id, titel, slug, kort, "afbeelding": afbeelding{alt}}`;

export const SITE_INSTELLINGEN_QUERY = defineQuery(`*[_id == "siteInstellingen"][0]{
  bedrijfsnaam,
  ondertitel,
  adres,
  geo,
  telefoon,
  email,
  kbo,
  werkgebied,
  openingstijden,
  youtubeKanaal,
  socials
}`);

export const DIENSTEN_QUERY = defineQuery(`*[_type == "dienst" && defined(slug.nl.current)]
  | order(volgorde asc, titel.nl asc, _id asc){
  _id,
  titel,
  slug,
  kort,
  omschrijving,
  verzending,
  icoon,
  "afbeelding": afbeelding${AFBEELDING},
  "projecten": projecten[defined(@->slug.nl.current)]->${PROJECT_LINK},
  "faq": faq[defined(@->_id)]->{_id, vraag, antwoord},
  seo
}`);

export const PROJECTEN_QUERY = defineQuery(`*[_type == "project" && defined(slug.nl.current)]
  | order(datum desc, _id asc){
  _id,
  titel,
  slug,
  samenvatting,
  verhaal,
  "fotos": fotos[]${AFBEELDING},
  "diensten": diensten[defined(@->slug.nl.current)]->${DIENST_LINK},
  materialen,
  afmetingen,
  plaats,
  datum,
  opAanvraag,
  uitgelicht,
  "video": video->{_id, titel, youtube, uploaddatum},
  seo
}`);

export const VIDEOS_QUERY = defineQuery(`*[_type == "video"] | order(uploaddatum desc, _id asc){
  _id,
  titel,
  youtube,
  beschrijving,
  duurSeconden,
  uploaddatum,
  "project": *[_type == "project" && video._ref == ^._id && defined(slug.nl.current)] | order(datum desc)[0]${PROJECT_LINK}
}`);

export const FAQ_QUERY = defineQuery(`*[_type == "faqItem"] | order(volgorde asc, _id asc){
  _id,
  vraag,
  antwoord
}`);

/** Alleen reviews waarvoor de klant toestemming gaf. */
export const REVIEWS_QUERY = defineQuery(`*[_type == "review" && toestemming == true]
  | order(datum desc){
  _id,
  naam,
  plaats,
  tekst,
  bron,
  bronUrl,
  datum,
  score,
  "project": project->${PROJECT_LINK}
}`);

export const REGIOS_QUERY =
  defineQuery(`*[_type == "regio" && defined(slug.nl.current)] | order(titel.nl asc, _id asc){
  _id,
  titel,
  slug,
  gemeenten,
  intro,
  "projecten": projecten[defined(@->slug.nl.current)]->${PROJECT_LINK},
  seo
}`);

export const PAGINAS_QUERY =
  defineQuery(`*[_type == "pagina" && defined(slug.nl.current)] | order(titel.nl asc, _id asc){
  _id,
  titel,
  slug,
  kort,
  inhoud,
  "afbeelding": afbeelding${AFBEELDING},
  seo
}`);
