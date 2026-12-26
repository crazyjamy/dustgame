import test from 'node:test';
import assert from 'node:assert/strict';
import {english} from '../web/english.mjs';
import { icon } from '../web/icons.mjs';
import { readFileSync } from 'node:fs';
test('fairies share shaded portrait renderer with distinct shapes and unique gradient IDs',()=>{
 const ids=['keeper','fairy','nari'];
 const art=ids.map(id=>icon(id));
 for(let i=0;i<ids.length;i++){
  assert.ok(art[i].includes('data-fairy="'+ids[i]+'"'));
  assert.match(art[i],/<radialGradient/);
  assert.match(art[i],[/lumi-wings/,/moa-tail/,/nari-ring/][i]);
  assert.doesNotMatch(art[i],/mission-page/);
  assert.match(art[i],/stroke-width="\.25"/);
  const refs=[...art[i].matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
  for(const [,ref] of art[i].matchAll(/url\(#([^)]+)\)/g))assert.ok(refs.includes(ref));
  assert.notEqual(art[i],icon(ids[i]));
 }
 assert.equal(new Set(art.map(x=>x.match(/<radialGradient id="([^"]+)/)[1])).size,3);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(source,/function missionFairyArt\(\)\{return icon\('nari'\);\}/);
});

test('Moa comet spirit differs from star silhouette and welcome guide keeps optional exits',()=>{
 const moa=icon('fairy');
 for(const part of ['moa-tail','moa-rest','moa-star','moa-left','moa-right'])assert.ok(moa.includes('class="'+part+'"'));
 const ids=[...moa.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);
 for(const [,ref] of moa.matchAll(/url\(#([^)]+)\)/g))assert.ok(ids.includes(ref));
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

test('welcome copy separates sparkle care from merging and names the English replay',()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const firstPage=source.slice(source.indexOf('class="first-day-welcome"'),source.indexOf('class="first-day-guide"'));
 assert.match(firstPage,/별 상세보기.*쓰다듬어 반짝이를 받아요/);
 assert.match(firstPage,/Star profile.*pet Sola to earn a sparkle/);
 assert.doesNotMatch(firstPage,/키워요|grow/i);
 const secondPage=source.slice(source.indexOf('class="first-day-guide"'),source.indexOf('class="first-day-guide"',source.indexOf('class="first-day-guide"')+1));
 assert.match(secondPage,/같은 종류의 별 위에 놓으면 합쳐져 레벨이 올라요/);
 assert.match(secondPage,/same species to merge and level up/);
 assert.match(source,/const welcomeGuideLabel=\(\)=>'게임 사용법 · 처음 안내'/);
 assert.equal(english('게임 사용법 · 처음 안내'),'Welcome guide');
 assert.match(source,/welcomeGuideLabel\(\),'data-quick-start'/);
 assert.doesNotMatch(source,/body.querySelector\('\[data-quick-start\] b'\).textContent=welcomeGuideLabel\(\)/);
 assert.match(source,/tripCopy\('게임 사용법','Welcome guide'\)/);
 assert.match(source,/'자세한 게임 설명','id="guide"'/);
});

test('home fairies keep reward expressions when movement is reduced',()=>{
 const css=readFileSync(new URL('../web/dust-growth.css',import.meta.url),'utf8');
 for(const id of ['keeper','fairy','nari']){
  const art=icon(id);
  assert.match(art,/class="fairy-eyes"/);
  if(id!=='fairy')assert.match(art,/class="fairy-joy" display="none"/);
 }
 const reactions=css.slice(css.indexOf('.dust-room :is(.room-fairy[data-badge='));
 const [faces,motion]=reactions.split('@media (prefers-reduced-motion: no-preference)');
 assert.match(faces,/room-fairy.*adventure-keeper.*quest-guide\.has-reward.*fairy-joy.*display: inline/);
 assert.match(motion,/html:not\(\.reduce-motion, .simple-effects\).*fairy-pose/);
 for(const name of ['moa-hop','lumi-welcome','nari-nod'])assert.ok(motion.includes('@keyframes '+name));
});

test('guides keep individual motion and shared ring timing',()=>{
 const css=readFileSync(new URL('../web/dust-growth.css',import.meta.url),'utf8');
 assert.equal(icon('nari').match(/class="nari-ring"/g).length,2);
 for(const name of ['moa-drift','lumi-breathe','nari-orbit'])assert.match(css,new RegExp('animation: '+name+' '));
 assert.match(css,/\.moa-left,\.moa-right,\.moa-star\)\s*\{\s*transition: translate/);
 assert.doesNotMatch(icon('fairy'),/stroke-width="\.(65|7|8)"/);
});

test('follow-through stays inside each joint, including both halves of the orbit',()=>{
 const css=readFileSync(new URL('../web/dust-growth.css',import.meta.url),'utf8');
 for(const [id,part,count,pivot] of [
  ['fairy','moa-tail',1,'30px 17px'],['keeper','lumi-wings',1,'26px 30px'],['nari','nari-ring',2,'28px 22px']
 ]){
  const joint=new RegExp('<g class="'+part+'"[^>]*><g class="guide-follow">','g');
  assert.equal(icon(id).match(joint)?.length,count);
  assert.ok(css.includes('.'+part+' > .guide-follow {\n    transform-origin: '+pivot));
 }
 assert.match(css,/html:not\(\.reduce-motion, \.simple-effects\) \.dust-room \[data-resting\] \.guide-follow/);
});

test('room guides drift independently of gestures without a ground shadow',()=>{
 for(const id of ['fairy','keeper','nari']){
  const art=icon(id);
  assert.match(art,/<g class="guide-lift"><g class="fairy-pose">/);
  assert.doesNotMatch(art,/guide-ground/);
 }
});

test('Moa is one complete two-lock portrait even before room updates or in static guides',()=>{
 for(const cls of ['', 'discovery-guide']){
  const art=icon('fairy',cls);
  assert.equal(art.match(/data-moa-rig/g)?.length,1);
  assert.doesNotMatch(art,/moa-crown|moa-freckles|moa-spark|NaN|undefined/);
  for(const joint of ['footL','footR','armL','armR','head','torso','face','moa-tail']){
   assert.equal(art.split('data-joint="'+joint+'"').length,2);
  }
  assert.match(art,/data-joint="fairy-eyes"><g/);
  assert.match(art,/data-joint="moa-tail"[^>]*>\s*<path[^>]*\/>\s*<path/);
  for(const side of ['L','R'])assert.ok(art.includes('data-joint="arm'+side+'" d="M'));
 }
});

test('Lumi and Nari tilt their faces independently of the wings, orbit and limbs',()=>{
 for(const id of ['keeper','nari']){
  const art=icon(id),[back,head]=art.split('<g class="guide-head">');
  assert.ok(head.includes('class="fairy-expression"'));
  assert.ok(back.includes('class="guide-torso"'));
  assert.equal(back.match(/class="guide-foot-/g)?.length,2);
  assert.ok(back.includes(id==='keeper'?'class="lumi-wings"':'class="nari-ring"'));
  if(id==='nari')assert.ok(head.indexOf('class="nari-wink"')<head.indexOf('class="nari-ring"'));
 }
});

test('each fairy has one subdued reflection with motion only when effects are enabled',()=>{
 for(const id of ['keeper','fairy','nari']){
  const art=icon(id);
  assert.equal(art.match(/class="fairy-sheen"/g)?.length,1);
  assert.match(art,/class="fairy-sheen"[^>]*opacity="\.26"/);
 }
 const css=readFileSync(new URL('../web/dust-growth.css',import.meta.url),'utf8');
 assert.match(css,/@media \(prefers-reduced-motion: no-preference\)\s*\{\s*html:not\(\.reduce-motion, \.simple-effects\) \.fairy-art \.fairy-sheen/);
});
