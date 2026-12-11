import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css = readFileSync(new URL('../web/notebook-layout.css', import.meta.url), 'utf8');
const html = readFileSync(new URL('../web/index.html', import.meta.url), 'utf8');
test('expanded chapter markers and connectors share the header anchor', () => {
  assert.match(css, /--timeline-anchor: calc\(var\(--chapter-header-size\) \/ 2\)/);
  assert.match(css, /background-size: 2px var\(--timeline-anchor\)/);
  assert.match(css, /::before,[\s\S]*?::after\s*\{\s*top: var\(--timeline-anchor\)/);
  assert.match(css, /summary\.chapter-list-row\s*\{\s*min-height: var\(--chapter-header-size\)/);
});
test('desktop table reserves 54 percent for expansion cost and loads the layout stylesheet', () => {
  assert.match(css, /@media \(min-width: 768px\)[\s\S]*?growth-levels th:first-child \{ width: 28%; \}/);
  assert.match(css, /thead th:nth-child\(2\) \{ width: 18%; \}/);
  assert.match(html, /notebook-layout\.css\?v=shared-story-scroll-1/);
});
