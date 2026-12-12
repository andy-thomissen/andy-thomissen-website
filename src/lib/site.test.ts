import { describe, it, expect } from 'vitest';
import { pageTitle, SITE_NAME } from './site';

describe('pageTitle', () => {
  it('geeft alleen de sitenaam zonder titel', () => {
    expect(pageTitle()).toBe('Andy Thomissen Schrijnwerk');
  });
  it('zet de paginatitel voor de sitenaam', () => {
    expect(pageTitle('Projecten')).toBe('Projecten | Andy Thomissen Schrijnwerk');
  });
  it('negeert lege of witruimte-titels', () => {
    expect(pageTitle('   ')).toBe(SITE_NAME);
  });
  it('trimt de titel', () => {
    expect(pageTitle('  Diensten ')).toBe('Diensten | Andy Thomissen Schrijnwerk');
  });
});
