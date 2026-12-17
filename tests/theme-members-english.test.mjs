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

test('the narrowest English phones use three tracks so the longest star name fits whole', () => {
  const block = css.match(/@media \(max-width: 359px\) \{([^}]*\})\s*\}/);
  assert.ok(block, 'narrowest English theme member rule');
  assert.match(block[1], /html:lang\(en\) #main \.theme-members \{ grid-template-columns: repeat\(3, minmax\(0, 1fr\)\); \}/);
  assert.ok(css.indexOf('max-width: 359px') > css.indexOf('max-width: 460px'), 'three-column rule follows the four-column rule');
});

