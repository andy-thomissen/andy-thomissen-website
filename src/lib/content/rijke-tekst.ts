// Opgemaakte tekst uit Sanity (Portable Text) naar veilige HTML. Klein en zonder
// dependency: alinea's, h2/h3, citaten, lijsten, vet/cursief/onderstreept/doorgehaald/code
// en links (alleen http(s), mailto, tel en relatieve paden).

type Span = { _type: 'span'; text?: string; marks?: string[] };
type Blok = {
  _type: 'block';
  style?: string;
  listItem?: 'bullet' | 'number';
  markDefs?: { _type: string; _key: string; href?: string }[];
  children?: Span[];
};

const escape = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Relatief pad mag, maar niet //host of /\host (browsers lezen \ als /).
const VEILIG = /^(https?:\/\/|mailto:|tel:|\/(?![/\\])|#)/i;

const DECORATIES: Record<string, string> = {
  strong: 'strong',
  em: 'em',
  underline: 'u',
  'strike-through': 's',
  code: 'code',
};

function spanHtml(span: Span, markDefs: Blok['markDefs'] = []): string {
  let html = escape(span.text ?? '');
  for (const mark of span.marks ?? []) {
    const tag = DECORATIES[mark];
    if (tag) {
      html = `<${tag}>${html}</${tag}>`;
      continue;
    }
    const def = markDefs.find((d) => d._key === mark);
    if (def?._type === 'link' && def.href && VEILIG.test(def.href.trim())) {
      const href = def.href.trim();
      const extern = /^https?:\/\//i.test(href);
      html = `<a href="${escape(href)}"${extern ? ' rel="noopener"' : ''}>${html}</a>`;
    }
  }
  return html;
}

const inhoud = (blok: Blok) =>
  (blok.children ?? []).map((s) => spanHtml(s, blok.markDefs)).join('');
const leeg = (blok: Blok) => !(blok.children ?? []).some((s) => (s.text ?? '').trim());

export function rijkeTekstHtml(blokken: Blok[] | null | undefined): string {
  if (!blokken) return '';
  let html = '';
  let lijst: 'ul' | 'ol' | undefined;
  const sluitLijst = () => {
    if (lijst) html += `</${lijst}>`;
    lijst = undefined;
  };
  for (const blok of blokken) {
    if (blok._type !== 'block' || leeg(blok)) continue;
    if (blok.listItem) {
      const soort = blok.listItem === 'number' ? 'ol' : 'ul';
      if (lijst !== soort) {
        sluitLijst();
        html += `<${soort}>`;
        lijst = soort;
      }
      html += `<li>${inhoud(blok)}</li>`;
      continue;
    }
    sluitLijst();
    const stijl = blok.style ?? 'normal';
    if (stijl === 'h2' || stijl === 'h3') html += `<${stijl}>${inhoud(blok)}</${stijl}>`;
    else if (stijl === 'blockquote') html += `<blockquote><p>${inhoud(blok)}</p></blockquote>`;
    else html += `<p>${inhoud(blok)}</p>`;
  }
  sluitLijst();
  return html;
}
