import test from 'node:test';
import assert from 'node:assert/strict';
import {createState, mix, finishMix, restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {welcomeGuests,welcomeMove,welcomeScene} from '../web/star-welcome.mjs';

function birth(state,group,essence) {
  const now=Date.now();
  assert.ok(mix(state,{group,rarity:'common',essence},now).ok);
  return finishMix(state,now+1500).dust;
}
function show(state,dust,first,english=false) {
  return welcomeScene({state,dust,first,portrait:()=>'',mode:'recipe',display:s=>s,t:(ko,en)=>english?en:ko});
}

test('welcome distinguishes discovery, duplicate and rediscovery without a new save field',()=>{
  const s=createState();
  const other=birth(s,'pop','spark');
  assert.match(show(s,other,true).summary,/첫 발견 · 도감 2\/50/);
  assert.match(show(s,other,false).summary,/다시 만난 별/);
  const child=birth(s,'daily','moon');
  const snapshot=structuredClone(s);
  const {stage,summary}=show(s,child,false);
  assert.deepEqual(welcomeGuests(s,child).map(x=>x.uid),[1,2]);
  assert.match(stage,/#3 솔라 · 보관함/);
  assert.match(summary,/같은 종 2마리 · 도감 2\/50/);
  assert.match(summary,/골드 생산은 멈춰요/);
  assert.match(show(s,child,false,true).summary,/2 of this kind · Collection 2\/50/);
  assert.deepEqual(s,snapshot);
  assert.equal(restore(JSON.stringify(s)).dusts[2].stored,true);
});

test('welcome prioritizes a matching resident and excludes away, stored and other zones',()=>{
  const s=createState();
  const child=birth(s,'pop','spark');
  const add=(uid,id,fields={})=>s.dusts.push({...child,uid,id,...fields});
  add(3,'pink',{stored:true});add(4,'pink',{zone:1});add(5,'pink');add(6,'pink');add(7,'crumb');
  s.starTrips={trip:{uid:5}};s.selectedUid=7;
  assert.deepEqual(welcomeGuests(s,child).map(d=>d.uid),[6,7]);
  s.adventures=[{uid:6},{uid:7}];s.deskRun={uid:1};
  assert.deepEqual(welcomeGuests(s,child),[]);
  assert.match(show(s,child,true,true).summary,/Tap the star/);
});

test('names are escaped and all 50 species have a supported greeting',()=>{
  const s=createState();
  const other=birth(s,'pop','spark');
  s.dusts[0].nickname='A" & B';
  assert.match(show(s,other,true).stage,/A&quot; &amp; B/);
  assert.equal(DUSTS.length,50);
  for(const star of DUSTS)assert.ok(['hop','spin','sway'].includes(welcomeMove(star)));
});
