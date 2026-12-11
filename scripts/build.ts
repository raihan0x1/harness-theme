import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { join } from 'node:path';

import { compile } from '../src/compile.ts';
import { recipes } from '../recipes/index.ts';

const root = new URL('../dist/', import.meta.url).pathname;

await rm(root, { recursive: true, force: true });

for (const recipe of recipes) {
 for (const harness of ['dsh', 'codex'] as const) {
  const pkg = compile(recipe, harness);
  const dir = join(root, harness, recipe.id);
  await mkdir(dir, { recursive: true });
  for (const file of pkg.files) {
    const path = join(dir, file.path);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, file.contents);
  }
  console.log(`${harness}  ${recipe.id}  -> dist/${harness}/${recipe.id}  (${pkg.files.length} files)`);
 }
}
