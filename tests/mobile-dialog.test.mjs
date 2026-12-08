import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = name => readFileSync(new URL('../web/'+name,import.meta.url),'utf8');
test('mobile-only full-screen modal layout is loaded after existing modal styles',()=>{
 const html=read('index.html'), css=read('mobile-dialog.css');
 assert.ok(html.indexOf('mobile-dialog.css')>html.indexOf('star-detail.css'));
 assert.match(css,/@media \(max-width: 767px\)/);
 assert.match(css,/#modal\[data-presentation="page"\] > \.modal-card\s*\{[^}]*max-width: none;[^}]*height: 100%;[^}]*border-radius: var\(--radius-flat\)/s);
 for(const side of ['top','bottom','left','right']) assert.ok(css.includes('safe-area-inset-'+side));
 assert.match(css,/position: sticky;\s*bottom: 0;/);
});
test('shared modal chooses page or compact on each open including confirmations and rewards',()=>{
 const source=read('dust.mjs');
 assert.match(source,/dialog\.dataset\.presentation=compact\|\|compactContent\?'compact':'page'/);
 for(const marker of ['.merge-confirm','.merge-complete','.star-greeting','.returned-dust','.desk-return-seal','.trip-return','.observation-birth','#confirmReset','#applyImport','#nicknameForm','[data-final-confirm]']) assert.ok(source.includes(marker));
 assert.equal((source.match(/\{compact:true\}/g)||[]).length,2);
});
