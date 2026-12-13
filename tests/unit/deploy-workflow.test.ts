import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { SITE_URL } from '../../src/lib/site';

type Stap = {
  id?: string;
  name?: string;
  run?: string;
  if?: string;
  uses?: string;
  with?: Record<string, string>;
  env?: Record<string, string>;
};
type Workflow = {
  on: Record<string, { types?: string[]; workflows?: string[]; branches?: string[] } | null>;
  concurrency: { group: string; 'cancel-in-progress': boolean };
  permissions: Record<string, string>;
  jobs: Record<string, { if?: string; steps: Stap[]; env?: Record<string, string> }>;
};

const tekst = readFileSync('.github/workflows/deploy.yml', 'utf8');
const wf = parse(tekst) as Workflow;
const job = wf.jobs.deploy!;
const stappen = job.steps;
const index = (deel: string) => stappen.findIndex((s) => s.run?.includes(deel));

describe('deploy-workflow', () => {
  it('start na CI op main, of met de hand / via de Sanity-webhook (workflow_dispatch)', () => {
    expect(Object.keys(wf.on).sort()).toEqual(['workflow_dispatch', 'workflow_run']);
    expect(wf.on.workflow_run).toEqual({
      workflows: ['CI'],
      types: ['completed'],
      branches: ['main'],
    });
  });

  it('job-voorwaarde: workflow_dispatch altijd, workflow_run alleen bij een geslaagde push-CI', () => {
    expect(job.if).toBe(
      "github.event_name == 'workflow_dispatch' || (github.event.workflow_run.conclusion == 'success' && github.event.workflow_run.event == 'push')",
    );
  });

  it('één deploy tegelijk in een vaste groep; een nieuwe wacht', () => {
    expect(wf.concurrency).toEqual({ group: 'deploy-productie', 'cancel-in-progress': false });
  });

  it('alleen leesrechten (code en Actions-runs)', () => {
    expect(wf.permissions).toEqual({ contents: 'read', actions: 'read' });
  });

  it('bouwt de actuele main', () => {
    expect(stappen[0]).toMatchObject({ uses: 'actions/checkout@v7', with: { ref: 'main' } });
  });

  it('controleert vóór het bouwen dat CI op deze commit van main geslaagd is', () => {
    const ci = stappen.findIndex((s) => s.id === 'ci');
    expect(ci).toBeGreaterThan(0);
    expect(ci).toBeLessThan(index('cf:build'));
    expect(stappen[ci]!.run).toContain('gh run list --workflow CI');
    for (const s of stappen.slice(ci + 1)) expect(s.if).toBe("steps.ci.outputs.groen == 'true'");
  });

  it('installeert, bouwt, deployt en controleert daarna de live site, in die volgorde', () => {
    const volgorde = [
      index('pnpm install'),
      index('cf:build'),
      index('cf:deploy'),
      index('curl --fail'),
    ];
    expect(volgorde.every((i) => i >= 0)).toBe(true);
    expect([...volgorde].sort((a, b) => a - b)).toEqual(volgorde);
  });

  it('alleen de deploystap krijgt de Cloudflare-secrets', () => {
    expect(tekst.match(/secrets\./g)).toHaveLength(2);
    const metSecrets = stappen.filter((s) => JSON.stringify(s).includes('secrets.'));
    expect(metSecrets).toHaveLength(1);
    expect(metSecrets[0]!.run).toContain('cf:deploy');
    expect(metSecrets[0]!.run).toContain('::error::');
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
