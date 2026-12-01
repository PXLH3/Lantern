import { mkdtemp, readFile, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { STACKS, createManifest, serializeManifest } from '../src/pack/manifest.js';
import { render, renderStackRules } from '../src/pack/render.js';
import { PackConflictError, writePack } from '../src/pack/write.js';

const TEMPLATES = join(import.meta.dirname, '..', 'templates');
const tempRepo = () => mkdtemp(join(tmpdir(), 'lanterne-'));

describe('render', () => {
  it('replaces variables', () => {
    expect(render('Hi {{ name }}!', { name: 'Ada' })).toBe('Hi Ada!');
  });

  it('throws on a missing variable', () => {
    expect(() => render('{{missing}}', {})).toThrow('missing');
  });

  it.each(STACKS)('renders the %s template completely', async (stack) => {
    const rules = await renderStackRules(TEMPLATES, stack, { projectName: 'demo' });
    expect(rules).toContain('demo');
    expect(rules).not.toContain('{{');
  });
});

describe('manifest', () => {
  it('is versioned and lists files in a stable order', () => {
    const manifest = createManifest('python', 'cursor', ['b', 'a']);
    expect(manifest).toEqual({ version: 1, stack: 'python', agent: 'cursor', files: ['a', 'b'] });
    expect(JSON.parse(serializeManifest(manifest))).toEqual(manifest);
  });
});

describe('writePack', () => {
  it('writes files inside the repo', async () => {
    const root = await tempRepo();
    await writePack(root, [{ path: '.lanterne/rules.md', content: 'rules' }]);
    expect(await readFile(join(root, '.lanterne/rules.md'), 'utf8')).toBe('rules');
  });

  it.each(['../escape.md', '/tmp/escape.md'])('refuses to write to %s', async (path) => {
    await expect(writePack(await tempRepo(), [{ path, content: '' }])).rejects.toThrow('outside the repo');
  });

  it('refuses to write through a symlink', async () => {
    const root = await tempRepo();
    await symlink(join(await tempRepo(), 'target.md'), join(root, 'CLAUDE.md'));
    await expect(writePack(root, [{ path: 'CLAUDE.md', content: '' }], true)).rejects.toThrow('symlink');
  });

  it('refuses a symlinked folder that leads outside the repo', async () => {
    const root = await tempRepo();
    await symlink(await tempRepo(), join(root, '.lanterne'));
    await expect(writePack(root, [{ path: '.lanterne/rules.md', content: '' }])).rejects.toThrow('outside the repo');
  });

  it('does not overwrite without force, and writes nothing on conflict', async () => {
    const root = await tempRepo();
    await writeFile(join(root, 'CLAUDE.md'), 'mine');
    const files = [
      { path: '.lanterne/rules.md', content: 'new' },
      { path: 'CLAUDE.md', content: 'new' },
    ];
    await expect(writePack(root, files)).rejects.toBeInstanceOf(PackConflictError);
    await expect(readFile(join(root, '.lanterne/rules.md'))).rejects.toThrow();

    await writePack(root, files, true);
    expect(await readFile(join(root, 'CLAUDE.md'), 'utf8')).toBe('new');
  });
});
