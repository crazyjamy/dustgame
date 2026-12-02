import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('motion declarations use defined timing tokens', () => {
  const root = new URL('../web/', import.meta.url);
  const read = name => readFileSync(new URL(name, root), 'utf8');
  const tokens = new Set([...read('motion-tokens.css').matchAll(/(--motion-[\w-]+)\s*:/g)].map(match => match[1]));
  for (const name of readdirSync(root).filter(name => name.endsWith('.css'))) {
    const css = read(name);
    for (const [, token] of css.matchAll(/var\((--motion-[\w-]+)/g)) assert.ok(tokens.has(token), token);
    for (const [, value] of css.matchAll(/\b(?:transition|animation)(?:-[\w-]+)?\s*:\s*([^;}]+)/g)) {
      assert.doesNotMatch(value, /(?:\d(?:ms|s)\b|cubic-bezier\(|(?<![\w-])(?:ease(?:-in-out|-in|-out)?|linear|step-end)\b)/, name + ': ' + value);
    }
  }
});

test('each component-action recipe is defined once and used by a game stylesheet', () => {
  const root = new URL('../web/', import.meta.url);
  const read = name => readFileSync(new URL(name, root), 'utf8');
  const definitions = read('motion-tokens.css');
  const styles = readdirSync(root).filter(name => name.endsWith('.css') && name !== 'motion-tokens.css').map(read).join('\n');
  const seen = new Set();
  for (const [, name, value] of definitions.split('}')[0].matchAll(/(--motion-[\w-]+):\s*([^;]+);/g)) {
    assert.ok(!seen.has(name), 'duplicate ' + name);
    seen.add(name);
    if (value.includes(') var(--motion-easing-')) assert.ok(styles.includes('var(' + name + ')'), 'unused ' + name);
  }
});

test('JavaScript feedback timers and canvas effects resolve to tokens in the shipped stylesheet', () => {
  const root = new URL('../web/', import.meta.url);
  const read = name => readFileSync(new URL(name, root), 'utf8');
  const css = read('motion-tokens.css');
  const tokens = new Set([...css.matchAll(/(--motion-[\w-]+)\s*:/g)].map(match => match[1]));
  const literalTimers = [];
  for (const name of readdirSync(root).filter(name => name.endsWith('.mjs'))) {
    const source = read(name);
    for (const [, key] of source.matchAll(/motionMs\((?:getComputedStyle\([^;\n]*?\)|\w+),\s*'([\w-]+)'/g)) {
      if (key !== 'desk-') assert.ok(tokens.has('--motion-' + key), key);
    }
    for (const [timer] of source.matchAll(/\bsetTimeout\([^\n]*?,\s*\d+\s*\)/g)) literalTimers.push(timer);
  }
  // Blob URLs need time to reach the file downloader; this is resource cleanup.
  assert.deepEqual(literalTimers, ['setTimeout(() => URL.revokeObjectURL(url), 1000)']);
  for (const [, name] of read('desk-scene.mjs').matchAll(/\bduration\('([\w-]+)'\)/g)) {
    assert.ok(tokens.has('--motion-desk-' + name), name);
  }
});
