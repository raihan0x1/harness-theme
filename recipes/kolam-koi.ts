import type { Recipe } from '../src/recipe.ts';

/** A koi pond seen from above: jade water by day, deep green by night. */
export const kolamKoi: Recipe = {
  id: 'kolam-koi',
  name: 'Kolam Koi',
  series: 'living-scene',
  animal: 'koi',
  motifs: ['pond', 'lotus', 'bamboo'],
  variants: {
    light: {
      surface0: '#cfe3dc',
      surface1: '#e3efea',
      surface2: '#f7fbf9',
      surface3: '#f7fbf9',
      ink: '#10261f',
      inkSecondary: '#2f473e',
      inkMuted: '#435b52',
      accent: '#b83820',
      danger: '#a92a35',
      success: '#2b7352',
      warning: '#996a12',
      border: '#bdcbc5',
      borderStrong: '#97a7a1',
      pro: '#33708c',
    },
    dark: {
      surface0: '#0d1815',
      surface1: '#14221e',
      surface2: '#1b2b26',
      surface3: '#20322c',
      ink: '#eaf4ee',
      inkSecondary: '#c0d2c9',
      inkMuted: '#93aaa0',
      accent: '#f0714f',
      danger: '#e2606a',
      success: '#6db58f',
      warning: '#d6a145',
      border: '#3b4843',
      borderStrong: '#616e69',
      pro: '#79aecb',
    },
  },
};
