import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const dist = new URL('../web/', import.meta.url);
const read = name => readFileSync(new URL(name, dist), 'utf8');

test('game styles use declared radius tokens or inherit the parent shape', () => {
  const tokens = new Set([...read('color-tokens.css').matchAll(/(--radius-[\w-]+)\s*:/g)].map(match => match[1]));
  for (const file of readdirSync(dist).filter(name => name.endsWith('.css'))) {
    const css = read(file);
    for (const [, name] of css.matchAll(/var\((--radius-[\w-]+)\)/g)) {
      assert.ok(tokens.has(name), file + ' uses undefined ' + name);
    }
    for (const [, value] of css.matchAll(/\bborder(?:-[a-z]+-[a-z]+)?-radius\s*:\s*([^;}]+)/g)) {
      assert.match(value.trim(), /^(?:inherit|var\(--radius-[\w-]+\)(?:\s+var\(--radius-[\w-]+\)){0,3})$/, file + ' uses ' + value);
    }
  }
});
