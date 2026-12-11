import type { ColorRole, Recipe } from '../recipe.ts';
import type { CompiledFile, CompiledPackage, VariantValues } from '../compile.ts';

/**
 * DSH alias tokens this compiler fills, and the palette role behind each.
 *
 * `brand-primary` is DSH's monochrome brand ink (near-black in light, near-white
 * in dark), so it takes `ink`; the accent that the interface actually shows on
 * links, the send button and business state is `state-business-primary` and
 * `button-info-*`, which take `accent`.
 */
const TOKEN_MAP: readonly [token: string, key: ColorRole][] = [
  ['--dsw-alias-bg-base', 'surface0'],
  ['--dsw-alias-bg-layer-1', 'surface1'],
  ['--dsw-alias-bg-layer-2', 'surface2'],
  ['--dsw-alias-bg-layer-3', 'surface3'],
  ['--dsw-alias-bg-overlay', 'surface3'],
  ['--dsw-alias-border-l1', 'border'],
  ['--dsw-alias-border-l2', 'borderStrong'],
  ['--dsw-alias-border-l3', 'borderStrong'],
  ['--dsw-alias-brand-primary', 'ink'],
  ['--dsw-alias-brand-primary-new-colorprimary-new-color', 'accent'],
  ['--dsw-alias-label-primary', 'ink'],
  ['--dsw-alias-label-secondary', 'inkSecondary'],
  ['--dsw-alias-label-tertiary', 'inkMuted'],
  ['--dsw-alias-label-caption', 'inkMuted'],
  ['--dsw-alias-state-error-primary', 'danger'],
  ['--dsw-alias-state-idle-primary', 'inkMuted'],
  ['--dsw-alias-state-success-primary', 'success'],
  ['--dsw-alias-state-warn-primary', 'warning'],
  ['--dsw-alias-state-business-primary', 'accent'],
  ['--dsw-alias-button-info-fill', 'accent'],
  ['--dsw-alias-button-info-hover', 'accent'],
  ['--dsw-alias-link', 'accent'],
  ['--dsw-alias-markdown-code-block', 'surface2'],
  ['--dsw-alias-markdown-inline-code', 'surface2'],
  ['--dsw-alias-card-fill', 'surface2'],
  ['--dsw-specific-sidebar-fill', 'surface1'],
  ['--dsw-specific-input-major', 'surface2'],
];

/** Turn a Recipe into the per-Variant token map DSH's `overrideTokens` expects. */
function dshTokens(recipe: Recipe): Record<string, VariantValues> {
  const tokens: Record<string, VariantValues> = {};
  for (const [token, key] of TOKEN_MAP) {
    tokens[token] = { light: recipe.variants.light[key], dark: recipe.variants.dark[key] };
  }
  // macOS paints a blue-leaning color-mix over the sidebar; the Recipe's own wash
  // replaces it so the column reads as paper rather than cool grey.
  const lightTint = recipe.variants.light.tint;
  const darkTint = recipe.variants.dark.tint;
  if (lightTint !== undefined && darkTint !== undefined) {
    tokens['--dsw-specific-sidebar-tint'] = { light: lightTint, dark: darkTint };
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
