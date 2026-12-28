import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const ui = readFileSync(new URL('../web/dust.mjs', import.meta.url), 'utf8');

test('theme member recommendation uses the short English label that fits narrow member tracks', () => {
  const line = ui.split('\n').find(row => row.includes('theme-recommend-label'));
  assert.ok(line);
  assert.match(line, /class="theme-recommend-label">\$\{pinned\?uiIcon\('pin'\)\+tripCopy\('목표','Goal'\):tripCopy\('추천','Next'\)\}<\/small>/);
});
