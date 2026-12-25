// QA-032 / QA-033 (2026-12-25): full-width buttons without an action role fell back to the base
// .button (min 40px → 43px tall, 12px text); the stored-pair card lost its padding outside dialogs.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../web/'+f,import.meta.url),'utf8');
const dust=read('dust.mjs'),journal=read('journal-components.mjs');
const tagWith=(src,attr)=>[...src.matchAll(/<button[^>]*>/g)].map(m=>m[0]).filter(t=>t.includes(attr)&&/ full/.test(t));
test('QA-032: full-width action buttons use the large action role (48px, 14px)',()=>{
 for(const [src,attr] of [[dust,'data-quest-guide="growth"'],[dust,'data-pair-action='],[dust,'data-first-sky='],[dust,'data-page="mix"'],[dust,'data-trip-craft='],[journal,'data-trip-craft=']]){
  const tags=tagWith(src,attr);assert.ok(tags.length,attr+' button exists');
  for(const t of tags)assert.match(t,/class="button (primary|secondary|\$\{primary\?'primary':'secondary'\}) full action-large"/,attr);
 }
 assert.match(read('journal-components.css'),/\.blueprint-card \.button\.action-large \{ min-height: var\(--size-action-large\); \}/);
});
test('QA-033: card stacks keep their panel padding and spacing on the main page too',()=>{
 const css=read('card-surfaces.css');
 assert.match(css,/:is\(#main, #modal\) \[data-card-stack\] \{\n  display: grid;\n  grid-template-columns: minmax\(0, 1fr\);\n  padding: var\(--space-panel\);/);
 assert.match(css,/#main \[data-card-stack\] \{ margin-block-end: var\(--space-grid\); \}/);
});
