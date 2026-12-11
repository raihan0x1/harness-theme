import test from 'node:test';
import assert from 'node:assert/strict';

import { compile } from '../src/compile.ts';
import { catNotebook } from '../recipes/cat-notebook.ts';

test('Cat Notebook keeps its notebook palette on DSH', () => {
  const pkg = compile(catNotebook, 'dsh');

  assert.deepEqual(pkg.tokens['--dsw-alias-bg-base'], { light: '#e3e6d2', dark: '#1b1a17' });
  assert.deepEqual(pkg.tokens['--dsw-alias-brand-primary'], { light: '#1b1b18', dark: '#f2efe4' });
  assert.deepEqual(pkg.tokens['--dsw-alias-label-tertiary'], { light: '#63635a', dark: '#9c978a' });
  assert.deepEqual(pkg.tokens['--dsw-alias-state-business-primary'], { light: '#d97f1f', dark: '#eda13f' });
});
