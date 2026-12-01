/** Bump when the pack layout changes, so older packs can be migrated. */
export const MANIFEST_VERSION = 1;

export const STACKS = ['nextjs', 'python'] as const;
export type Stack = (typeof STACKS)[number];

export const AGENTS = ['claude-code', 'cursor'] as const;
export type Agent = (typeof AGENTS)[number];

export interface Manifest {
  version: typeof MANIFEST_VERSION;
  stack: Stack;
  agent: Agent;
  /** Pack files, relative to the repo root. */
  files: string[];
}

export function createManifest(stack: Stack, agent: Agent, files: string[]): Manifest {
  return { version: MANIFEST_VERSION, stack, agent, files: [...files].sort() };
}

export function serializeManifest(manifest: Manifest): string {
  return `${JSON.stringify(manifest, null, 2)}\n`;
}
