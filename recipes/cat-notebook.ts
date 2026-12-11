import type { Recipe } from '../src/recipe.ts';

/**
 * Cat Notebook: sage notebook paper and black ink by day, lamp-lit charcoal by night.
 * Ported from the Indonesian "Buku Kucing" Claude Desktop theme, then re-tuned for
 * DSH's surface stack: the canvas is deeper than the cards, so panes and bubbles
 * read as paper laid on paper instead of one flat plane.
 */
export const catNotebook: Recipe = {
  id: 'cat-notebook',
  name: 'Cat Notebook',
  series: 'notebook',
  animal: 'cat',
  motifs: ['paper', 'stabilo', 'cat'],
  variants: {
    light: {
      surface0: '#e3e6d2',
      surface1: '#eef0e3',
      surface2: '#f9faf2',
      surface3: '#fdfef9',
      ink: '#1b1b18',
      inkSecondary: '#45443e',
      inkMuted: '#63635a',
      accent: '#d97f1f',
      danger: '#b83a2c',
      success: '#4a8038',
      warning: '#b97f10',
      border: '#ccd0bb',
      borderStrong: '#b0b5a0',
    },
    dark: {
      surface0: '#1b1a17',
      surface1: '#23221e',
      surface2: '#2b2924',
      surface3: '#33302a',
      ink: '#f2efe4',
      inkSecondary: '#cbc7b8',
      inkMuted: '#9c978a',
      accent: '#eda13f',
      danger: '#c0392b',
      success: '#4f8a3c',
      warning: '#c98a14',
      border: '#3a372f',
      borderStrong: '#4d4840',
    },
  },
};
