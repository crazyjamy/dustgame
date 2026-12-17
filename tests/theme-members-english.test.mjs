import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const css = readFileSync(new URL('../web/collection-layout.css', import.meta.url), 'utf8');

test('English theme members use four wider tracks on narrow phones; Korean keeps the shared five-column grid', () => {
  const block = css.match(/@media \(max-width: 460px\) \{([^}]*\})\s*\}/);
  assert.ok(block, 'narrow English theme member rule');
  assert.match(block[1], /html:lang\(en\) #main \.theme-members \{ grid-template-columns: repeat\(4, minmax\(0, 1fr\)\); \}/);
  assert.doesNotMatch(block[1], /lang\(ko\)/);
});
