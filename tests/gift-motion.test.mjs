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
  for(const rank of [3,4,5])assert.ok(giftExpressionArt(p.face,rank).includes('currentColor'));
 }
 assert.equal(giftExpressionAt(giftMotion(d.id,true,true),0).face,b.face);
 }
 assert.ok(ordinary.size>=5);assert.ok(favorite.size>=5);
});
