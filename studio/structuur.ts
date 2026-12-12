// Menu van de Studio, in het Nederlands. Bedrijfsgegevens is een enkelvoudig document.
import type { StructureResolver } from 'sanity/structure';

export const SINGLETONS = ['siteInstellingen'];

const LIJSTEN: [string, string][] = [
  ['project', 'Projecten'],
  ['dienst', 'Diensten'],
  ['video', 'Video’s'],
  ['faqItem', 'Veelgestelde vragen'],
  ['review', 'Reviews'],
  ['regio', 'Regio’s'],
  ['pagina', 'Pagina’s'],
];

export const structuur: StructureResolver = (S) =>
  S.list()
    .title('Inhoud')
    .items([
      ...LIJSTEN.map(([type, titel]) => S.documentTypeListItem(type).title(titel)),
      S.divider(),
      S.listItem()
        .title('Bedrijfsgegevens')
        .id('siteInstellingen')
        .child(
          S.document()
            .schemaType('siteInstellingen')
            .documentId('siteInstellingen')
            .initialValueTemplate('siteInstellingen'),
        ),
    ]);
