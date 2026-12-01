import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { detectStack } from '../src/scan/detect-stack.js';
import { readRepo } from '../src/scan/read-repo.js';

const fixture = (name: string) => join(import.meta.dirname, 'fixtures', name);

describe('scan', () => {
  it('detects a Next.js repo', async () => {
    const facts = await readRepo(fixture('next'));
    expect(facts.dependencies).toHaveProperty('next');
    expect(detectStack(facts)).toBe('nextjs');
  });

  it('detects a Python repo', async () => {
    expect(detectStack(await readRepo(fixture('python')))).toBe('python');
  });

  it('detects nothing in an empty repo', async () => {
    expect(detectStack(await readRepo(fixture('empty')))).toBeNull();
  });

  it('ignores dependency folders and returns sorted files', async () => {
    const root = await mkdtemp(join(tmpdir(), 'lanterne-'));
    await mkdir(join(root, 'node_modules/x'), { recursive: true });
    await writeFile(join(root, 'node_modules/x/index.py'), '');
    await writeFile(join(root, 'b.txt'), '');
    await writeFile(join(root, 'a.txt'), '');
    const facts = await readRepo(root);
    expect(facts.files).toEqual(['a.txt', 'b.txt']);
    expect(detectStack(facts)).toBeNull();
  });

  it('survives an invalid package.json', async () => {
    const root = await mkdtemp(join(tmpdir(), 'lanterne-'));
    await writeFile(join(root, 'package.json'), '{ not json');
    expect((await readRepo(root)).dependencies).toEqual({});
  });
});
