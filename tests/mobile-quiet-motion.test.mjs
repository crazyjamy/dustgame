import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {quietInteraction} from '../web/star-emotion-policy.mjs';
test('scroll and keyboard defer ambient reactions while preserving explicit gift and scrolling story',()=>{
 for(const input of ['pointerdown','keydown','scroll']){
  assert.deepEqual(quietInteraction(input,'idle',1000),{until:13000,stop:true});
  assert.deepEqual(quietInteraction(input,'gift',1000),{until:13000,stop:false});
 }
 assert.equal(quietInteraction('scroll','story',1000).stop,false);
 assert.equal(quietInteraction('keydown','story',1000).stop,true);
 assert.equal(quietInteraction('scroll',undefined,2000).until,14000);
});
test('scroll capture includes nested record and modal scroll, and never shortens existing protection',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(src,/addEventListener\('scroll',quietStarInput,\{capture:true,passive:true\}\)/);
 assert.match(src,/addEventListener\('keydown',quietStarInput,true\)/);
 assert.match(src,/nextIdleEmotion=Math.max\(nextIdleEmotion,quiet.until\)/);
});
