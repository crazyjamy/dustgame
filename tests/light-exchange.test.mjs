import test from 'node:test';
import assert from 'node:assert/strict';
import {DUSTS} from '../web/dust-data.mjs';
import {growthProfiles} from '../web/room-star-growth.mjs';
import {lightPairs,lightProfile} from '../web/light-exchange.mjs';
import {playDirector} from '../web/furniture-play.mjs';
import {lifeScene} from '../web/dust-life.mjs';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {restore,createState} from '../web/dust-engine.mjs';
import {convertSky} from '../web/one-sky.mjs';

test('a pair is a single option in viewing range, not a new saved relationship',()=>{
 const s=restore(JSON.stringify(sceneState(normalizeScene({mode:'lightPlay'}))),Date.now());
 const [a,b]=s.dusts;
 const pairs=()=>lightPairs(lifeScene(s),0);
 const before=JSON.stringify(s);
 assert.equal(pairs().length,1);
 assert.equal(JSON.stringify(s),before);
 assert.equal(lightPairs(lifeScene(s),1).length,0);
 b.id=a.id;
 assert.equal(pairs().length,1);
 b.stored=true;assert.equal(pairs().length,0);
 b.stored=false;b.zone=1;assert.equal(pairs().length,0);
 b.zone=0;const place=s.roomPositions.dust[b.uid],far=s.roomPositions.dust[a.uid];
 place.y=far.y;place.x=far.x+(far.x>50?-30:30);
 assert.equal(lifeScene(s).get(a.uid).pair,null,'빛이 닿는다고 친구 관계가 되지는 않는다');
 assert.equal(pairs().length,1);
 place.x=far.x+(far.x>50?-31:31);
 assert.equal(pairs().length,0);
});
test('light and furniture share the same quiet time and remember both partners',()=>{
 const clock=playDirector(()=>.5),a={uid:1},b={uid:2},c={uid:3},d={uid:4};
 const first={id:'light',d:a,other:b,distance:0};
 const next={id:'light',d:c,other:d,distance:0};
 assert.equal(clock.lightTurn(),false);
 clock.played(0,{id:'rug',d:a});
 assert.equal(clock.lightTurn(),true);
 assert.equal(clock.ready(119999),false);
 assert.equal(clock.ready(120000),true);
 clock.played(120000,first);
 assert.equal(clock.lightTurn(),false);
 assert.equal(clock.ready(239999),false);
 assert.equal(clock.choose([first,{...first,d:b,other:c},next]),next);
 assert.equal(clock.choose([{id:'rug',d:b,distance:5},{id:'rug',d:c,distance:14}]).d,c);
});
test('a full zone reuses one neighbour per star and leaves no self-pairs',()=>{
 const scene=new Map();
 for(let uid=1;uid<=50;uid++)scene.set(uid,{d:{uid}});
 for(const [uid,v] of scene)v.pair={other:scene.get(uid===1?2:1).d};
 const pairs=lightPairs(scene,0);
 assert.equal(pairs.length,49);
 assert.ok(pairs.every(v=>v.d.uid!==v.other.uid));
});
test('the first choice is balanced, then the two activities alternate',()=>{
 for(const n of [0,.49,.5,.99]){
  const clock=playDirector(()=>n);
  assert.equal(clock.lightTurn(),n<.5);
  for(let i=0;i<4;i++){
   const light=clock.lightTurn();
   clock.played(120000*i,{id:light?'light':'plant',d:{uid:1}});
   assert.equal(clock.lightTurn(),!light);
   assert.equal(clock.ready(120000*i+119999),false);
  }
 }
});
test('all 50 stars keep their art, emotion and chosen partner in DEV',()=>{
 const inks=new Set(),faces=new Set();
 for(const {id,color} of DUSTS){
  const p=lightProfile(id);
  assert.equal(p.color,color);
  assert.equal(p.style,growthProfiles[id].style);
  assert.ok(p.beats.length>=3);
  inks.add(p.ink);faces.add(p.style);
  const scene=normalizeScene({mode:'lightPlay',star:id,entry:id});
  const s=restore(JSON.stringify(sceneState(scene)),Date.now());
  assert.deepEqual(s.dusts.map(d=>d.id),[id,id]);
  assert.equal(lightPairs(lifeScene(s),0).length,1);
 }
 assert.equal(inks.size,50);
 assert.equal(faces.size,5);
});
test('QA-042 automatic places always leave someone to share light with',()=>{
 for(const n of [2,3,5,9,10,15,20,30,50]){
  const base=createState(1);
  base.dusts=Array.from({length:n},(_,i)=>({...base.dusts[0],id:DUSTS[(i*7)%50].id,uid:i+1,stored:false}));
  base.nextUid=n+1;base.roomLevel=25;
  const s=convertSky(base),scene=lifeScene(s);
  const middle=new Map([...scene].filter(([,v])=>v.world.x>=0&&v.world.x<=100));
  assert.ok(lightPairs(middle,0).length,n+'마리');
  assert.ok(lightPairs(middle,0).every(p=>middle.has(p.other.uid)));
 }
});
