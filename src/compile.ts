import { assertRecipe, type Recipe } from './recipe.ts';
import { compileDsh } from './harnesses/dsh.ts';

/** Harnesses this compiler can emit a Paket for. */
export type HarnessId = 'dsh';

export interface CompiledFile {
  path: string;
  contents: string;
}

/** One Port, ready to install: its rendered files plus the tokens it applied. */
export interface CompiledPackage {
  harness: HarnessId;
  tokens: Record<string, { light: string; dark: string }>;
  files: CompiledFile[];
}

/** Compile one Resep into one Port. */
export function compile(recipe: Recipe, harness: HarnessId): CompiledPackage {
  assertRecipe(recipe);
  if (harness === 'dsh') return compileDsh(recipe);
  throw new Error(`unknown harness: ${harness}`);
}
