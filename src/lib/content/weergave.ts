// Van content naar wat componenten nodig hebben.
import { beeldBronnen, type BeeldBronnen, type BeeldInvoer } from '../sanity/beeld';
import { voorbeeldBeeld, type Voorbeeld } from '../voorbeeld';
import { inTaal, slugIn } from '../sanity/taal';
import { youtubeId } from '../youtube';
import { TALEN, type Taal } from '../i18n/talen';
import type { IcoonNaam } from '../../components/icoon/iconen';
import { ROUTES, detailPad } from './routes';
import type { Alternatieven } from '../i18n/alternatieven';
import type { Dienst, FaqItem, Project, Video } from './inhoud';

type MetVoorbeeld = BeeldInvoer & { voorbeeld?: Voorbeeld };

/** Bronnen voor een beeld uit Sanity of een voorbeeldbeeld; null als er geen beeld is. */
export function beeldVan(beeld: MetVoorbeeld | null | undefined): BeeldBronnen | null {
  if (!beeld) return null;
  if (beeld.voorbeeld) return voorbeeldBeeld(beeld.voorbeeld);
  return beeldBronnen(beeld);
}

export interface DienstKaartData {
  id: string;
  href: string;
  titel: string;
  kort: string;
  icoon?: IcoonNaam;
}

/** Kaarten voor diensten die in deze taal bestaan. */
export function dienstKaarten(diensten: Dienst[], taal: Taal): DienstKaartData[] {
  return diensten.flatMap((d) => {
    const href = detailPad('diensten', d, taal);
    const titel = inTaal(d.titel, taal);
    if (!href || !titel) return [];
    return [
      { id: d._id, href, titel, kort: inTaal(d.kort, taal) ?? '', icoon: d.icoon ?? undefined },
    ];
  });
}

export interface ProjectKaartData {
  id: string;
  href: string;
  titel: string;
  samenvatting?: string;
  meta: string[];
  bronnen: BeeldBronnen | null;
  alt: string;
}

/** Naam voor de pagina-overgang van een projectfoto: uniek per pagina, geldig als CSS-naam. */
export const overgangNaam = (id: string) => `project-${id.replace(/[^\w-]/g, '-')}`;

/** Kaarten voor projecten die in deze taal bestaan. */
export function projectKaarten(projecten: Project[], taal: Taal): ProjectKaartData[] {
  return projecten.flatMap((p) => {
    const href = detailPad('projecten', p, taal);
    const titel = inTaal(p.titel, taal);
    if (!href || !titel) return [];
    const hoofdfoto = p.fotos[0] as MetVoorbeeld | undefined;
    const meta = [
      ...(p.materialen ?? []).flatMap((m) => inTaal(m, taal) ?? []),
      ...(p.plaats ? [p.plaats] : []),
    ];
    return [
      {
        id: p._id,
        href,
        titel,
        samenvatting: inTaal(p.samenvatting, taal),
        meta,
        bronnen: beeldVan(hoofdfoto),
        alt: inTaal(p.fotos[0]?.alt, taal) ?? '',
      },
    ];
  });
}

/** Projecten bij een dienst: eerst de kenmerkende (uit Sanity), dan de rest die naar de dienst verwijst. */
export function projectenVoorDienst(dienst: Dienst, projecten: Project[]): Project[] {
  const perId = new Map(projecten.map((p) => [p._id, p]));
  const kenmerkend = (dienst.projecten ?? []).flatMap((link) => perId.get(link._id) ?? []);
  const overige = projecten.filter(
    (p) => p.diensten.some((d) => d._id === dienst._id) && !kenmerkend.includes(p),
  );
  return [...kenmerkend, ...overige];
}

/** Vragen en antwoorden die in deze taal volledig zijn. */
export function faqItems(items: Pick<FaqItem, 'vraag' | 'antwoord'>[], taal: Taal) {
  return items.flatMap((f) => {
    const vraag = inTaal(f.vraag, taal);
    const antwoord = inTaal(f.antwoord, taal);
    return vraag && antwoord ? [{ vraag, antwoord }] : [];
  });
}

/** Voorbeeldinhoud (zie voorbeeld-inhoud.ts) herkennen, bijvoorbeeld om geen data te tonen. */
export const isVoorbeeld = (doc: { _id: string }) => doc._id.startsWith('voorbeeld-');

/** Filterpagina's per dienst: alleen diensten met minstens één project in deze taal. */
export function filterPaden(diensten: Dienst[], projecten: Project[], taal: Taal) {
  return diensten.flatMap((d) => {
    const slug = slugIn(d.slug, taal);
    const titel = inTaal(d.titel, taal);
    if (!slug || !titel || !detailPad('diensten', d, taal)) return [];
    const projectIds = projecten
      .filter((p) => p.diensten.some((x) => x._id === d._id) && detailPad('projecten', p, taal))
      .map((p) => p._id);
    if (projectIds.length === 0) return [];
    const alternatieven: Alternatieven = {};
    for (const t of TALEN) {
      const s = slugIn(d.slug, t);
      const heeft = projecten.some(
        (p) => p.diensten.some((x) => x._id === d._id) && detailPad('projecten', p, t),
      );
      if (s && heeft && detailPad('diensten', d, t)) {
        alternatieven[t] = `${ROUTES.projectenPerDienst[t]}${s}/`;
      }
    }
    return [
      { params: { dienst: slug }, props: { dienstId: d._id, titel, projectIds, alternatieven } },
    ];
  });
}

/**
 * Andere projecten die in deze taal bestaan: eerst met een gedeelde dienst, dan de
 * nieuwste; hooguit drie. (Eerst op taal filteren, dan pas inkorten.)
 */
export function gerelateerdeProjecten(
  project: Project,
  projecten: Project[],
  taal: Taal,
): Project[] {
  const eigen = new Set(project.diensten.map((d) => d._id));
  const anderen = projecten.filter(
    (p) => p._id !== project._id && detailPad('projecten', p, taal) !== undefined,
  );
  const verwant = anderen.filter((p) => p.diensten.some((d) => eigen.has(d._id)));
  const rest = anderen.filter((p) => !verwant.includes(p));
  return [...verwant, ...rest].slice(0, 3);
}

/** Galerij-items van een project (beelden zonder bron vallen weg). */
export function projectGalerij(project: Project, taal: Taal) {
  return project.fotos.flatMap((foto) => {
    const bronnen = beeldVan(foto as MetVoorbeeld);
    if (!bronnen) return [];
    return [
      {
        bronnen,
        alt: inTaal(foto.alt, taal) ?? '',
        bijschrift: inTaal(foto.bijschrift, taal),
      },
    ];
  });
}

/** Link naar het YouTube-kanaal, alleen als het echt een YouTube-adres is. */
export function kanaalLink(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return host === 'youtube.com' || host === 'm.youtube.com' ? url : undefined;
  } catch {
    return undefined;
  }
}

/** Video's in deze taal, met link naar het bijbehorende project en de projectfoto als poster. */
export function videoItems(videos: Video[], projecten: Project[], taal: Taal) {
  const perId = new Map(projecten.map((p) => [p._id, p]));
  return videos.flatMap((v) => {
    const titel = inTaal(v.titel, taal);
    // Zonder titel in deze taal of zonder geldige YouTube-link: geen (lege) kaart.
    if (!titel || !youtubeId(v.youtube)) return [];
    const project = v.project ? perId.get(v.project._id) : undefined;
    const projectHref = project ? detailPad('projecten', project, taal) : undefined;
    const projectTitel = project && projectHref ? inTaal(project.titel, taal) : undefined;
    return [
      {
        id: v._id,
        youtube: v.youtube,
        titel,
        beschrijving: inTaal(v.beschrijving, taal),
        uploaddatum: v.uploaddatum,
        projectHref,
        projectTitel,
        poster: project ? beeldVan(project.fotos[0] as MetVoorbeeld | undefined) : null,
      },
    ];
  });
}
