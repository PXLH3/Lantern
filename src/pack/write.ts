import { lstat, mkdir, realpath, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve } from 'node:path';

export interface PackFile {
  /** Path relative to the repo root. */
  path: string;
  content: string;
}

export class PackConflictError extends Error {
  constructor(readonly paths: string[]) {
    super(`Files already exist: ${paths.join(', ')}`);
  }
}

/**
 * Writes the pack inside `root`, and only there. Every path is checked before anything is
 * written: no escape via `..`, absolute paths or symlinks, and no overwrite without `force`.
 */
export async function writePack(root: string, files: PackFile[], force = false): Promise<void> {
  const rootReal = await realpath(root);
  const targets = files.map((file) => ({ ...file, target: insideRoot(rootReal, file.path) }));

  const conflicts: string[] = [];
  for (const { path, target } of targets) {
    const stat = await lstat(target).catch(() => null);
    if (stat?.isSymbolicLink()) throw new Error(`Refusing to write through a symlink: ${path}`);
    if (stat && !force) conflicts.push(path);
  }
  if (conflicts.length > 0) throw new PackConflictError(conflicts);

  for (const { path, target, content } of targets) {
    await mkdir(dirname(target), { recursive: true });
    insideRoot(rootReal, relative(rootReal, await realpath(dirname(target))), path);
    await writeFile(target, content);
  }
}

function insideRoot(rootReal: string, path: string, label = path): string {
  const target = resolve(rootReal, path);
  const rel = relative(rootReal, target);
  if (isAbsolute(path) || rel.startsWith('..') || isAbsolute(rel)) {
    throw new Error(`Refusing to write outside the repo: ${label}`);
  }
  return target;
}
