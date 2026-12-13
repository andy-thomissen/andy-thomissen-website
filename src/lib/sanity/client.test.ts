import { describe, it, expect, expectTypeOf } from 'vitest';
import { sanity } from './client';
import { PROJECTEN_QUERY } from './queries';
import type { PROJECTEN_QUERY_RESULT } from './sanity.types';

describe('sanity-client', () => {
  it('haalt alleen gepubliceerde content op, zonder token en zonder CDN', () => {
    const c = sanity.config();
    expect(c.perspective).toBe('published');
    expect(c.useCdn).toBe(false);
    expect(c.token).toBeUndefined();
  });

  it('typeert fetch automatisch met de gegenereerde types (gecontroleerd door pnpm check)', () => {
    const resultaat = () => sanity.fetch(PROJECTEN_QUERY);
    expectTypeOf(resultaat).returns.resolves.toEqualTypeOf<PROJECTEN_QUERY_RESULT>();
  });
});
