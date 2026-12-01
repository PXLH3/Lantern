#!/usr/bin/env node
import { basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as p from '@clack/prompts';
import { defineCommand, runMain } from 'citty';
import { claudeCodeFiles } from './agents/claude-code.js';
import { cursorFiles } from './agents/cursor.js';
import { AGENTS, STACKS, createManifest, serializeManifest, type Agent, type Stack } from './pack/manifest.js';
import { renderStackRules } from './pack/render.js';
import { PackConflictError, writePack, type PackFile } from './pack/write.js';
import { detectStack } from './scan/detect-stack.js';
import { readRepo } from './scan/read-repo.js';

// Same relative path from src/cli.ts and from the built dist/cli.js.
const TEMPLATES_DIR = fileURLToPath(new URL('../templates', import.meta.url));

const AGENT_FILES: Record<Agent, (rules: string) => PackFile[]> = {
  'claude-code': claudeCodeFiles,
  cursor: cursorFiles,
};

const init = defineCommand({
  meta: { name: 'init', description: 'Scan the repo and generate the context pack for your agent' },
  args: {
    dir: { type: 'string', description: 'Repo to scan', default: '.' },
    stack: { type: 'string', description: `Skip detection: ${STACKS.join(' | ')}` },
    agent: { type: 'string', description: `Skip the prompt: ${AGENTS.join(' | ')}` },
    force: { type: 'boolean', description: 'Overwrite existing pack files', default: false },
  },
  async run({ args }) {
    p.intro('Lanterne');
    const root = resolve(args.dir);
    const stackArg = option(args.stack, STACKS, 'stack');
    const agentArg = option(args.agent, AGENTS, 'agent');

    const facts = await readRepo(root);
    const detected = detectStack(facts);
    if (detected) p.log.info(`Detected stack: ${detected}`);
    const stack = stackArg ?? detected ?? (await choose<Stack>('No known stack detected. Which one?', STACKS));
    const agent = agentArg ?? (await choose<Agent>('Which coding agent do you use?', AGENTS));

    const rules = await renderStackRules(TEMPLATES_DIR, stack, { projectName: basename(root) });
    const files: PackFile[] = [{ path: '.lanterne/rules.md', content: rules }, ...AGENT_FILES[agent](rules)];
    const manifest = createManifest(stack, agent, files.map((f) => f.path));
    files.push({ path: '.lanterne/manifest.json', content: serializeManifest(manifest) });

    try {
      await writePack(root, files, args.force);
    } catch (error) {
      if (!(error instanceof PackConflictError)) throw error;
      fail(`${error.message}\nRun again with --force to overwrite them.`);
    }
    p.outro(`Pack written: ${files.map((f) => f.path).join(', ')}`);
  },
});

function option<T extends string>(value: string | undefined, allowed: readonly T[], name: string): T | undefined {
  if (value === undefined) return undefined;
  if ((allowed as readonly string[]).includes(value)) return value as T;
  fail(`Unknown ${name} "${value}". Expected one of: ${allowed.join(', ')}`);
}

function fail(message: string): never {
  p.cancel(message);
  process.exit(1);
}

async function choose<T extends string>(message: string, values: readonly T[]): Promise<T> {
  const picked = await p.select<string>({ message, options: values.map((value) => ({ value })) });
  if (p.isCancel(picked)) {
    p.cancel('Cancelled.');
    process.exit(0);
  }
  return picked as T;
}

void runMain(
  defineCommand({
    meta: { name: 'lanterne', description: 'Context packs for coding agents' },
    subCommands: { init },
  }),
);
