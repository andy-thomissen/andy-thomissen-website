// Van content naar wat componenten nodig hebben.
import { beeldBronnen, type BeeldBronnen, type BeeldInvoer } from '../sanity/beeld';
import { voorbeeldBeeld, type Voorbeeld } from '../voorbeeld';
import { inTaal } from '../sanity/taal';
import type { Taal } from '../i18n/talen';
import type { IcoonNaam } from '../../components/icoon/iconen';
import { detailPad } from './routes';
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

/** Video's in deze taal, met link naar het bijbehorende project en de projectfoto als poster. */
export function videoItems(videos: Video[], projecten: Project[], taal: Taal) {
  const perId = new Map(projecten.map((p) => [p._id, p]));
  return videos.flatMap((v) => {
    const titel = inTaal(v.titel, taal);
    if (!titel) return [];
    const project = v.project ? perId.get(v.project._id) : undefined;
    const projectHref = project ? detailPad('projecten', project, taal) : undefined;
    return [
      {
        id: v._id,
        youtube: v.youtube,
        titel,
        beschrijving: inTaal(v.beschrijving, taal),
        uploaddatum: v.uploaddatum,
        projectHref,
        projectTitel: projectHref ? inTaal(project!.titel, taal) : undefined,
        poster: project ? beeldVan(project.fotos[0] as MetVoorbeeld | undefined) : null,
      },
    ];
  });
}
