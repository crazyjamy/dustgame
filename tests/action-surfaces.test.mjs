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
 assert.match(src,/const upgradeButton=canUpgrade\(state,level\)\s*\?\x60<button class="button secondary action-accent action-compact"[^\n]+\s*:upgradeLock\(level,price\)/);
 assert.match(src,/!owned&&affordable\?'action-accent':''/);
 assert.match(src,/placed\?'secondary':'primary'/);
 assert.match(src,/text-button detail-link card-footer-action/);
});

test('shop furniture: unowned rows show the condition, claim only when ready, stories on side icon, owned cards keep the footer (UX 14-3)',()=>{
 const src=read('dust.mjs').split('function furnitureCard(f){')[1].split('function shelfHeader')[0];
 const compact=src.slice(src.indexOf('if(!owned)'),src.indexOf('const lv=furnitureLevel'));
 assert.match(compact,/class="furniture-card furniture-card-compact" data-card-surface="row"/);
 assert.match(compact,/<div class="furniture-compact-main">/);
 assert.doesNotMatch(compact,/data-quest-guide/);
 assert.match(compact,/\$\{ready\?'':`<p data-card-part="description">\$\{esc\(displayCopy\(condition\)\)\}<\/p>`\}/);
 assert.match(compact,/\$\{ready\?`<button [^`]*data-claim-furniture="\$\{f\.id\}"[^`]*`:''\}/);
 assert.match(compact,/class="text-button furniture-compact-story" data-furniture-story="\$\{f\.id\}:0"/);
 assert.match(compact,/uiIcon\('story'\)/);
 const style=read('shop-compact.css');
 assert.match(style,/\.furniture-card-compact \{[^}]*gap: var\(--space-related\)/);
 assert.match(style,/\.furniture-compact-story \{[^}]*min-inline-size: var\(--size-reading-target\)[^}]*min-block-size: var\(--size-reading-target\)[^}]*background: var\(--color-button-neutral\)/);
 assert.match(compact,/tripCopy\('이야기 보기','View stories'\)/);
 assert.doesNotMatch(compact,/\/ 10/);
 assert.ok(src.indexOf('furniture-toolbar')<src.indexOf('card-footer-action furniture-story-footer'));
 assert.doesNotMatch(src,/furniture-story-link/);
 assert.match(read('star-detail.css'),/\.text-button\.card-footer-action\s*\{/);
});

test('disabled action surfaces and shortage metadata stay readable',()=>{
 const css=read('action-surfaces.css'), tokens=read('color-tokens.css');
 assert.match(tokens,/--color-button-disabled: var\(--color-surface-container-highest\)/);
 assert.match(tokens,/--color-button-on-disabled: #a0aab5/);
 assert.match(css,/:is\(:disabled, \[aria-disabled="true"\]\) small \{\s*opacity: 1;\s*color: var\(--color-button-disabled-detail\)/);
 assert.match(read('dust.mjs'),/missing>0\?'disabled':''/);
});
test('shop artwork background has no elliptical lighting',()=>{
 assert.match(read('action-surfaces.css'),/#main #shopPanel \.furniture-card \.furniture-picture \{ background: transparent; \}/);
});

test('return overview navigates, only the claim spends the pending reward',()=>{
 const src=read('dust.mjs');
 assert.match(src,/class="button secondary action-accent full" data-trip-tab="discover"/);
 assert.match(src,/class="button reward full action-large" data-trip-collect/);
 assert.match(src,/class="button secondary full" data-card-part="action" data-trip-plan=/);
 assert.match(src,/class="button primary full action-large" data-trip-start=/);
 const css=read('action-surfaces.css');
 assert.match(css,/button\.button\.full:is\(\.primary,\.reward,\.action-large\)[^{]+\{\s*min-block-size: var\(--size-action-large\)/);
 assert.match(css,/button\.text-button:focus-visible\s*\{\s*outline: 2px solid var\(--color-focus\)/);
});
