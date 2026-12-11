import test from 'node:test';
import assert from 'node:assert/strict';
import {DUSTS} from '../web/dust-data.mjs';
import {giftMotion,playGiftMotion} from '../web/gift-motion.mjs';
import {dustArt} from '../web/gift-motion-art.mjs';
test('all 50 gift motion profiles, both intensities, levels 3–5 and reduced motion',()=>{
 assert.equal(DUSTS.length,50);
 for(const d of DUSTS)for(const preferred of [false,true]){
 const p=giftMotion(d.id,preferred);assert.equal(p.duration,preferred?1450:1100);assert.ok(p.face);assert.equal(p.frames.length,4);assert.deepEqual(p.frames.map(f=>f.offset),[0,.28,.68,1]);
 assert.ok(p.frames.every(f=>!f.transform.includes('NaN')));assert.equal(giftMotion(d.id,preferred,true).duration,0);
 for(const level of [3,4,5])assert.match(dustArt(d.id,level===3?1:2,'',level),/<svg/);
 }
});
test('one shot animation, no reduced motion animation, unknown star rejected',()=>{
 let calls=0;const element={animate(frames,options){calls++;assert.equal(options.iterations,1);assert.equal(options.duration,1450);return {finished:Promise.resolve()}}};
 assert.ok(playGiftMotion(element,'crumb',true).animation);assert.equal(playGiftMotion(element,'crumb',true,true).animation,null);assert.equal(calls,1);assert.throws(()=>giftMotion('invalid'));
});
import {giftExpressionAt,giftExpressionArt} from '../web/gift-expressions.mjs';
test('all 50 species differentiate ordinary and favorite faces and follow exact four-stage boundaries',()=>{
 const ordinary=new Set(),favorite=new Set();
 for(const d of DUSTS){
 const a=giftMotion(d.id),b=giftMotion(d.id,true);
 assert.notEqual(a.face,b.face);ordinary.add(a.face);favorite.add(b.face);
 for(const [p,limits] of [[a,[150,400,800]],[b,[180,550,1050]]]){
  assert.deepEqual(p.boundaries,limits);
  assert.equal(giftExpressionAt(p,0).phase,'notice');
  assert.equal(giftExpressionAt(p,limits[0]).phase,'change');
  assert.equal(giftExpressionAt(p,limits[1]).face,p.face);
  assert.equal(giftExpressionAt(p,limits[2]).phase,'return');
  assert.equal(giftExpressionAt(p,p.duration).face,null);
  for(const rank of [3,4,5,6])assert.ok(giftExpressionArt(p.face,rank).includes('currentColor'));
 }
 assert.equal(giftExpressionAt(giftMotion(d.id,true,true),0).face,b.face);
 }
 assert.ok(ordinary.size>=5);assert.ok(favorite.size>=5);
});
import {idleGiftFace,sampleGiftFace,giftShapePath} from '../web/gift-face-tween.mjs';
test('all 50 stars smoothly interpolate fixed topology at every millisecond and return to original pose',()=>{
 const dist=(a,b)=>Math.max(...a.eyes.flatMap((v,i)=>v.map((x,j)=>Math.abs(x-b.eyes[i][j]))),...a.mouth.map((v,i)=>Math.abs(v-b.mouth[i])));
 for(const d of DUSTS)for(const rank of [3,4,5,6])for(const preferred of [false,true]){
  const base=idleGiftFace(d,rank),p=giftMotion(d.id,preferred);
  let previous=sampleGiftFace(p,base,0);
  assert.equal(previous.opacity,0);
  for(let t=1;t<=p.duration;t++){
   const next=sampleGiftFace(p,base,t);
   assert.ok(dist(previous.face,next.face)<.2);
   assert.ok(Math.abs(previous.opacity-next.opacity)<.05);
   previous=next;
  }
  assert.equal(previous.opacity,0);assert.ok(dist(previous.face,base)<1e-9);
  assert.match(giftShapePath(sampleGiftFace(p,base,p.boundaries[1]).face.eyes[0]),/^M.* C.* C.* C.* C.* Z$/);
  assert.equal(sampleGiftFace(giftMotion(d.id,preferred,true),base,0).opacity,1);
 }
});
import {emotionMotion} from '../web/gift-motion.mjs';
import {emotionNames} from '../web/gift-face-tween.mjs';
test('all expanded emotions have character-specific face geometry and preserve gift behavior',()=>{
 for(const d of DUSTS){
  const base=idleGiftFace(d,5),faces=new Set();
  for(const mood of Object.keys(emotionNames)){
   const p=emotionMotion(d.id,mood),target=sampleGiftFace(p,base,p.boundaries[1]).face;
   faces.add(JSON.stringify(target));
   assert.equal(p.duration,1450);
   assert.ok(target.eyes.every(e=>e.every(Number.isFinite)));assert.ok(target.mouth.every(Number.isFinite));
   assert.equal(sampleGiftFace(p,base,1450).opacity,0);
   assert.equal(sampleGiftFace(emotionMotion(d.id,mood,true),base,0).opacity,1);
   if(mood==='sad')assert.ok(target.mouth[4]<0);
   if(mood==='surprise')assert.equal(target.mouth[4],0);
  }
  assert.equal(faces.size,Object.keys(emotionNames).length);assert.equal(giftMotion(d.id,false).targetFace,undefined);
 }
});
test('32 expressions across all stars and growth levels preserve finite continuous face accents and return',()=>{
 assert.equal(Object.keys(emotionNames).length,32);
 for(const d of DUSTS)for(const rank of [3,4,5,6])for(const key of Object.keys(emotionNames)){
  const base=idleGiftFace(d,rank),p=emotionMotion(d.id,key);
  const values=f=>[...f.eyes.flat(),...f.mouth,f.blush,f.shine,f.brow,f.tear];
  let prev=values(sampleGiftFace(p,base,0).face);
  for(let t=1;t<=1450;t+=16){
   const cur=values(sampleGiftFace(p,base,t).face);
   assert.ok(cur.every(Number.isFinite));
   assert.ok(cur.every((v,i)=>Math.abs(v-prev[i])<1.5));prev=cur;
  }
  assert.ok(values(sampleGiftFace(p,base,1450).face).every((v,i)=>Math.abs(v-values(base)[i])<1e-9));
  const face=p.targetFace;
  if(key==='angry')assert.ok(face.brow>0);
  if(key==='cry')assert.ok(face.tear>0);
  if(key==='yawn')assert.ok(face.mouth[3]>face.mouth[2]);
 }
});
