import { describe, it, expect } from 'vitest';
import { pageTitle, SITE_NAME } from './site';

describe('pageTitle', () => {
  it('geeft alleen de sitenaam zonder titel', () => {
    expect(pageTitle()).toBe('Atelier Thomissen');
  });
  it('zet de paginatitel voor de sitenaam', () => {
    expect(pageTitle('Projecten')).toBe('Projecten | Atelier Thomissen');
  });
  it('negeert lege of witruimte-titels', () => {
    expect(pageTitle('   ')).toBe(SITE_NAME);
  });
  it('trimt de titel', () => {
    expect(pageTitle('  Diensten ')).toBe('Diensten | Atelier Thomissen');
  });
});
