import type { Recipe } from '../src/recipe.ts';

/** Almost empty: a cat and its yarn in a single pen stroke. */
export const satuGaris: Recipe = {
  id: 'satu-garis',
  name: 'Satu Garis',
  series: 'living-scene',
  animal: 'cat',
  motifs: ['pen line', 'yarn'],
  variants: {
    light: {
      surface0: '#e4e6ea',
      surface1: '#eff0f3',
      surface2: '#fcfcfd',
      surface3: '#fcfcfd',
      ink: '#16181d',
      inkSecondary: '#3b3f48',
      inkMuted: '#565b66',
      accent: '#1f54c4',
      danger: '#b62f36',
      success: '#2c7450',
      warning: '#96680f',
      border: '#c8c9cc',
      borderStrong: '#a1a2a6',
      pro: '#4d63a0',
    },
    dark: {
      surface0: '#131519',
      surface1: '#1b1e23',
      surface2: '#23272d',
      surface3: '#292d34',
      ink: '#eff1f4',
      inkSecondary: '#c6cad2',
      inkMuted: '#9ba1ac',
      accent: '#84abff',
      danger: '#e96d72',
      success: '#73b893',
      warning: '#d6a24a',
      border: '#414449',
      borderStrong: '#676a6e',
      pro: '#a3b4e6',
    },
  },
};
