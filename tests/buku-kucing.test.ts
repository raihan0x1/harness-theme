import test from 'node:test';
import assert from 'node:assert/strict';

import { compile } from '../src/compile.ts';
import { bukuKucing } from '../themes/buku-kucing.ts';

test('Buku Kucing keeps its notebook palette on DSH', () => {
  const pkg = compile(bukuKucing, 'dsh');

  assert.deepEqual(pkg.tokens['--dsw-alias-bg-base'], { light: '#e6e9d6', dark: '#171a1f' });
  assert.deepEqual(pkg.tokens['--dsw-alias-brand-primary'], { light: '#e0892a', dark: '#e0892a' });
  assert.deepEqual(pkg.tokens['--dsw-alias-label-primary'], { light: '#1c1c1a', dark: '#f1efe6' });
});
