import test from 'node:test';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {lifeScene} from '../web/dust-life.mjs';
import {ringPoint,ridingScale} from '../web/ring-ride.mjs';

import {playDirector,separatePlays,playOptions,playIds,playCopy} from '../web/furniture-play.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {FURNITURE} from '../web/economy.mjs';
import {FAVORITES,personality} from '../web/dust-life.mjs';

function setup(){
 const s=createState();
 s.decorations=['rug'];
 s.roomPositions.dust[1]={x:68,y:66};
 return s;
}
const pick=(s,uid=s.selectedUid)=>playDirector().choose(playOptions(lifeScene(s),[{id:'rug',spot:{x:50,y:66}}]),uid)?.d;
test('the existing 18-unit favourite radius includes its boundary',()=>{
 const s=setup();
 assert.equal(pick(s).uid,1);
 s.roomPositions.dust[1].x=69;
 assert.equal(pick(s),undefined);
});
test('stored, absent, other-zone and different favourite stars do not ride',()=>{
 for(const edit of [s=>s.dusts[0].stored=true,s=>s.adventures.push({uid:1}),s=>s.dusts[0].zone=1,s=>s.dusts[0].id='pink',s=>s.decorations=[]]){
  const s=setup();edit(s);
  assert.equal(pick(s),undefined);
 }
});
test('one selected rider, falling back to nearest without editing the state',()=>{
 const s=setup();
 s.dusts.push({...s.dusts[0],uid:2});s.roomPositions.dust[2]={x:42,y:66};
 s.selectedUid=2;
 const before=structuredClone(s);
 assert.equal(pick(s).uid,2);
 assert.equal(pick(s,3).uid,2);
 assert.deepEqual(s,before);
});
test('a closed lap follows the original tilted ring',()=>{
 const a=ringPoint(.25),b=ringPoint(1.25);
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<1e-6);
 assert.ok(ringPoint(0).y<ringPoint(.5).y);
 assert.ok(Math.abs(Math.hypot(ringPoint(0).x-26,ringPoint(0).y-27)-22)<1e-6);
});
test('one clock across all props, including manual play and switching zones',()=>{
 const clock=playDirector();
 clock.pause(1000);
 assert.equal(clock.ready(10999),false);
 clock.pause(4000);
 assert.equal(clock.ready(13999),false);
 assert.equal(clock.ready(14000),true);
 clock.played(14000,{id:'lamp',d:{uid:1}});
 clock.pause(18000);
 assert.equal(clock.ready(53999),false);
 assert.equal(clock.ready(54000),true);
});
test('all 50 species keep exactly their favourite and all 23 props have distinct actions',()=>{
 const spot={x:50,y:66};
 const ids=[...FURNITURE.map(f=>f.id),'trip-0','trip-1','trip-2'];
 assert.deepEqual(new Set(playIds),new Set(ids));
 for(const lang of [(ko,en)=>ko,(ko,en)=>en])assert.equal(new Set(ids.map(id=>playCopy(id,lang))).size,23);
 assert.equal(DUSTS.length,50);
 for(const {id} of DUSTS){
  const s=setup();s.dusts[0].id=id;s.decorations=FAVORITES.map(f=>f.id);
  s.roomPositions.furniture=Object.fromEntries(s.decorations.map(f=>[f,spot]));
  const opts=playOptions(lifeScene(s),ids.map(id=>({id,spot})));
  assert.equal(opts.length,14);
  assert.equal(opts[0].id,personality(id).favorite.id);
  assert.deepEqual(playOptions(lifeScene(s),[{id:'trip-0',spot:{x:12,y:80}}]),[]);
 }
});
test('longest resting star goes first, using furniture history for ties',()=>{
 const clock=playDirector();
 const choices=[1,2,3].map(uid=>({id:'rug',d:{uid,id:'crumb'},distance:uid}));
 choices.push({id:'plant',d:{uid:4,id:'sprout'},distance:5});
 const turns=[];
 for(let n=0;n<6;n++){
  const choice=clock.choose(choices);
  turns.push(choice.d.uid);clock.played(n*40000,choice);
 }
 assert.deepEqual(turns,[1,4,2,3,1,4]);
 assert.equal(clock.choose(choices.slice(0,3),2).d.uid,2);
});
test('the art shrinks to fit the rim and retains a readable minimum',()=>{
 assert.equal(ridingScale(20,100),.64);
 assert.equal(ridingScale(50,100),.54);
 assert.equal(ridingScale(90,90),.48);
});
test('parallel play respects the whole screen path, unique stars and unique furniture',()=>{
 const a={id:'rug',d:{uid:1},bounds:{left:0,top:0,right:100,bottom:50}};
 const b={id:'plant',d:{uid:2},bounds:{left:220,top:0,right:300,bottom:50}};
 assert.ok(separatePlays(a,b));
 assert.ok(!separatePlays(a,{...b,bounds:{...b.bounds,left:219}}));
 assert.ok(!separatePlays(a,{...b,id:'rug'}));
 assert.ok(!separatePlays(a,{...b,id:'light',other:a.d}));
 const first={...a,id:'light',other:{uid:3}},second={...b,id:'light',other:{uid:4}};
 assert.ok(separatePlays(first,second));
 assert.ok(!separatePlays(first,{...second,other:first.other}));
 const clock=playDirector();
 clock.played(500,first,second);
 assert.equal(clock.lightTurn(),false);
 assert.ok(!clock.ready(40499));
 assert.ok(clock.ready(40500));
 const fresh={...first,other:{uid:5}};
 assert.equal(clock.choose([first,second,fresh]),fresh);
 clock.played(41000,a,second);
 assert.ok(clock.lightTurn());
});
