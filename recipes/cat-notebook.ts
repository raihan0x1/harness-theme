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
      surface0: '#dfe3cf',
      surface1: '#eef0e3',
      surface2: '#fbf9f0',
      surface3: '#fffdf7',
      ink: '#1b1b18',
      inkSecondary: '#45443e',
      inkMuted: '#55554b',
      accent: '#d97f1f',
      danger: '#b83a2c',
      success: '#4a8038',
      warning: '#b97f10',
      border: '#c8ccb6',
      borderStrong: '#aeb39c',
      tint: '#d9b98a12',
    },
    dark: {
      surface0: '#191813',
      surface1: '#23221d',
      surface2: '#2d2a24',
      surface3: '#36322b',
      ink: '#f2efe4',
      inkSecondary: '#cbc7b8',
      inkMuted: '#aaa392',
      accent: '#eda13f',
      danger: '#c0392b',
      success: '#4f8a3c',
      warning: '#c98a14',
      border: '#3d3930',
      borderStrong: '#524d43',
      tint: '#e8a04a10',
    },
  },
};
