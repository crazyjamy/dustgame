import test from 'node:test';
import assert from 'node:assert/strict';
import { icon } from '../web/icons.mjs';
import { readFileSync } from 'node:fs';
test('fairies share shaded portrait renderer with distinct shapes and unique gradient IDs',()=>{
 const ids=['keeper','fairy','nari'];
 const art=ids.map(id=>icon(id));
 for(let i=0;i<ids.length;i++){
  assert.ok(art[i].includes('data-fairy="'+ids[i]+'"'));
  assert.match(art[i],/<radialGradient/);
  assert.match(art[i],/fairy-wings/);
  assert.doesNotMatch(art[i],/mission-page|translate\(/);
  assert.notEqual(art[i],icon(ids[i]));
 }
 assert.equal(new Set(art.map(x=>x.match(/<radialGradient id="([^"]+)/)[1])).size,3);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(source,/function missionFairyArt\(\)\{return icon\('nari'\);\}/);
});

test('Moa solar flame differs from star silhouette and welcome guide keeps optional exits',()=>{
 const moa=icon('fairy');
 assert.match(moa,/M26 4C34 10 30 18 37 15/);
 assert.match(moa,/data-fairy="fairy"/);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const guide=source.slice(source.indexOf('function quickStart('),source.indexOf('function recoveryNotice('));
 assert.equal((guide.match(/<section[^>]*data-first-day-page/g)||[]).length,5);
 assert.match(guide,/first-day-next-step/);
 assert.doesNotMatch(guide,/data-guide-topic|first-day-topic|firstDayIndex/);
 assert.match(guide,/first-day-page-status/);
 assert.match(guide,/탐험·수집·꾸미기/);
 assert.match(guide,/collectibleGoldArt\(\)/);
 assert.match(guide,/firstDayContinue.*showPage\(index\+1\)/);
 assert.match(guide,/안내 건너뛰고 시작하기/);
});
