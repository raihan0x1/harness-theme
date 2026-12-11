import test from 'node:test';
import assert from 'node:assert/strict';

import { compile } from '../src/compile.ts';
import type { Recipe } from '../src/recipe.ts';

const fixture: Recipe = {
  id: 'demo',
  name: 'Demo',
  series: 'notebook',
  animal: 'cat',
  variants: {
    light: {
      surface0: '#101010', surface1: '#111111', surface2: '#121212', surface3: '#131313',
      ink: '#fafafa', inkSecondary: '#e0e0e0', inkMuted: '#b0b0b0',
      accent: '#ff8800', danger: '#cc0000', success: '#008800', warning: '#cc8800',
      border: '#dddddd', borderStrong: '#999999',
    },
    dark: {
      surface0: '#202020', surface1: '#212121', surface2: '#222222', surface3: '#232323',
      ink: '#111111', inkSecondary: '#333333', inkMuted: '#555555',
      accent: '#ffaa33', danger: '#ee2222', success: '#22aa22', warning: '#eeaa22',
      border: '#444444', borderStrong: '#666666',
    },
  },
};

test('maps recipe colours onto the DSH alias tokens, both modes', () => {
  const pkg = compile(fixture, 'dsh');

  assert.deepEqual(pkg.tokens['--dsw-alias-bg-base'], { light: '#101010', dark: '#202020' });
  assert.deepEqual(pkg.tokens['--dsw-alias-bg-layer-3'], { light: '#131313', dark: '#232323' });
  assert.deepEqual(pkg.tokens['--dsw-specific-sidebar-fill'], { light: '#111111', dark: '#212121' });
  assert.equal(Object.keys(pkg.tokens).length, 27);
});

test('puts the accent on the tokens the interface paints, not on brand ink', () => {
  const pkg = compile(fixture, 'dsh');

  // brand-primary is DSH's monochrome brand ink: light near-black, dark near-white.
  assert.deepEqual(pkg.tokens['--dsw-alias-brand-primary'], { light: '#fafafa', dark: '#111111' });
  // The visible accent lives here.
  assert.deepEqual(pkg.tokens['--dsw-alias-state-business-primary'], { light: '#ff8800', dark: '#ffaa33' });
  assert.deepEqual(pkg.tokens['--dsw-alias-button-info-fill'], { light: '#ff8800', dark: '#ffaa33' });
  assert.deepEqual(pkg.tokens['--dsw-alias-link'], { light: '#ff8800', dark: '#ffaa33' });
});

test('paints the composer and code surfaces from the card role', () => {
  const pkg = compile(fixture, 'dsh');

  assert.deepEqual(pkg.tokens['--dsw-specific-input-major'], { light: '#121212', dark: '#222222' });
  assert.deepEqual(pkg.tokens['--dsw-alias-markdown-code-block'], { light: '#121212', dark: '#222222' });
});

test('emits an installable DSH bundle', () => {
  const pkg = compile(fixture, 'dsh');
  const paths = pkg.files.map(file => file.path).sort();

  assert.deepEqual(paths, ['client.js', 'cordis.patch.yml', 'docs/DETAIL.md', 'icon.svg', 'index.js', 'locale/en.json', 'package.json']);

  const manifest = JSON.parse(pkg.files.find(file => file.path === 'package.json')!.contents);
  const locale = JSON.parse(pkg.files.find(file => file.path === 'locale/en.json')!.contents);
  assert.equal(locale.meta.title, 'Demo');
  assert.equal(locale.meta.detail, 'docs/DETAIL.md');
  assert.ok(manifest.files.includes('icon.svg'));
  assert.match(pkg.files.find(file => file.path === 'icon.svg')!.contents, /#101010/);
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml');
  assert.equal(manifest.dsh.client.platform, 'web');
  assert.deepEqual(manifest.dsh.client.inject, ['@deepseek-ai/dsh-client-ui-theme']);

  const client = pkg.files.find(file => file.path === 'client.js')!.contents;
  assert.match(client, /overrideTokens/);
  assert.match(client, /--dsw-alias-bg-base/);
  assert.match(client, /#101010/);
});

test('refuses a harness it cannot compile for', () => {
  assert.throws(() => compile(fixture, 'nope' as never), /unknown harness: nope/);
});

test('refuses a recipe with a missing palette value', () => {
  const broken = structuredClone(fixture) as Recipe;
  delete (broken.variants.light as Partial<typeof fixture.variants.light>).accent;
  assert.throws(() => compile(broken, 'dsh'), /accent/);
});

test('refuses a palette value that is not hex', () => {
  const broken = structuredClone(fixture) as Recipe;
  broken.variants.light.accent = 'orange';
  assert.throws(() => compile(broken, 'dsh'), /variants\.light\.accent/);
});

test('adds the sidebar wash when the recipe carries a tint', () => {
  const tinted = structuredClone(fixture) as Recipe;
  tinted.variants.light.tint = '#d9b98a12';
  tinted.variants.dark.tint = '#e8a04a10';

  const pkg = compile(tinted, 'dsh');
  assert.equal(Object.keys(pkg.tokens).length, 28);
  assert.deepEqual(pkg.tokens['--dsw-specific-sidebar-tint'], { light: '#d9b98a12', dark: '#e8a04a10' });
});

test('refuses a tint that is not hex with alpha, and one set in only one variant', () => {
  const bad = structuredClone(fixture) as Recipe;
  bad.variants.light.tint = '#d9b98a';
  bad.variants.dark.tint = '#e8a04a10';
  assert.throws(() => compile(bad, 'dsh'), /variants\.light\.tint/);

  const uneven = structuredClone(fixture) as Recipe;
  uneven.variants.light.tint = '#d9b98a12';
  assert.throws(() => compile(uneven, 'dsh'), /both variants/);
});
