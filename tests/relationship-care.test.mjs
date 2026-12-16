import test from 'node:test';
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {lifeScene,observeLife,personalCareMoment} from '../web/dust-life.mjs';
import {relatedZonePlan,applyRelatedZonePlan} from '../web/related-zones.mjs';
import {starZone} from '../web/galaxy-zones.mjs';
import {roomStoryReaction} from '../web/story-aftermath.mjs';
import {restore} from '../web/dust-engine.mjs';
const now=Date.UTC(2026,11,16),world=()=>sceneState(normalizeScene({mode:'denseLife'}),now);
const unique=s=>new Set([...lifeScene(s).values()].map(v=>[starZone(v.d),v.spot.x,v.spot.y].join(':'))).size;
const close=(s,a,b)=>{const scene=lifeScene(s),x=scene.get(a),y=scene.get(b);return starZone(x.d)===starZone(y.d)&&Math.hypot(x.spot.x-y.spot.x,x.spot.y-y.spot.y)<=14;};
test('both arrangement previews remove automatic exact overlaps; friends mode retains substantially more nearby pairs',()=>{
 const s=world();observeLife(s,now);const before=structuredClone(s);
 const favorites=relatedZonePlan(s,'favorites'),friends=relatedZonePlan(s,'friends');
 assert.deepEqual(s,before);assert.equal(favorites.favoriteNear,50);assert.ok(friends.pairsTogether>favorites.pairsTogether);assert.ok(friends.pairsNear>favorites.pairsNear);assert.ok(friends.pairsNear>=25);
 for(const plan of [favorites,friends]){
  const copy=structuredClone(s);assert.ok(applyRelatedZonePlan(copy,plan));assert.equal(unique(copy),50);
  assert.deepEqual(copy.life,before.life);assert.equal(copy.gold,before.gold);assert.equal(copy.sparkles,before.sparkles);
  const reloaded=restore(JSON.stringify(copy),now,{allowEmpty:true});
  assert.equal(unique(reloaded),50);assert.deepEqual(reloaded.roomPositions,copy.roomPositions);
  assert.equal(before.life.pairs.filter(k=>close(reloaded,...k.split(':').map(Number))).length,plan.rememberedNear);
 }
});
test('confirmed friend suggestions never overwrite an existing fixed position or modify another zone',()=>{
 const s=world();s.roomPositions.dust[1]={x:24,y:44};s.roomPositions.dust[2]={x:24,y:44};s.dusts[49].zone=1;s.roomPositions.dust[50]={x:65,y:22};
 const before=structuredClone(s);const plan=relatedZonePlan(s,'friends');assert.ok(plan);assert.ok(applyRelatedZonePlan(s,plan));
 for(const [uid,pos] of Object.entries(before.roomPositions.dust))assert.deepEqual(s.roomPositions.dust[uid],pos);
 assert.equal(s.dusts[49].zone,1);assert.deepEqual(s.life,before.life);
});
test('read friend speech only belongs to matching UID, even when another star shares its species',()=>{
 const s=world();s.dusts=s.dusts.slice(0,3);const [a,b,c]=s.dusts;c.id=b.id;
 s.roomPositions.dust[a.uid]={x:40,y:40};s.roomPositions.dust[b.uid]={x:51,y:40};s.roomPositions.dust[c.uid]={x:29,y:40};
 s.life.afterwords=[{uid:a.uid,kind:'friend',otherUid:c.uid,otherId:c.id,at:now,read:true}];
 assert.equal(lifeScene(s).get(a.uid).storyOther.uid,b.uid);assert.equal(lifeScene(s).get(a.uid).rememberedStoryOther.uid,c.uid);
 assert.notEqual(roomStoryReaction(s,a,{other:b}).tone,'friend');assert.equal(roomStoryReaction(s,a,{other:c}).tone,'friend');
 c.stored=true;assert.equal(lifeScene(s).get(a.uid).rememberedStoryOther,null);
});
test('selected mature stars alternate personal and shared care without simultaneous animation',()=>{
 const ctx={near:true,pair:{},selected:true,stage:5};
 for(const [elapsed,result] of [[0,true],[7999,true],[8000,false],[15999,false],[16000,true]])assert.equal(personalCareMoment({...ctx,elapsed}),result);
 assert.equal(personalCareMoment({...ctx,elapsed:0,selected:false}),false);
 assert.equal(personalCareMoment({...ctx,elapsed:0,stage:4}),false);
 assert.equal(personalCareMoment({...ctx,elapsed:9000,pair:null}),true);
 assert.equal(personalCareMoment({...ctx,elapsed:0,near:false}),false);
});
