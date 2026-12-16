import test from 'node:test';
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {relatedZonePlan,applyRelatedZonePlan} from '../web/related-zones.mjs';
import {starZone,propZone,placedProps} from '../web/galaxy-zones.mjs';
import {personality} from '../web/dust-life.mjs';
import {restore} from '../web/dust-engine.mjs';
const now=Date.UTC(2026,11,16),world=()=>sceneState(normalizeScene({mode:'denseLife'}),now);
test('optional arrangement retains all existing favorite-furniture zone relationships and saved coordinates',()=>{
 const s=world();s.roomPositions.dust[1]={x:20,y:40};s.roomPositions.furniture.rug={x:40,y:70};
 const before=structuredClone(s),p=relatedZonePlan(s);
 assert.deepEqual(s,before);assert.ok(p.assignments.length>1);assert.ok(p.assignments.every(g=>g.uids.length<=9));
 assert.ok(p.pairsTogether>0);assert.equal(p.assignments.flatMap(g=>g.uids).length,50);
 const favorites=s.dusts.filter(d=>s.decorations.includes(personality(d.id).favorite.id));
 assert.equal(p.favoriteTogether,favorites.length);assert.ok(applyRelatedZonePlan(s,p));
 for(const d of favorites)assert.equal(starZone(d),propZone(s,personality(d.id).favorite.id));
 assert.deepEqual(s.roomPositions,before.roomPositions);assert.deepEqual(s.life,before.life);assert.equal(s.gold,before.gold);assert.equal(s.sparkles,before.sparkles);
 assert.equal(restore(JSON.stringify(s),now,{allowEmpty:true}).dusts.length,50);
});
test('only current residents and linked furniture may move; existing occupied zones and stored stars stay',()=>{
 const s=world();s.dusts[0].zone=1;s.dusts[1].stored=true;s.dusts[2].zone=2;s.dusts[2].stored=true;
 const p=relatedZonePlan(s);assert.ok(p);assert.ok(p.assignments.every(g=>g.zone!==1&&g.zone!==2));
 assert.ok(!p.assignments.flatMap(g=>g.uids).includes(s.dusts[1].uid));assert.ok(applyRelatedZonePlan(s,p));
 assert.equal(s.dusts[0].zone,1);assert.equal(s.dusts[2].zone,2);assert.equal(starZone(s.dusts[1]),0);
});
test('stale confirmation cannot apply, no empty zones or sparse population has no suggestion',()=>{
 const s=world(),p=relatedZonePlan(s);s.dusts[0].zone=1;const snapshot=structuredClone(s);
 assert.equal(applyRelatedZonePlan(s,p),false);assert.deepEqual(s,snapshot);
 s.roomLevel=9;assert.equal(relatedZonePlan(s),null);
 s.roomLevel=100;s.dusts=s.dusts.slice(0,9);assert.equal(relatedZonePlan(s),null);
});
