import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {recordGroup} from '../web/story-timeline.mjs';
const file=name=>readFileSync(new URL('../web/'+name,import.meta.url),'utf8');
const css=file('card-surfaces.css'),tokens=file('color-tokens.css'),ui=file('dust.mjs');
test('neutral card roles share one token and a uniform inset edge without fading content',()=>{
 assert.match(tokens,/--color-card-edge: rgba\(163, 175, 188, \.05\)/);
 assert.doesNotMatch(css,/--color-card-edge\s*:/);
 assert.match(css,/box-shadow: inset 0 0 0 1px var\(--color-card-edge\)/);
 assert.doesNotMatch(css,/\bopacity\s*:/);
 for(const role of ['card','group','muted','surface','row'])assert.ok(css.includes('[data-card-surface="'+role+'"]'));
 assert.match(css,/:not\(\.needs-review, \.progress-complete, \.is-new, \[aria-selected="true"\], \[aria-pressed="true"\]\)/);
 assert.match(file('index.html'),/card-surfaces\.css/);
});
test('stored stars and profile groups have a single outer edge; embedded rows are flat',()=>{
 assert.match(ui,/class="storage-card" data-card-surface="row"/);
 assert.match(ui,/'storage-grid storage-row-group','spaced','group'/);
 assert.match(recordGroup('<article>star</article>','storage-row-group','spaced','group'),/data-card-surface="group"/);
 assert.doesNotMatch(recordGroup('<article>record</article>'),/data-card-surface/);
 assert.match(css,/\[data-card-surface="row"\] \{[^}]*background: transparent;[^}]*border: 0;[^}]*border-radius: var\(--radius-flat\);[^}]*box-shadow: none;/s);
 assert.match(ui,/class="star-favorite-group" data-card-surface="group"/);
 assert.match(ui,/class="star-news-group" data-card-surface="group"/);
 assert.match(ui,/class="star-link" data-card-surface="row"/);
 assert.ok(ui.includes("tone==='star-news'?'row':'card'"));
});
test('missing mission and farewell surfaces opt in explicitly without styling postcard art',()=>{
 assert.match(ui,/class="mission-section" data-card-surface="group" id="missionCollection"/);
 assert.match(ui,/class="mission-progress" data-card-surface="group"/);
 assert.match(ui,/class="farewell-memory-card" data-card-surface="card"/);
 assert.match(file('journal-components.mjs'),/class="blueprint-card" data-card-surface="card"/);
 assert.match(file('story-text.mjs'),/class="observation-note star-record-card" data-card-surface="surface"/);
 assert.doesNotMatch(file('final-postcards.mjs'),/data-card-surface/);
});

test('phase 2 replaces legacy selector adapter with explicit roles',()=>{
 for(const name of ['upgrade-card','shop-materials','storage-row-group','dust-card','mission-section','trip-report','farewell-memory-card','missionCollection','observation-birth'])assert.ok(!css.includes('.'+name)&&!css.includes('#'+name),name);
 for(const [name,role] of [['material-set','group'],['shop-materials','group'],['travelers','surface'],['room-decades','group'],['growth-journey','group'],['desk-pouch','card'],['player-options','group']]) {
   const tags=ui.match(new RegExp('class="'+name+'"[^>]*','g'))||[];
   assert.ok(tags.length>0,name);
   assert.ok(tags.every(tag=>tag.includes('data-card-surface="'+role+'"')),name);
 }
 assert.match(ui,/class="recipe-journal"[^\n]*<article data-card-surface="card">/);
 assert.match(ui,/class="trip-report\$\{seconds[^\n]*?data-card-surface="surface"/);
 assert.match(file('licenses.mjs'),/class="player-options license-item" data-card-surface="group"/);
 assert.match(ui,/class="trip-report trip-return">\s*<div class="trip-return-card" data-card-surface="surface"/);
});
