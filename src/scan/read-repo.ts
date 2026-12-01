import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import fg from 'fast-glob';

export interface RepoFacts {
  /** Repo files, relative and sorted, so the scan is deterministic. */
  files: string[];
  /** Dependencies and devDependencies from package.json, if any. */
  dependencies: Record<string, string>;
}

const IGNORED = [
  '**/.git/**',
  '**/node_modules/**',
  '**/.next/**',
  '**/dist/**',
  '**/build/**',
  '**/.venv/**',
  '**/venv/**',
  '**/__pycache__/**',
];

export async function readRepo(root: string): Promise<RepoFacts> {
  const files = await fg('**/*', { cwd: root, dot: true, ignore: IGNORED, onlyFiles: true });
  files.sort();
  return { files, dependencies: await readDependencies(root, files) };
}

async function readDependencies(root: string, files: string[]): Promise<Record<string, string>> {
  if (!files.includes('package.json')) return {};
  try {
    const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    return { ...pkg.devDependencies, ...pkg.dependencies };
  } catch {
    // An unreadable package.json is treated as "no dependencies", not as a crash.
    return {};
  }
}
