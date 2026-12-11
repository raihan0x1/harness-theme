/** One palette's semantic colours. Values are six-digit hex. */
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
}

/** The source definition of one Tema: colours, identity, and optional typography. */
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

/** Throw unless every palette in the recipe carries every semantic colour. */
export function assertRecipe(recipe: Recipe): void {
  if (typeof recipe.id !== 'string' || recipe.id === '') {
    throw new Error('recipe is missing its id');
  }
  for (const mode of ['light', 'dark'] as const) {
    const palette = recipe.variants?.[mode];
    if (palette === undefined) {
      throw new Error(`recipe ${recipe.id} is missing its ${mode} palette`);
    }
    for (const key of PALETTE_KEYS) {
      if (typeof palette[key] !== 'string' || palette[key] === '') {
        throw new Error(`recipe ${recipe.id} is missing variants.${mode}.${key}`);
      }
    }
  }
}
