import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {uiIcon} from '../web/ui-icons.mjs';
import {blueprintCard} from '../web/journal-components.mjs';
import {destinations,recipeQuantity} from '../web/star-trips.mjs';
const web=new URL('../web/',import.meta.url), read=name=>readFileSync(new URL(name,web),'utf8');
const src=read('dust.mjs'),css=read('card-surfaces.css');
test('all literal UI icon references resolve to shared accessible 24-unit SVGs',()=>{
 const names=new Set();
 for(const file of readdirSync(web).filter(n=>/\.(mjs|html)$/.test(n))){
  const s=read(file);
  for(const m of s.matchAll(/\buiIcon\(\s*['"]([\w-]+)['"]|data-ui-icon="([\w-]+)"/g))names.add(m[1]||m[2]);
 }
 assert.ok(names.size>=25);
 for(const name of names){const icon=uiIcon(name);assert.match(icon,/viewBox="0 0 24 24"/);assert.match(icon,/stroke-width="1\.6"/);assert.match(icon,/aria-hidden="true" focusable="false"/);}
});
test('all static card roles and content parts resolve; actions remain connected to original hooks',()=>{
 const roles=['card','group','muted','surface','row'],parts=['title','description','meta','media','actions','action','footer'];
 for(const name of readdirSync(web).filter(n=>n.endsWith('.mjs'))){const s=read(name);for(const m of s.matchAll(/data-card-(surface|part|layout)="([a-z]+)"/g)){const allowed=m[1]==='surface'?roles:m[1]==='part'?parts:['related','action'];assert.ok(allowed.includes(m[2]),name+': '+m[0]);assert.ok(css.includes(m[0]),m[0]);}}
 for(const hook of ['data-upgrade-room','data-theme-decor','data-claim-theme','data-trip-plan','data-claim-furniture','data-room-memory','data-trip-tab="discover"'])assert.ok(src.includes('data-card-part="action" '+hook),hook);
 assert.match(src,/data-card-part="title" id="furnitureQuestTitle"/);
 assert.match(src,/class="trip-return-card" data-card-surface="surface" data-card-layout="related"/);
 assert.match(src,/\$\{footer\?' data-card-part="footer"':''\} data-open-theme/);
 assert.match(read('en-interface.mjs'),/\["DEV 모드", "DEV mode"\]/);
});
test('all expedition blueprint types preserve locked, insufficient and ready states',()=>{
 let count=0;
 for(const [index,d] of destinations.entries())for(const discovered of [false,true])for(const stock of [0,recipeQuantity-1,recipeQuantity,recipeQuantity+1]){
  const card=blueprintCard(d,{index,discovered,stock,required:recipeQuantity});
  assert.equal(card.includes('data-card-layout="action"'),true);
  assert.equal(card.includes('data-card-part="title"'),true);
  assert.equal(new RegExp('data-trip-craft="'+index+'"[^>]*disabled').test(card),!discovered||stock<recipeQuantity);count++;
 }
 assert.ok(count>=24);
});
