import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { catNotebook } from '../recipes/cat-notebook.ts';
import { claudePaletteModule, claudePaletteTypes } from '../src/harnesses/claude.ts';

const dir = new URL('../plugins/claude/hooks/', import.meta.url).pathname;

await writeFile(join(dir, 'palette.js'), claudePaletteModule(catNotebook));
await writeFile(join(dir, 'palette.d.ts'), claudePaletteTypes());
console.log('claude  plugins/claude/hooks/palette.js');
