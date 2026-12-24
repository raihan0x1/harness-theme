import test from 'node:test';
import assert from 'node:assert/strict';

// Through a variable: the plugin's own types ('claude-code') exist only inside Claude Code.
const looksUrl = new URL('../plugins/claude/hooks/looks.ts', import.meta.url).href;
const { LOOK_NAMES, LOOKS, themeOf } = await import(looksUrl) as {
  LOOK_NAMES: string[];
  LOOKS: Record<string, { draw?: (state: string) => string }>;
  themeOf: (name: string) => { problems: string[] };
};

const MOODS = ['idle', 'work', 'tool', 'done', 'ask', 'error'];

test('every look loads, and Claude Desktop will paint it', () => {
  for (const name of LOOK_NAMES) {
    const blocking = themeOf(name).problems.filter(line => line.startsWith("Desktop won't paint"));
    assert.deepEqual(blocking, [], name);
  }
});

test('every scene stays inside what Claude Desktop draws', () => {
  for (const name of LOOK_NAMES) {
    const draw = LOOKS[name]!.draw;
    if (draw === undefined) continue;
    const drawings = MOODS.map(mood => draw(`m-${mood}`));
    assert.equal(new Set(drawings).size, MOODS.length, `${name} draws each mood`);
    const svg = drawings[0]!;
    // Desktop spells the markup out again and refuses it past 131,072; short tags can double it.
    assert.ok(svg.length < 55_000, `${name} is ${svg.length} characters`);
    assert.doesNotMatch(svg, /<image|<foreignObject|<script|href|@import|url\((?!#)|undefined|NaN/i, name);
    assert.ok((svg.match(/<(pattern|mask|clipPath|marker)\b/g) ?? []).length < 256, name);
    const declared = new Set([...svg.matchAll(/--(\w+):/g)].map(match => match[1]));
    const missing = [...svg.matchAll(/var\(--(\w+)/g)].map(match => match[1]!).filter(key => !declared.has(key));
    assert.deepEqual(missing, [], `${name} colours`);
  }
});
