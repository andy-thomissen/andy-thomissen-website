import { afbeelding } from './objecten/afbeelding';
import { seo } from './objecten/seo';
import { langeTekstNlEn, rijkeTekstNlEn, slugNlEn, tekstNlEn } from './objecten/vertaald';
import { dienst } from './documenten/dienst';
import { project } from './documenten/project';
import { video } from './documenten/video';
import { faqItem, pagina, regio, review } from './documenten/overig';
import { siteInstellingen } from './documenten/siteInstellingen';

export const schemaTypes = [
  // Objecten
  tekstNlEn,
  langeTekstNlEn,
  rijkeTekstNlEn,
  slugNlEn,
  afbeelding,
  seo,
  // Documenten
  dienst,
  project,
  video,
  faqItem,
  review,
  regio,
  pagina,
  siteInstellingen,
];
