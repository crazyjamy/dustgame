import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('unknown portraits return a flat neutral SVG before colored artwork is generated',()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const branch=source.match(/if\(hidden\)return `([^\n]+)`;/)?.[1];
 assert.ok(branch);
 assert.match(branch,/fill="var\(--color-outline\)"/);
 assert.doesNotMatch(branch,/gradient|dust-body|dust-eyes|filter|d\.color/);
 const css=readFileSync(new URL('../web/galaxy-theme.css',import.meta.url),'utf8');
 assert.match(css,/\.dust-card\.undiscovered \.dust-art\.silhouette, \.collection-clue \.dust-art\.silhouette \{ opacity: 1; filter: none; \}/);
});
