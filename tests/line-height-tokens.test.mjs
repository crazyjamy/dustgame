import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const dist = new URL('../web/', import.meta.url);
const read = name => readFileSync(new URL(name, dist), 'utf8');

test('game styles use declared line-height tokens for every value on the scale', () => {
  const scale = new Map([...read('color-tokens.css').matchAll(/(--line-height-\d+)\s*:\s*([\d.]+)\s*;/g)].map(m => [m[2], m[1]]));
  assert.ok(scale.size >= 16, 'line-height scale is declared in color-tokens.css');
  for (const [value, name] of scale) assert.equal(name, '--line-height-' + Math.round(Number(value) * 100), name + ' names its ratio');
  const tokens = new Set(scale.values());
  for (const file of readdirSync(dist).filter(name => name.endsWith('.css') && !name.endsWith('-tokens.css') && name !== 'galaxy-theme.css')) {
    const css = read(file);
    for (const [, name] of css.matchAll(/var\((--line-height-[\w-]+)\)/g)) assert.ok(tokens.has(name), file + ' uses undefined ' + name);
    for (const [, value] of css.matchAll(/\bline-height\s*:\s*([\d.]+)\s*(?:!important\s*)?[;}]/g)) {
      assert.ok(!scale.has(value), file + ' uses line-height ' + value + ' instead of ' + scale.get(value));
    }
  }
});
