import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { TOKEN_MAP } from '../src/harnesses/dsh.ts';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');

/** The token rows the README's table documents. */
function documentedTokens(): string[] {
  return [...readme.matchAll(/^\| `(--dsw-[a-z0-9-]+)` \|/gm)].map(match => match[1]!);
}

test('the README token table matches the tokens the compiler fills', () => {
  const filled = [...TOKEN_MAP.map(([token]) => token), '--dsw-specific-sidebar-tint'];

  assert.deepEqual(documentedTokens().sort(), filled.sort());
  assert.match(readme, new RegExp(`${filled.length} DSH tokens`));
});
