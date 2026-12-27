import test from 'node:test';
import assert from 'node:assert/strict';
import {createState, mix, finishMix, restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {nearestGuest,welcomeMove,welcomeText} from '../web/star-welcome.mjs';

function birth(state,group,essence) {
  const now=Date.now();
  assert.ok(mix(state,{group,rarity:'common',essence},now).ok);
  return finishMix(state,now+1500).dust;
}
function show(state,dust,first,english=false) {
  return welcomeText(state,dust,first,(ko,en)=>english?en:ko);
}

test('welcome distinguishes discovery, duplicate and rediscovery without a new save field',()=>{
  const s=createState();
  const other=birth(s,'pop','spark');
  assert.match(show(s,other,true).progress,/첫 발견 · 도감 2\/50/);
  assert.match(show(s,other,false).progress,/다시 만난 별/);
  const child=birth(s,'daily','moon');
  const snapshot=structuredClone(s);
  const {progress,location}=show(s,child,false);
  assert.match(progress,/같은 종 2마리 · 도감 2\/50/);
  assert.match(location,/골드 생산 멈춤/);
  assert.equal(show(s,other,true).location,'');
  assert.match(show(s,child,false,true).progress,/2 of this kind · Collection 2\/50/);
  assert.deepEqual(s,snapshot);
  assert.equal(restore(JSON.stringify(s)).dusts[2].stored,true);
});

test('welcome selects nearest resident and excludes away, stored and other zones',()=>{
  const s=createState();
  const child=birth(s,'pop','spark');
  const add=(uid,id,fields={})=>s.dusts.push({...child,uid,id,...fields});
  add(3,'pink',{stored:true});add(4,'pink',{zone:1});add(5,'pink');add(6,'pink');add(7,'crumb');
  s.starTrips={trip:{uid:5}};s.selectedUid=7;
  const points=new Map(s.dusts.map(d=>[d.uid,{point:[d.uid,0]}]));
  const pick=()=>nearestGuest(s,child,points,4,0)?.d.uid;
  assert.equal(pick(),6);
  s.adventures=[{uid:6},{uid:7}];s.deskRun={uid:1};
  assert.equal(pick(),undefined);
  assert.equal(nearestGuest(s,child,new Map(),0,0),null);
});

test('a closer resident wins over the same species and a tie is stable',()=>{
  const s=createState();
  const other=birth(s,'pop','spark');
  const child=birth(s,'daily','moon');
  const points=new Map([[1,{point:[3,4]}],[other.uid,{point:[0,4]}]]);
  assert.equal(nearestGuest(s,child,points,0,0).d.uid,other.uid);
  points.get(other.uid).point=[0,5];
  assert.equal(nearestGuest(s,child,points,0,0).d.uid,1);
});

test('all 50 species have a supported greeting',()=>{
  assert.equal(DUSTS.length,50);
  for(const star of DUSTS)assert.ok(['hop','spin','sway'].includes(welcomeMove(star)));
});
