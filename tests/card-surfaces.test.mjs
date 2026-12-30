import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {recordGroup,storyRow} from '../web/story-timeline.mjs';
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
 assert.ok(ui.includes(`class="star-favorite-group\${favAction?' has-inline-action':''}" data-card-surface="group"`));
 assert.match(ui,/class="star-news-group" data-card-surface="group"/);
 assert.match(ui,/class="star-link" data-card-surface="row"/);
 assert.ok(ui.includes("tone==='star-news'?'row':'card'"));
});
test('missing mission and farewell surfaces opt in explicitly without styling postcard art',()=>{
 assert.match(ui,/class="galaxy-stories" data-story-list-origin="galaxy-stories" data-card-surface="card"/);
 assert.match(ui,/class="farewell-memory-card" data-card-surface="card"/);
 assert.match(file('journal-components.mjs'),/class="blueprint-card" data-card-surface="card"/);
 assert.match(file('story-text.mjs'),/class="observation-note star-record-card" data-card-surface="surface"/);
 assert.doesNotMatch(file('final-postcards.mjs'),/data-card-surface/);
});

test('phase 2 replaces legacy selector adapter with explicit roles',()=>{
 for(const name of ['upgrade-card','shop-materials','storage-row-group','dust-card','mission-section','trip-report','farewell-memory-card','missionCollection','observation-birth'])assert.ok(!css.includes('.'+name)&&!css.includes('#'+name),name);
 for(const [name,role] of [['shop-materials','group'],['travelers','surface'],['room-decades','group'],['nari-current-goal','card'],['desk-pouch','card'],['player-options','group']]) {
   const tags=ui.match(new RegExp('class="'+name+'"[^>]*','g'))||[];
   assert.ok(tags.length>0,name);
   assert.ok(tags.every(tag=>tag.includes('data-card-surface="'+role+'"')),name);
 }
 assert.match(ui,/class="recipe-journal"[^\n]*<article data-card-surface="card">/);
 assert.match(ui,/class="trip-report\$\{seconds[^\n]*?data-card-surface="surface"/);
 assert.match(file('licenses.mjs'),/class="player-options license-item" data-card-surface="group"/);
 assert.match(ui,/class="trip-report trip-return">\s*<div class="trip-return-card" data-card-surface="row"/);
});

test('expedition results and starlight share the dialog surface',()=>{
 const sections=ui.match(/<div class="trip-return-card[^"]*"[^>]*>/g);
 assert.equal(sections.length,2);
 for(const section of sections)assert.match(section,/data-card-surface="row"/);
 assert.match(file('notebook-layout.css'),/#modal \.trip-return \{ gap: var\(--space-section\);/);
});
test('card content roles share typography, responsive spacing and touch targets without altering art',()=>{
 for(const role of ['title','description','meta','media','actions','action','footer']) {
   assert.ok(css.includes('[data-card-part="'+role+'"]'),role);
 }
 assert.match(css,/\[data-card-part="title"\] \{[^}]*font-size: var\(--type-item-title\);[^}]*overflow-wrap: anywhere/s);
 assert.match(css,/\[data-card-part="description"\] \{[^}]*font-size: var\(--text-body\);/s);
 assert.match(css,/\[data-card-part="meta"\] \{[^}]*font-size: var\(--type-metadata\);/s);
 assert.match(css,/\[data-card-part="actions"\] \{[^}]*gap: var\(--space-related\);[^}]*flex-wrap: wrap/s);
 assert.match(css,/\[data-card-part="footer"\]\) \{[^}]*min-block-size: var\(--size-reading-target\)/s);
 assert.match(css,/\[data-card-layout="action"\] \{ gap: var\(--space-action\); \}/);
 assert.match(ui,/class="furniture-heading" data-card-part="title"/);
 assert.match(ui,/class="furniture-picture" data-card-part="media"/);
 assert.match(ui,/class="inventory-card-identity"[^\n]*data-card-part="meta"[^\n]*data-card-part="title"/);
 assert.match(ui,/data-card-part="footer" data-furniture-story=/);
 assert.match(ui,/class="farewell-memory-card" data-card-surface="card" data-card-layout="related"/);
 assert.match(ui,/data-card-part="action" data-invite-star=/);
 assert.match(file('journal-components.mjs'),/class="blueprint-card" data-card-surface="card" data-card-layout="action"/);
 assert.match(file('journal-components.mjs'),/data-card-part="action" data-trip-craft=/);
 assert.doesNotMatch(file('final-postcards.mjs'),/data-card-part|data-card-layout/);
});

test('interactive cards and rows share state colors, input lifecycle and press scale',()=>{
 const targets=":is(button, summary):is([data-card-surface=\"card\"], [data-card-surface=\"row\"], [data-card-item])";
 const gate=":not(:disabled, [aria-disabled=\"true\"], .is-locked, .is-selected, .selected, .active, .progress-complete, [aria-selected=\"true\"], [aria-pressed=\"true\"], [aria-current]:not([aria-current=\"false\"]))";
 const scope=":is(#main#main, #modal#modal)";
 assert.ok(css.includes(targets+' {\n  scale: 1;\n  transition: none;'));
 assert.ok(css.includes(targets+gate+'[data-card-press] {\n  background-color: var(--color-surface-pressed);'));
 assert.ok(css.includes('html:not([data-card-pointer="direct"]) '+scope+' '+targets+gate+':hover:not([data-card-press]) {\n    background-color: var(--color-surface-hover);'));
 assert.match(css,/@media \(hover: hover\)/);
 assert.doesNotMatch(css, /:active\s*\{/);
 assert.match(css,/transition: scale var\(--motion-button-release\), background-color var\(--motion-button-state\)/);
 assert.match(css,/transition: scale var\(--motion-button-press\), background-color var\(--motion-button-press\)/);
 assert.ok(css.includes(targets+gate+'[data-card-press] {\n    scale: var(--motion-button-scale);'));
 assert.match(file('motion-tokens.css'),/--motion-button-scale: \.95;/);
 for (const source of [file('galaxy-theme.css'),file('galaxy-theme-1.css')]) {
   assert.match(source,/scale: var\(--motion-button-scale\);/);
 }
 const single='[data-card-surface="group"]:has(> '+targets+':only-child)';
 const pressed='[data-card-surface="group"]:has(> '+targets+gate+':only-child[data-card-press])';
 assert.ok(css.includes(single+' {\n    transition: scale var(--motion-button-release);'));
 assert.ok(css.includes(pressed+' {\n    scale: var(--motion-button-scale);'));
 assert.ok(css.includes(single+' > '+targets+gate+':only-child[data-card-press] {\n    scale: 1;'),'single group and row must not double-scale');
 assert.equal((css.match(/scale: var\(--motion-button-scale\)/g)||[]).length,2,'only pressed targets or their sole-row group shrink');
 assert.match(css,/@media \(prefers-reduced-motion: no-preference\) \{[\s\S]*html:not\(\.reduce-motion, \.simple-effects\)/);
 assert.ok(css.includes(targets+':focus-visible'));
 assert.match(css,/outline: 2px solid var\(--color-focus\)/);
 assert.match(css,/\[data-card-item\]\[data-card-surface="card"\]\.is-unread \{\s*--card-surface-background: var\(--color-reward-surface\)/);
 for(const source of [file('galaxy-theme.css'),file('galaxy-looks.css')]) {
   assert.doesNotMatch(source,/\.chapter-list-row[^{}]*:hover/);
   assert.doesNotMatch(source,/\.shared-record-row[^{}]*:hover/);
 }
 assert.match(ui,/profileRow\('story',tripCopy\('함께 쓴 이야기','Our stories'\)/);
 assert.match(ui,/profileRow\('recipe',label,growing\?next:browse,'data-star-growth','star-growth-link'\)/);
 assert.match(ui,/class="star-link" data-card-surface="row" data-star-favorite/);
 assert.match(file('index.html'),/card-surfaces\.css\?v=shared56-card-feedback-20261213-scale/);
 assert.match(file('index.html'),/card-feedback\.mjs\?v=/);
});

test('story groups paint full-width rows with outer corners and no parent hover',()=>{
 const group='[data-card-list=divided][data-card-surface="group"]:has(> [data-card-item]):not(:has(> :not([data-card-item])))';
 assert.ok(css.includes(group+' {\n  padding-inline: 0;'));
 assert.ok(css.includes(group+' > [data-card-item] {\n  padding-inline: var(--space-panel);\n  inline-size: 100%;\n  margin-inline: 0;'));
 assert.ok(css.includes(group+' > [data-card-item]:first-child {\n  border-start-start-radius: var(--radius-card);\n  border-start-end-radius: var(--radius-card);'));
 assert.ok(css.includes(group+' > [data-card-item]:last-child {\n  border-end-start-radius: var(--radius-card);\n  border-end-end-radius: var(--radius-card);'));
 assert.doesNotMatch(css,/\[data-card-list=divided\][^{}]*:hover/);
 assert.match(css,/\.star-news-group > button\.star-link:first-child \{[^}]*border-start-start-radius: var\(--radius-card\);[^}]*border-end-start-radius: var\(--radius-card\)/);
});

test('favorite and news grouped rows keep the same parent-card corners',()=>{
 assert.ok(css.includes('.star-favorite-group > [data-card-surface="row"]:first-child {\n  border-start-start-radius: var(--radius-card);\n  border-start-end-radius: var(--radius-card);'));
 assert.ok(css.includes('.star-news-group > button.star-link:first-child'));
});
 
test('shared list markup supplies the same roles as card styles and feedback',()=>{
 for(const disclosure of [true,false]) {
   const row=storyRow({title:'Story',disclosure});
   assert.match(row,/<(?:button|summary) [^>]*data-card-item>/);
   for(const mode of ['divided','cards']) {
     assert.ok(recordGroup(row,'',mode).includes('data-card-list="'+mode+'"'));
     assert.ok(css.includes('[data-card-list='+mode+']'));
   }
 }
 assert.match(ui,/class="nari-companion-card" data-card-stack/);
 assert.doesNotMatch(css,/\.(?:nari-|chapter-list-|record-list-)/);
});
test('shared type tokens preserve speech, card and table metrics',()=>{
 for(const [role,value] of Object.entries({'weight-medium':500,'weight-semibold':600,'weight-bold':700})) {
   assert.ok(tokens.includes('--type-'+role+': '+value+';'));
 }
 assert.ok(css.includes('var(--type-weight-bold)'));
 for(const n of [145,150,160]) assert.ok(css.includes('var(--line-height-'+n+')'));
 assert.ok(file('galaxy-looks.css').includes('var(--line-height-160)'));
 for(const role of ['weight-bold','weight-semibold']) assert.ok(file('galaxy-looks.css').includes('var(--type-'+role+')'));
});

test('Nari and album category icons use the same tinted background without changing the page inset',()=>{
 assert.match(tokens,/--color-surface-inset: var\(--color-surface\)/);
 assert.match(tokens,/--color-guide-symbol-surface: color-mix\(in srgb, var\(--color-primary\) 18%, var\(--color-surface-raised\)\)/);
 for(const style of ['collection-layout.css','notebook-layout.css']){
  assert.match(file(style),/\.guide-symbol\s*\{[^}]*background:\s*var\(--color-guide-symbol-surface\)/);
 }
});

test('Nari mutes only collected materials and keeps completion badges legible',()=>{
 const style=file('notebook-layout.css');
 assert.match(style,/\.quest-supplies \.needs-item\s*\{[^}]*background:color-mix\(in srgb,var\(--color-primary\) 9%,var\(--color-surface-raised\)\)/);
 assert.match(style,/\.quest-supplies \.has-item \.material-icon\s*\{[^}]*grayscale\(1\)/);
 assert.match(style,/\.quest-supplies \.has-item \.ui-icon\)\s*\{\s*background:var\(--color-quest-mint\);color:var\(--color-surface-panel\)/);
 assert.match(style,/\.quest-supplies \.needs-item small\s*\{[^}]*color:var\(--color-quest-peach\)/);
});

test('Nari uses the supply palette for expansion costs and marks only funded currencies',()=>{
 const style=file('notebook-layout.css');
 assert.match(style,/\.quest-cost \{[^}]*background:color-mix\(in srgb,var\(--color-primary\) 9%,var\(--color-surface-raised\)\)/);
 assert.match(style,/\.quest-cost:not\(\.funded\) small \{color:var\(--color-quest-peach\)/);
 assert.match(style,/\.quest-cost\.funded \[data-icon="check"\] \{\s*background:var\(--color-quest-mint\)/);
});
