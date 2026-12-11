import { assertRecipe, type Recipe } from './recipe.ts';
import { compileCodex } from './harnesses/codex.ts';
import { compileDsh } from './harnesses/dsh.ts';

/** Harnesses this compiler can emit a Package for. */
export type HarnessId = 'dsh' | 'codex';

export interface CompiledFile {
  path: string;
  contents: string;
}

/** One value per Variant. */
export interface VariantValues {
  light: string;
  dark: string;
}

/** One Package, ready to install: the files for one Harness plus the tokens they apply. */
export interface CompiledPackage {
  harness: HarnessId;
  tokens: Record<string, VariantValues>;
  files: CompiledFile[];
}

/** Compile one Recipe into one Package for one Harness. */
export function compile(recipe: Recipe, harness: HarnessId): CompiledPackage {
  assertRecipe(recipe);
  if (harness === 'dsh') return compileDsh(recipe);
  if (harness === 'codex') return compileCodex(recipe);
  throw new Error(`unknown harness: ${harness}`);
}
