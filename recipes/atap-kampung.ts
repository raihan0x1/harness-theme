import type { Recipe } from '../src/recipe.ts';

/** Village rooftops: pale morning sky by day, lamp-lit clay by night. */
export const atapKampung: Recipe = {
  id: 'atap-kampung',
  name: 'Atap Kampung',
  series: 'living-scene',
  animal: 'cat',
  motifs: ['rooftop', 'laundry', 'kite'],
  variants: {
    light: {
      surface0: '#d3e2e8',
      surface1: '#e6eff2',
      surface2: '#f8fbfb',
      surface3: '#f8fbfb',
      ink: '#14252d',
      inkSecondary: '#33474f',
      inkMuted: '#465a63',
      accent: '#1c6787',
      danger: '#b3322b',
      success: '#2f7350',
      warning: '#a06a10',
      border: '#c0cbcf',
      borderStrong: '#9aa6ab',
      pro: '#3f669e',
    },
    dark: {
      surface0: '#1b1412',
      surface1: '#251c19',
      surface2: '#2e2320',
      surface3: '#352925',
      ink: '#f6ebe1',
      inkSecondary: '#d8c6b9',
      inkMuted: '#b19d90',
      accent: '#f0b04e',
      danger: '#e0675a',
      success: '#74b18a',
      warning: '#d99a3a',
      border: '#4b413d',
      borderStrong: '#706761',
      pro: '#86a9d6',
    },
  },
};
