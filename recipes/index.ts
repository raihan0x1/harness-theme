import type { Recipe } from '../src/recipe.ts';
import { catNotebook } from './cat-notebook.ts';
import { liangHamster } from './liang-hamster.ts';
import { atapKampung } from './atap-kampung.ts';
import { kolamKoi } from './kolam-koi.ts';
import { satuGaris } from './satu-garis.ts';

/** Every Recipe this repo ships. */
export const recipes: Recipe[] = [catNotebook, liangHamster, atapKampung, kolamKoi, satuGaris];
