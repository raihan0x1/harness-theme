import type { Palette, Recipe } from '../recipe.ts';
import type { CompiledFile, CompiledPackage } from '../compile.ts';

/** The built-in code theme a Codex import string must name. */
const CODE_THEME_ID = 'one';

function importString(recipe: Recipe, variant: 'light' | 'dark'): string {
  const palette: Palette = recipe.variants[variant];
  // Codex overrides fonts in the same payload, but the Recipe has none, so the
  // app keeps its own. `contrast` stays normal: the palette already carries it.
  const payload = {
    codeThemeId: CODE_THEME_ID,
    variant,
    theme: {
      accent: palette.accent,
      ink: palette.ink,
      surface: palette.surface0,
      contrast: 'normal',
      semanticColors: {
        diffAdded: palette.success,
        diffRemoved: palette.danger,
        skill: palette.accent,
      },
    },
  };
  return `codex-theme-v1:${JSON.stringify(payload)}`;
}

/** Compile a Recipe into Codex import strings — the app takes themes as paste-in payloads. */
export function compileCodex(recipe: Recipe): CompiledPackage {
  const files: CompiledFile[] = [
    { path: 'cat-notebook-light.txt', contents: `${importString(recipe, 'light')}\n` },
    { path: 'cat-notebook-dark.txt', contents: `${importString(recipe, 'dark')}\n` },
    {
      path: 'README.md',
      contents: `# ${recipe.name} for Codex

Two import strings, one per variant. In the Codex app open **Settings → Appearance**,
choose the light or dark theme slot, and **Import** the matching file's contents.

\`\`\`
cat-notebook-light.txt
cat-notebook-dark.txt
\`\`\`

Codex takes fonts from the same payload; this one leaves them at the app's own.
`,
    },
  ];
  return { harness: 'codex', tokens: {}, files };
}
