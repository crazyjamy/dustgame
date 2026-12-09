import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css=readFileSync(new URL('../web/card-surfaces.css',import.meta.url),'utf8');
test('neutral card surfaces share a uniform edge without fading content',()=>{
 assert.match(css,/--color-card-edge: rgba\(163, 175, 188, \.12\)/);
 assert.match(css,/box-shadow: inset 0 0 0 1px var\(--color-card-edge\)/);
 assert.doesNotMatch(css,/\bopacity\s*:/);
 assert.match(css,/\.fairy-shop-card/);
 assert.match(css,/\.dust-card\.undiscovered/);
 assert.match(css,/\.journal-section/);
 assert.match(css,/:not\(\.needs-review, \.progress-complete/);
 assert.match(readFileSync(new URL('../web/index.html',import.meta.url),'utf8'),/card-surfaces\.css/);
});
