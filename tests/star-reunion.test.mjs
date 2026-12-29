import test from 'node:test';
import assert from 'node:assert/strict';
import {DUSTS} from '../web/dust-data.mjs';
import {growthProfiles} from '../web/room-star-growth.mjs';
import {REUNION_LINES} from '../web/reunion-lines.mjs';
import {reunionPairs,reunionTurns,reunionWords,meetingPlace,REUNION_GAP} from '../web/star-reunion.mjs';
import {lightPairs} from '../web/light-exchange.mjs';
import {playDirector} from '../web/furniture-play.mjs';
import {lifeScene} from '../web/dust-life.mjs';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {restore} from '../web/dust-engine.mjs';

const start=(star='crumb',entry='soot')=>restore(JSON.stringify(sceneState(normalizeScene({mode:'reunion',star,entry}))),Date.now());

test('only the saved first visitor meets the star again, and nothing is saved',()=>{
 const s=start(),[a,b]=s.dusts,pairs=()=>reunionPairs(lifeScene(s),0),before=JSON.stringify(s);
 assert.deepEqual(pairs().map(c=>[c.id,c.d.uid,c.other.uid]),[['reunion',a.uid,b.uid]]);
 assert.equal(JSON.stringify(s),before);
 assert.equal(reunionPairs(lifeScene(s),1).length,0);
 for(const star of [a,b]){
  star.stored=true;assert.equal(pairs().length,0,'보관한 별은 부르지 않는다');star.stored=false;
  const xp=star.xp;star.xp=3;assert.equal(pairs().length,0,'Lv.2는 아직 말하지 않는다');
  star.xp=4;assert.equal(pairs().length,1,'Lv.3부터');star.xp=xp;
 }
 const met=a.metBy;
 delete a.metBy;assert.equal(pairs().length,0,'기록이 없으면 짐작하지 않는다');
 a.metBy={...met,id:'pink'};assert.equal(pairs().length,0);
 a.metBy={...met,uid:999};assert.equal(pairs().length,0,'합쳐지거나 떠난 별');
});
test('the DEV scene keeps light play possible after the reunion',()=>{
 assert.equal(lightPairs(lifeScene(start()),0).length,1);
});
test('a pair meets once in a visit and other scenes come in between',()=>{
 const turns=reunionTurns(),x={d:{uid:1},other:{uid:2}},y={d:{uid:3},other:{uid:2}};
 assert.deepEqual(turns.open([x,y]),[x,y]);
 turns.started();turns.finished(x);
 for(let i=0;i<REUNION_GAP;i++){assert.deepEqual(turns.open([x,y]),[]);turns.other();}
 assert.deepEqual(turns.open([x,y]),[y]);
 turns.started();
 for(let i=0;i<REUNION_GAP;i++)turns.other();
 assert.deepEqual(turns.open([x,y]),[y],'끝까지 못 본 재회는 다시 볼 수 있다');
});
test('a reunion does not change the turn of light and furniture',()=>{
 const clock=playDirector(()=>0),d={uid:1},other={uid:2};
 clock.played(0,{id:'light',d,other});
 assert.equal(clock.lightTurn(),false);
 clock.played(40000,{id:'reunion',d,other});
 assert.equal(clock.lightTurn(),false);
 assert.equal(clock.ready(79999),false);
 clock.played(80000,{id:'rug',d});
 assert.equal(clock.lightTurn(),true);
});
test('all 50 stars have short lines in both languages for both roles',()=>{
 for(const {id} of DUSTS)for(const n of [0,.99]){
  const star={id},w=reunionWords({d:star,other:star},()=>n);
  for(const [ko,en] of [w.first,w.reply]){
   assert.match(ko,/[가-힣]/);assert.doesNotMatch(en,/[가-힣]/);
   assert.ok(ko.length<=20,ko);assert.ok(en.length<=40,en);
  }
  assert.ok(REUNION_LINES[growthProfiles[id].style].first.some(line=>line[0]===w.first[0]));
 }
});
test('they stop side by side, inside the view and clear of a third star',()=>{
 const p={x:60,y:300,r:14},q={x:330,y:320,r:14};
 for(const [a,b] of [[p,q],[q,p]]){
  const [s,t]=meetingPlace(a,b,[],0,390);
  assert.ok(Math.abs(s.x-t.x)>=a.r+b.r);
  assert.equal(Math.sign(t.x-s.x),Math.sign(b.x-a.x),'서로 지나치지 않는다');
 }
 const other={x:222,y:311,r:18};
 for(const s of meetingPlace(p,q,[other],0,390))assert.ok(Math.hypot(s.x-other.x,s.y-other.y)>=other.r+p.r);
 for(const s of meetingPlace({x:18,y:80,r:14},{x:18,y:300,r:14},[],0,320))assert.ok(s.x>=14&&s.x<=306);
});
