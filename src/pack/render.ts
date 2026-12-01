import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Stack } from './manifest.js';

const VARIABLE = /\{\{\s*(\w+)\s*\}\}/g;

/** Replaces {{name}} placeholders. Throws on a placeholder with no value. */
export function render(template: string, vars: Record<string, string>): string {
  return template.replace(VARIABLE, (_, name: string) => {
    const value = vars[name];
    if (value === undefined) throw new Error(`Missing template variable: ${name}`);
    return value;
  });
}

export async function renderStackRules(
  templatesDir: string,
  stack: Stack,
  vars: Record<string, string>,
): Promise<string> {
  return render(await readFile(join(templatesDir, stack, 'rules.md'), 'utf8'), vars);
}
