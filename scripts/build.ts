import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { compile } from '../src/compile.ts';
import { themes } from '../themes/index.ts';

const root = new URL('../dist/dsh/', import.meta.url).pathname;

await rm(root, { recursive: true, force: true });

for (const recipe of themes) {
  const pkg = compile(recipe, 'dsh');
  const dir = join(root, recipe.id);
  await mkdir(dir, { recursive: true });
  for (const file of pkg.files) {
    await writeFile(join(dir, file.path), file.contents);
  }
  console.log(`dsh  ${recipe.id}  -> dist/dsh/${recipe.id}  (${pkg.files.length} files)`);
}
