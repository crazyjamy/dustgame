import test from 'node:test';
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from '../web/dev-scenes.mjs';
import {restore} from '../web/dust-engine.mjs';
import {roomResidents} from '../web/adventures.mjs';
import {roomCapacity,homeCount} from '../web/rooms.mjs';
import {furnitureLimit,placedCount} from '../web/furniture-space.mjs';
import {goldProduction} from '../web/economy.mjs';
import {companionship} from '../web/dust-life.mjs';
import {zoneCount,currentZone,starZone,propZone,viewZone,placedProps,transferZone,distributeZones,visibleDrops,validateZones} from '../web/galaxy-zones.mjs';

const sample=()=>sceneState(normalizeScene({mode:'zones',star:'lemon'}),0);
const reload=s=>restore(JSON.stringify(s),0);
test('old saves start together, with one additional zone per ten levels',()=>{
 const s=reload(sample());
 assert.deepEqual([1,9,10,19,20,99,100].map(zoneCount),[1,1,2,2,3,10,11]);
 assert.equal(currentZone(s),0);
 assert.ok(s.dusts.every(d=>starZone(d)===0));
 assert.ok(placedProps(s).every(id=>propZone(s,id)===0));
 for(const z of [-1,.5,3])assert.equal(viewZone(s,z),false);
});
test('a move is atomic and saves selection, furniture and coordinates',()=>{
 const s=sample();
 s.roomPositions.dust[1]={x:48,y:52};
 assert.equal(transferZone(s,roomResidents(s),['star-1','missing'],1),false);
 assert.equal(starZone(s.dusts[0]),0);
 assert.ok(transferZone(s,roomResidents(s),['star-1','rug'],2));
 const r=reload(s);
 assert.equal(currentZone(r),2);
 assert.equal(starZone(r.dusts[0]),2);
 assert.equal(propZone(r,'rug'),2);
 assert.deepEqual(r.roomPositions,s.roomPositions);
 assert.equal(transferZone(r,roomResidents(r),['star-2'],0),false);
});
test('distribution keeps global limits and every star’s 30 minute production',()=>{
 const s=sample();
 const economy=()=>[s.gold,roomCapacity(s),homeCount(s),furnitureLimit(s.roomLevel),placedCount(s),...s.dusts.map(d=>goldProduction(s,d,1800000).amount)];
 const before=economy();
 assert.ok(before.slice(5).every(n=>n>0));
 distributeZones(s,roomResidents(s));
 assert.deepEqual(s.dusts.map(starZone),[0,1,2,0,1,2]);
 assert.deepEqual(placedProps(s).map(id=>propZone(s,id)),[0,1,2]);
 viewZone(s,2);
 assert.deepEqual(economy(),before);
});
test('nearby stars must share a zone and drops follow the source',()=>{
 const s=sample(),[a,b]=s.dusts;
 s.roomPositions.dust[1]=s.roomPositions.dust[2]={x:45,y:50};
 s.dailySparkles.drops=[{uid:a.uid},{uid:b.uid}];
 assert.ok(companionship(s,a));
 transferZone(s,roomResidents(s),['star-1'],1);
 assert.equal(companionship(s,a),null);
 assert.deepEqual(visibleDrops(s),[{uid:1}]);
});
test('storage is skipped and crafted items require ownership on import',()=>{
 const s=sample();
 s.dusts[1].stored=true;
 s.starTrips={crafted:[true],placed:[true]};
 assert.ok(transferZone(s,roomResidents(s),['trip-0'],1));
 validateZones(s);
 distributeZones(s,roomResidents(s));
 assert.equal(starZone(s.dusts[1]),0);
 s.zones.furniture['trip-1']=1;
 assert.throws(()=>validateZones(s),/invalid furniture zone/);
 const r=sample();
 r.dusts[0].zone=3;
 assert.throws(()=>reload(r),/invalid star zone/);
});
