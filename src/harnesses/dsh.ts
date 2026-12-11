import type { Palette, Recipe } from '../recipe.ts';
import type { CompiledFile, CompiledPackage, VariantValues } from '../compile.ts';

/** DSH alias tokens this compiler knows how to fill, and where each value comes from. */
const TOKEN_MAP: readonly [token: string, key: keyof Palette][] = [
  ['--dsw-alias-bg-base', 'surface0'],
  ['--dsw-alias-bg-layer-1', 'surface1'],
  ['--dsw-alias-bg-layer-2', 'surface2'],
  ['--dsw-alias-bg-overlay', 'surface3'],
  ['--dsw-alias-border-l1', 'border'],
  ['--dsw-alias-border-l2', 'borderStrong'],
  ['--dsw-alias-brand-primary', 'accent'],
  ['--dsw-alias-label-primary', 'ink'],
  ['--dsw-alias-label-secondary', 'inkSecondary'],
  ['--dsw-alias-label-tertiary', 'inkMuted'],
  ['--dsw-alias-state-error-primary', 'danger'],
  ['--dsw-alias-state-idle-primary', 'inkMuted'],
  ['--dsw-alias-state-success-primary', 'success'],
  ['--dsw-alias-state-warn-primary', 'warning'],
  ['--dsw-specific-sidebar-fill', 'surface1'],
];

/** Turn a Recipe into the per-Variant token map DSH's `overrideTokens` expects. */
function dshTokens(recipe: Recipe): Record<string, VariantValues> {
  const tokens: Record<string, VariantValues> = {};
  for (const [token, key] of TOKEN_MAP) {
    tokens[token] = { light: recipe.variants.light[key], dark: recipe.variants.dark[key] };
  }
  return tokens;
}

/** Compile a Recipe into an installable DSH bundle: manifest, host entry, patch, client module. */
export function compileDsh(recipe: Recipe): CompiledPackage {
  const name = `harness-theme-${recipe.id}`;
  const tokens = dshTokens(recipe);

  const manifest = {
    name,
    description: `${recipe.name} — a ${recipe.series} theme for DeepSeek Harness.`,
    version: '0.1.0',
    private: true,
    type: 'module',
    exports: { '.': './index.js', './client': './client.js' },
    files: ['index.js', 'client.js', 'cordis.patch.yml'],
    dsh: {
      bundle: { patch: './cordis.patch.yml' },
      client: {
        platform: 'web',
        immediately: true,
        inject: ['@deepseek-ai/dsh-client-ui-theme'],
      },
    },
  };

  const client = `window.__ModuleLoader__.load({
  id: ${JSON.stringify(name)},
  factory() {
    const TOKENS = ${JSON.stringify(tokens, null, 2)};
    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => ctx.theme.overrideTokens(${JSON.stringify(name)}, TOKENS));
      },
    };
  },
});
`;

  const patch = `- insert:
    - id: ${recipe.id}
      name: ${name}
`;

  const files: CompiledFile[] = [
    { path: 'package.json', contents: `${JSON.stringify(manifest, null, 2)}\n` },
    { path: 'index.js', contents: 'export function apply() {}\n' },
    { path: 'client.js', contents: client },
    { path: 'cordis.patch.yml', contents: patch },
  ];

  return { harness: 'dsh', tokens, files };
}
