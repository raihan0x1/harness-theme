import test from 'node:test';
import assert from 'node:assert/strict';

import { compile } from '../src/compile.ts';
import { catNotebook } from '../recipes/cat-notebook.ts';

type Tokens = Record<string, { light: string; dark: string }>;
interface ClientModule {
  inject: string[];
  apply: (ctx: {
    effect: (run: () => () => void) => void;
    theme: { overrideTokens: (source: string, tokens: Tokens) => () => void };
  }) => void;
}

const source = compile(catNotebook, 'dsh').files.find(file => file.path === 'client.js')!.contents;

/** Run the generated client module against the loader DSH ships in the page. */
function loadClient(): ClientModule {
  let factory: (() => ClientModule) | undefined;
  const window = {
    __ModuleLoader__: {
      load: (options: { factory: () => ClientModule }) => { factory = options.factory; },
    },
  };
  new Function('window', source)(window);
  if (factory === undefined) throw new Error('client did not register a factory');
  return factory();
}

test('the DSH client stacks the token override and hands back a disposer', () => {
  const mod = loadClient();
  assert.deepEqual(mod.inject, ['theme']);

  const seen: { source: string; tokens: Tokens }[] = [];
  let disposed = false;
  let cleanup: (() => void) | undefined;
  const ctx = {
    effect: (run: () => () => void) => { cleanup = run(); },
    theme: {
      overrideTokens: (id: string, tokens: Tokens) => {
        seen.push({ source: id, tokens });
        return () => { disposed = true; };
      },
    },
  };

  mod.apply(ctx);

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.source, 'harness-theme-cat-notebook');
  assert.equal(Object.keys(seen[0]!.tokens).length, 27);
  assert.deepEqual(seen[0]!.tokens['--dsw-alias-label-tertiary'], { light: '#63635a', dark: '#9c978a' });

  assert.equal(typeof cleanup, 'function');
  cleanup!();
  assert.equal(disposed, true);
});
