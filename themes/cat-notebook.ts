import type { Recipe } from '../src/recipe.ts';

/**
 * Cat Notebook: sage notebook paper and black ink by day, lamp-lit charcoal by night.
 * Ported from the Indonesian "Buku Kucing" Claude Desktop theme; borders are the
 * ink-at-10%/20% ring flattened onto each paper, since DSH takes solid values.
 */
export const catNotebook: Recipe = {
  id: 'cat-notebook',
  name: 'Cat Notebook',
  series: 'notebook',
  animal: 'cat',
  motifs: ['paper', 'stabilo', 'cat'],
  variants: {
    light: {
      surface0: '#e6e9d6',
      surface1: '#f2f3e8',
      surface2: '#f8f9f1',
      surface3: '#f8f9f1',
      ink: '#1c1c1a',
      inkSecondary: '#45443e',
      inkMuted: '#5f5f56',
      accent: '#e0892a',
      danger: '#c0392b',
      success: '#4f8a3c',
      warning: '#c98a14',
      border: '#d2d5c3',
      borderStrong: '#bec0b0',
    },
    dark: {
      surface0: '#171a1f',
      surface1: '#1e2228',
      surface2: '#252a31',
      surface3: '#2b3038',
      ink: '#f1efe6',
      inkSecondary: '#c9c6ba',
      inkMuted: '#9c998e',
      accent: '#e0892a',
      danger: '#c0392b',
      success: '#4f8a3c',
      warning: '#c98a14',
      border: '#313437',
      borderStrong: '#47494b',
    },
  },
};
