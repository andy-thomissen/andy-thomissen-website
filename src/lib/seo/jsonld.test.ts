import { describe, it, expect } from 'vitest';
import { jsonLd } from './jsonld';

const LS = String.fromCharCode(0x2028);
const PS = String.fromCharCode(0x2029);

describe('jsonLd', () => {
  it('kan nooit een script-tag afsluiten of een HTML-commentaar openen', () => {
    const uit = jsonLd({ naam: '</script><script>alert(1)</script>', x: '<!-- y -->' });
    expect(uit).not.toContain('<');
    expect(uit).toContain(String.fromCharCode(92) + 'u003c/script>');
  });

  it('blijft geldige JSON met dezelfde inhoud', () => {
    const data = { naam: 'A </script> & B', lijst: [1, 'twee'] };
    expect(JSON.parse(jsonLd(data))).toEqual(data);
  });

  it('escapet ook de regelscheiders U+2028 en U+2029', () => {
    const data = { t: `a${LS}b${PS}c` };
    const uit = jsonLd(data);
    expect(uit.includes(LS) || uit.includes(PS)).toBe(false);
    expect(JSON.parse(uit)).toEqual(data);
  });
});
