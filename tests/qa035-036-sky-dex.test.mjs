// QA-035 / QA-036 (2026-12-26): the sky plan "more" buttons had no size role (43px tall), and the
// second dex heading lost its section gap to the shared collection title margin.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../web/'+f,import.meta.url),'utf8');
test('QA-035: the sky plan "more" buttons use the large action role',()=>{
 const tags=[...read('dust.mjs').matchAll(/<button[^>]*data-sky-more=[^>]*>/g)].map(m=>m[0]);
 assert.ok(tags.length);
 for(const t of tags)assert.match(t,/class="button secondary full action-large"/);
});
test('QA-036: the second dex group keeps a section gap above its heading',()=>{
 const css=read('collection-layout.css');
 assert.match(css,/#main #collectionPanel \[data-section-title\] \{[^}]*margin:0 0 var\(--space-related\);/);
 assert.match(css,/#main #collectionPanel #dustFilterResults \.dust-grid-heading:not\(:first-child\) \{margin-block-start:var\(--space-section\)\}/);
});
