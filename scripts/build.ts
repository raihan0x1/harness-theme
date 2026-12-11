import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { join } from 'node:path';

import { compile } from '../src/compile.ts';
import { recipes } from '../recipes/index.ts';

const root = new URL('../dist/dsh/', import.meta.url).pathname;

await rm(root, { recursive: true, force: true });

for (const recipe of recipes) {
  const pkg = compile(recipe, 'dsh');
  const dir = join(root, recipe.id);
  await mkdir(dir, { recursive: true });
  for (const file of pkg.files) {
    const path = join(dir, file.path);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, file.contents);
  }
  console.log(`dsh  ${recipe.id}  -> dist/dsh/${recipe.id}  (${pkg.files.length} files)`);
}
