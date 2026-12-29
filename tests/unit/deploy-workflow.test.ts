import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { SITE_URL } from '../../src/lib/site';

type Stap = {
  name?: string;
  run?: string;
  uses?: string;
  with?: Record<string, string>;
  'working-directory'?: string;
  env?: Record<string, string>;
};
type Workflow = {
  on: Record<string, unknown>;
  concurrency: { group: string; 'cancel-in-progress': boolean };
  permissions: Record<string, string>;
  jobs: Record<string, { steps: Stap[]; env?: Record<string, string> }>;
};

const tekst = readFileSync('.github/workflows/deploy.yml', 'utf8');
const wf = parse(tekst) as Workflow;
const job = wf.jobs.deploy!;
const index = (deel: string) => job.steps.findIndex((s) => s.run?.includes(deel));

describe('deploy-workflow (Hostinger)', () => {
  it('start alleen met de hand of via de Sanity-webhook; pushes bouwt Hostinger zelf', () => {
    expect(Object.keys(wf.on)).toEqual(['workflow_dispatch']);
  });

  it('één deploy tegelijk in een vaste groep; een nieuwe wacht', () => {
    expect(wf.concurrency).toEqual({ group: 'deploy-productie', 'cancel-in-progress': false });
  });

  it('alleen leesrechten op de code', () => {
    expect(wf.permissions).toEqual({ contents: 'read' });
  });

  it('haalt main op en publiceert vanuit die map (de CLI leest daar de repository)', () => {
    expect(job.steps[0]).toMatchObject({
      uses: 'actions/checkout@v7',
      with: { ref: 'main', path: 'site' },
    });
    expect(job.steps[index('hostinger up')]!['working-directory']).toBe('site');
  });

  it('controleert de CLI, publiceert en bekijkt daarna de live site, in die volgorde', () => {
    const volgorde = [index('sha256sum --check'), index('hostinger up'), index('"$SITE_URL"')];
    expect(volgorde).toEqual([1, 2, 3]);
  });

  it('bouwt de Node-server op het juiste domein, met het juiste opstartbestand', () => {
    const run = job.steps[index('hostinger up')]!.run;
    expect(run).toContain(`--domain ${new URL(SITE_URL).hostname} `);
    expect(run).toContain('--source git');
    expect(run).toContain('--entry-file dist/server/entry.mjs');
  });

  it('alleen de publicatiestap krijgt het Hostinger-token', () => {
    expect(tekst.match(/secrets\./g)).toHaveLength(1);
    const stap = job.steps[index('hostinger up')]!;
    expect(stap.env).toEqual({ HOSTINGER_API_TOKEN: '${{ secrets.HOSTINGER_API_TOKEN }}' });
    expect(stap.run).toContain('::error::');
  });

  it('controleert dezelfde URL als de site (SITE_URL)', () => {
    expect(job.env?.SITE_URL).toBe(`${SITE_URL}/`);
  });
});
