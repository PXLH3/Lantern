import type { Stack } from '../pack/manifest.js';
import type { RepoFacts } from './read-repo.js';

const PYTHON_MARKERS = ['pyproject.toml', 'requirements.txt', 'setup.py', 'Pipfile'];

/** Returns the detected stack, or null when the repo matches none (e.g. an empty repo). */
export function detectStack(facts: RepoFacts): Stack | null {
  if ('next' in facts.dependencies) return 'nextjs';
  if (facts.files.some((f) => PYTHON_MARKERS.includes(f) || f.endsWith('.py'))) return 'python';
  return null;
}
