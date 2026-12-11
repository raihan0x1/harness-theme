import test from 'node:test';
import assert from 'node:assert/strict';

import { compile } from '../src/compile.ts';
import { catNotebook } from '../recipes/cat-notebook.ts';

const pkg = compile(catNotebook, 'codex');

function payload(path: string) {
  const file = pkg.files.find(entry => entry.path === path);
  assert.ok(file, `missing ${path}`);
  assert.match(file.contents, /^codex-theme-v1:/);
  return JSON.parse(file.contents.slice('codex-theme-v1:'.length));
}

test('emits one Codex import string per variant', () => {
  assert.deepEqual(pkg.files.map(file => file.path).sort(),
    ['README.md', 'cat-notebook-dark.txt', 'cat-notebook-light.txt']);

  const light = payload('cat-notebook-light.txt');
  const dark = payload('cat-notebook-dark.txt');

  assert.equal(light.variant, 'light');
  assert.equal(dark.variant, 'dark');
  assert.equal(light.codeThemeId, 'one');
  assert.equal(light.theme.accent, catNotebook.variants.light.accent);
  assert.equal(light.theme.surface, catNotebook.variants.light.surface0);
  assert.equal(dark.theme.accent, catNotebook.variants.dark.accent);
  assert.equal(dark.theme.ink, catNotebook.variants.dark.ink);
});

test('carries the palette into Codex semantic colours', () => {
  const dark = payload('cat-notebook-dark.txt');
  assert.equal(dark.theme.semanticColors.diffAdded, catNotebook.variants.dark.success);
  assert.equal(dark.theme.semanticColors.diffRemoved, catNotebook.variants.dark.danger);
});
