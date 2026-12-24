import type { Recipe } from '../src/recipe.ts';

/** A hamster burrow under a sunflower field: seed-husk paper by day, moonlit soil by night. */
export const liangHamster: Recipe = {
  id: 'liang-hamster',
  name: 'Liang Hamster',
  series: 'living-scene',
  animal: 'hamster',
  motifs: ['burrow', 'sunflower', 'seed'],
  variants: {
    light: {
      surface0: '#f6e8ca',
      surface1: '#fbf1dc',
      surface2: '#fffaf0',
      surface3: '#fffaf0',
      ink: '#33200f',
      inkSecondary: '#463019',
      inkMuted: '#573d26',
      accent: '#a5470f',
      danger: '#a92c2c',
      success: '#3f6f2c',
      warning: '#8f6410',
      border: '#d3c7b3',
      borderStrong: '#ab9d8a',
      pro: '#2f6a86',
    },
    dark: {
      surface0: '#111927',
      surface1: '#182231',
      surface2: '#1f2b3c',
      surface3: '#253246',
      ink: '#f6eee1',
      inkSecondary: '#d2cfc9',
      inkMuted: '#a3a9b1',
      accent: '#f3b04a',
      danger: '#ea7069',
      success: '#86b970',
      warning: '#dba445',
      border: '#404751',
      borderStrong: '#686b70',
      pro: '#82b8d6',
    },
  },
};
