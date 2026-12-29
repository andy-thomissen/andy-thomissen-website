// Menu van de Studio, in het Nederlands. Bedrijfsgegevens is een enkelvoudig document.
import type { StructureResolver } from 'sanity/structure';

export const SINGLETONS = ['siteInstellingen'];

/** Niet aan te maken via het globale "nieuw"-menu. Video's staan voorlopig uit (#99). */
export const NIET_IN_NIEUW_MENU = [...SINGLETONS, 'video'];

// Video's staan voorlopig uit (#99); het documenttype blijft bestaan.
const LIJSTEN: [string, string][] = [
  ['project', 'Projecten'],
  ['dienst', 'Diensten'],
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
