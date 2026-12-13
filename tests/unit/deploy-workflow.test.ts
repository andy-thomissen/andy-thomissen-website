import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { SITE_URL } from '../../src/lib/site';

type Stap = { name?: string; run?: string; if?: string; env?: Record<string, string> };
type Workflow = {
  on: Record<string, { types?: string[]; workflows?: string[]; branches?: string[] } | null>;
  concurrency: { group: string; 'cancel-in-progress': boolean };
  permissions: Record<string, string>;
  jobs: Record<string, { if?: string; steps: Stap[]; env?: Record<string, string> }>;
};

const wf = parse(readFileSync('.github/workflows/deploy.yml', 'utf8')) as Workflow;
const job = wf.jobs.deploy!;
const stappen = job.steps;
const index = (deel: string) => stappen.findIndex((s) => s.run?.includes(deel));

describe('deploy-workflow', () => {
  it('start bij publiceren in Sanity (repository_dispatch sanity-publicatie)', () => {
    expect(wf.on.repository_dispatch?.types).toEqual(['sanity-publicatie']);
  });

  it('deployt main pas nadat CI op main geslaagd is', () => {
    expect(wf.on.workflow_run).toMatchObject({
      workflows: ['CI'],
      types: ['completed'],
      branches: ['main'],
    });
    expect(job.if).toContain("github.event.workflow_run.conclusion == 'success'");
  });

  it('kan ook met de hand gestart worden', () => {
    expect(wf.on).toHaveProperty('workflow_dispatch');
  });

  it('één deploy tegelijk; een nieuwe wacht in plaats van een lopende af te breken', () => {
    expect(wf.concurrency['cancel-in-progress']).toBe(false);
  });

  it('alleen leesrechten op de repo', () => {
    expect(wf.permissions).toEqual({ contents: 'read' });
  });

  it('bouwt, deployt de gebouwde versie en controleert daarna de live site', () => {
    const bouw = index('cf:build');
    const deploy = index('cf:deploy');
    const controle = stappen.findIndex((s) => s.run?.includes('curl --fail'));
    expect(bouw).toBeGreaterThanOrEqual(0);
    expect(deploy).toBeGreaterThan(bouw);
    expect(controle).toBeGreaterThan(deploy);
  });

  it('alleen de deploystap krijgt de Cloudflare-secrets', () => {
    const metSecrets = stappen.filter((s) => JSON.stringify(s.env ?? {}).includes('secrets.'));
    expect(metSecrets).toHaveLength(1);
    expect(metSecrets[0]!.run).toContain('cf:deploy');
    expect(metSecrets[0]!.env).toEqual({
      CLOUDFLARE_API_TOKEN: '${{ secrets.CLOUDFLARE_API_TOKEN }}',
      CLOUDFLARE_ACCOUNT_ID: '${{ secrets.CLOUDFLARE_ACCOUNT_ID }}',
    });
  });

  it('telemetrie van de cf-CLI staat uit', () => {
    expect(job.env?.CF_SEND_TELEMETRY).toBe('false');
  });

  it('controleert dezelfde URL als de site (SITE_URL)', () => {
    expect(job.env?.SITE_URL).toBe(`${SITE_URL}/`);
  });
});
