#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createInterface } from 'node:readline/promises';

import { compile, type HarnessId } from '../src/compile.ts';
import { recipes } from '../recipes/index.ts';

type Target = HarnessId | 'claude';

const TARGETS: { id: Target; label: string }[] = [
  { id: 'dsh', label: 'DeepSeek Harness' },
  { id: 'codex', label: 'Codex' },
  { id: 'claude', label: 'Claude Desktop / Claude Code' },
];

/** The name the Claude plugin's `/look` command takes for each Recipe. */
const CLAUDE_LOOKS: Record<string, string> = {
  'liang-hamster': 'hamster',
  'atap-kampung': 'atap',
  'kolam-koi': 'koi',
  'satu-garis': 'garis',
  'cat-notebook': 'cat',
};

const root = new URL('..', import.meta.url).pathname;

async function write(theme: string, harness: HarnessId) {
  const recipe = recipes.find(entry => entry.id === theme);
  if (recipe === undefined) throw new Error(`unknown theme: ${theme}`);
  const pkg = compile(recipe, harness);
  const dir = join(root, 'dist', harness, theme);
  for (const file of pkg.files) {
    const path = join(dir, file.path);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, file.contents);
  }
  return dir;
}

function print(theme: string, target: Target) {
  const recipe = recipes.find(entry => entry.id === theme);
  if (recipe === undefined) throw new Error(`unknown theme: ${theme}`);

  if (target === 'claude') {
    console.log(`${recipe.name} goes through the Claude plugin marketplace:\n`);
    console.log(`  /plugin install cat-notebook --marketplace raihan0x1/harness-theme`);
    console.log(`  /look ${CLAUDE_LOOKS[recipe.id] ?? ''}\n`);
    return;
  }

  const pkg = compile(recipe, target);
  if (target === 'codex') {
    for (const file of pkg.files.filter(entry => entry.path.endsWith('.txt'))) {
      console.log(`\n# ${file.path}\n${file.contents.trim()}`);
    }
    console.log('\nPaste one into Codex → Settings → Appearance → Import.');
    return;
  }

  console.log(`${recipe.name} built for DeepSeek Harness:`);
  for (const file of pkg.files) console.log(`  ${file.path}`);
}

async function ask(question: string, options: string[]): Promise<string> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    options.forEach((option, index) => console.log(`  ${index + 1}. ${option}`));
    const answer = await rl.question(`${question} `);
    const index = Number.parseInt(answer, 10) - 1;
    if (Number.isNaN(index) || options[index] === undefined) {
      throw new Error(`no option "${answer}"`);
    }
    return options[index]!;
  } finally {
    rl.close();
  }
}

const [command, theme, ...rest] = process.argv.slice(2);

try {
  if (command === 'list' || command === undefined) {
    console.log('Themes');
    for (const recipe of recipes) {
      console.log(`  ${recipe.id.padEnd(16)} ${recipe.name} (${recipe.series} · ${recipe.animal})`);
    }
    if (command === undefined) {
      const picked = await ask('\nTheme number:', recipes.map(recipe => recipe.id));
      const target = (await ask('Harness number:', TARGETS.map(entry => entry.id))) as Target;
      if (target === 'dsh') {
        const dir = await write(picked, 'dsh');
        console.log(`\nBuilt ${dir}\nOpen Plugins → Add plugin and pick that directory.`);
      } else {
        print(picked, target);
      }
      process.exit(0);
    }
    console.log('\nUsage: harness-theme apply <theme> --harness dsh|codex|claude');
    process.exit(0);
  }

  if (command === 'apply') {
    if (theme === undefined) throw new Error('apply needs a theme');
    const flag = rest.indexOf('--harness');
    const target = (flag === -1 ? 'dsh' : rest[flag + 1]) as Target | undefined;
    if (target === undefined || !TARGETS.some(entry => entry.id === target)) {
      throw new Error('--harness must be dsh, codex or claude');
    }
    if (target === 'dsh') {
      const dir = await write(theme, 'dsh');
      console.log(`Built ${dir}\nOpen Plugins → Add plugin and pick that directory.`);
    } else {
      print(theme, target);
    }
    process.exit(0);
  }

  throw new Error(`unknown command: ${command}`);
} catch (error) {
  console.error(`harness-theme: ${(error as Error).message}`);
  process.exit(1);
}
