import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../web/'+name,import.meta.url),'utf8');
test('action importance uses shared flat surfaces without affecting text links',()=>{
 const tokens=read('color-tokens.css'), css=read('action-surfaces.css'), html=read('index.html');
 for(const role of ['neutral','accent','primary','disabled']) assert.match(tokens,new RegExp('--color-button-'+role+':'));
 assert.match(css,/\.button\.secondary\.action-accent/);
 assert.match(css,/border-color: transparent/);
 assert.match(css,/box-shadow: none/);
 assert.match(css,/:not\(\.text-button\)/);
 assert.match(css,/:is\(:disabled, \[aria-disabled="true"\]\)/);
 assert.match(css,/outline: 2px solid var\(--color-focus\)/);
 assert.ok(html.lastIndexOf('action-surfaces.css')>html.lastIndexOf('notebook-layout.css'));
});
test('furniture shelf distinguishes upgrade, available ornament and placement',()=>{
 const src=read('dust.mjs');
 assert.match(src,/const upgradeButton=next\?\x60<button class="button secondary action-accent action-compact"/);
 assert.match(src,/!owned&&stock>=cost\?'action-accent':''/);
 assert.match(src,/placed\?'secondary':'primary'/);
 assert.match(src,/text-button detail-link card-footer-action/);
});
