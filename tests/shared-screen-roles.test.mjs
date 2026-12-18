import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {notificationRow} from '../web/story-timeline.mjs';
const web=new URL('../web/',import.meta.url);
const read=file=>readFileSync(new URL(file,web),'utf8');
const ui=read('dust.mjs');
test('status rows and grouped cards preserve their separate surfaces',()=>{
 assert.match(ui,/furnitureMissionRow,rows=>taskRowGroup\(rows,'group'\)/);
 assert.match(ui,/class="sky-missing" data-card-surface="row"/);
 assert.match(ui,/'sky-missing-group','divided','group'/);
 assert.match(ui,/class="memory-reward" data-card-surface="card"/);
 assert.match(ui,/class="offline-policy" data-card-surface="surface"/);
 assert.match(ui,/class="shelf-growth"><h3 data-card-part="title"/);
 assert.match(ui,/class="empty-storage".*<p data-card-part="description">/);
 assert.equal(ui.match(/class="material-card" data-card-surface="row".*?<h3 data-card-part="title">.*?<p data-card-part="meta">/g).length,2);
});
test('journal and mission headings use the section title token, records label time and category as metadata',()=>{
 assert.match(read('card-surfaces.css'),/\[data-section-title\]\s*\{\s*font-size: var\(--type-section-title\)/);
 assert.match(ui,/data-section-title id="nari-postcard-title"/);
 assert.match(ui,/data-section-title id="settingsRecordsTitle"/);
 const row=notificationRow({title:'Star',time:'12',label:'Story',art:'',body:'text'});
 assert.equal(row.match(/data-card-part="meta"/g).length,2);
 assert.match(row,/data-card-part="media"/);
});
test('studio UI takes colors, touch targets and spacing from shared tokens independently of sky artwork',()=>{
 const css=read('galaxy-looks.css').split('.gl-studio{display:grid;')[1].split('/* The map')[0];
 assert.doesNotMatch(css,/#[a-f\d]{3,8}\b|(?:padding|gap|min-height|margin-top):\d+px/i);
 for(const token of ['--color-action-primary','--color-success-text','--color-error-text','--space-panel','--size-reading-target'])assert.ok(css.includes('var('+token+')'));
 assert.match(read('galaxy-looks.mjs'),/data-card-part="action" class="button primary" data-look-commit/);
});
test('shared layout and content roles are unique per tag in view templates',()=>{
 for(const file of readdirSync(web).filter(f=>f.endsWith('.mjs'))){
  for(const tag of read(file).matchAll(/<[a-z][^<>]*? data-card-[^<>]*?>/g)){
   for(const role of ['part','layout','surface'])assert.ok(tag[0].split(' data-card-'+role+'=').length<=2,file+' '+tag[0]);
  }
 }
});
test('the action role keeps large actions at their own size and flat grouped rows keep their divider',()=>{
 const css=read('card-surfaces.css');
 assert.match(css,/\[data-card-part="action"\]\.action-large\s*\{\s*min-block-size: var\(--size-action-large\)/);
 assert.match(css,/\[data-card-list=divided\] > \* \+ \[data-card-surface="row"\]\s*\{\s*border-block-start: 1px solid var\(--color-border-subtle\)/);
});
test('furniture quest text inherits shared typography without a higher specificity size override',()=>{
 const css=read('galaxy-theme.css');
 assert.doesNotMatch(css,/#modal #furnitureMissions \.furniture-quest-card [bp]\s*\{[^}]*(?:font-size|line-height):/);
 assert.match(ui,/class="furniture-quest-card[^\n]+<b data-card-part="title">[^\n]+<p data-card-part="description">/);
});
