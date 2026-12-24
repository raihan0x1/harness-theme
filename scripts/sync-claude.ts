import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { recipes } from '../recipes/index.ts';
import { claudePaletteModule, claudePaletteTypes } from '../src/harnesses/claude.ts';

const dir = new URL('../plugins/claude/hooks/', import.meta.url).pathname;

await writeFile(join(dir, 'palette.js'), claudePaletteModule(recipes));
await writeFile(join(dir, 'palette.d.ts'), claudePaletteTypes(recipes));
console.log('claude  plugins/claude/hooks/palette.js');
