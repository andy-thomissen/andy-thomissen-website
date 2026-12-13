// Sanity-client voor de build. De dataset is publiek: geen token nodig, en zonder token
// ziet de client alleen gepubliceerde content (perspective 'published' staat er expliciet).
// Zonder CDN, zodat een build na publiceren altijd de laatste versie ophaalt.
import { createClient } from '@sanity/client';

export const SANITY = {
  projectId: 'vrq46s8m',
  dataset: 'production',
  apiVersion: '2026-12-01',
} as const;

export const sanity = createClient({
  ...SANITY,
  useCdn: false,
  perspective: 'published',
});
