/** One palette's semantic colours, as six-digit hex. */
export interface Palette {
  surface0: string;
  surface1: string;
  surface2: string;
  surface3: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  danger: string;
  success: string;
  warning: string;
  border: string;
  borderStrong: string;
  /** Optional translucent wash for the sidebar's macOS tint, as #RRGGBBAA. */
  tint?: string;
  /** Optional colour for a harness's subscription badge and code literals. */
  pro?: string;
}

/** A palette role every Recipe carries; `tint` and `pro` are optional extras. */
export type ColorRole = Exclude<keyof Palette, 'tint' | 'pro'>;

/** The source definition of one Theme: colours, identity, and optional typography. */
export interface Recipe {
  id: string;
  name: string;
  series: string;
  animal: string;
  variants: { light: Palette; dark: Palette };
  typography?: { display: string; mono: string };
  motifs?: string[];
}

export const PALETTE_KEYS = [
  'surface0', 'surface1', 'surface2', 'surface3',
  'ink', 'inkSecondary', 'inkMuted',
  'accent', 'danger', 'success', 'warning',
  'border', 'borderStrong',
] as const satisfies readonly (keyof Palette)[];

const HEX = /^#[0-9a-f]{6}$/i;
const HEX_WITH_ALPHA = /^#[0-9a-f]{8}$/i;

/** Throw unless every variant of the recipe carries every semantic colour, as hex. */
export function assertRecipe(recipe: Recipe): void {
  if (typeof recipe.id !== 'string' || recipe.id === '') {
    throw new Error('recipe is missing its id');
  }
  if ((recipe.variants?.light?.tint === undefined) !== (recipe.variants?.dark?.tint === undefined)) {
    throw new Error(`recipe ${recipe.id} must set tint in both variants or neither`);
  }
  for (const variant of ['light', 'dark'] as const) {
    const palette = recipe.variants?.[variant];
    if (palette === undefined) {
      throw new Error(`recipe ${recipe.id} is missing its ${variant} variant`);
    }
    for (const key of PALETTE_KEYS) {
      const value = palette[key];
      if (typeof value !== 'string' || !HEX.test(value)) {
        throw new Error(`recipe ${recipe.id} has an invalid variants.${variant}.${key}: ${String(value)}`);
      }
    }
    if (palette.pro !== undefined && !HEX.test(palette.pro)) {
      throw new Error(`recipe ${recipe.id} has an invalid variants.${variant}.pro: ${String(palette.pro)}`);
    }
    if (palette.tint !== undefined && !HEX_WITH_ALPHA.test(palette.tint)) {
      throw new Error(`recipe ${recipe.id} has an invalid variants.${variant}.tint: ${String(palette.tint)}`);
    }
  }
}
