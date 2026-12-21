import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DUSTS,STORIES} from '../web/dust-data.mjs';
import {storyEmotion,chapterEmotions,socialEmotion} from '../web/story-emotions.mjs';
import {emotionNames,idleGiftFace,sampleGiftFace} from '../web/gift-face-tween.mjs';
import {emotionMotion} from '../web/gift-motion.mjs';
test('all existing growth chapters have curated emotion and never replay on reread',()=>{
 assert.equal(Object.keys(chapterEmotions).length,50);
 const unique=new Set();
 for(const d of DUSTS){
  assert.equal(chapterEmotions[d.id].length,STORIES[d.id].length);
  for(let i=0;i<5;i++){
   const key=storyEmotion(d.id,'growth',i,true);assert.ok(Object.hasOwn(emotionNames,key),d.id+':'+i+':'+key);unique.add(key);
   assert.equal(storyEmotion(d.id,'growth',i,false),null);
   const p=emotionMotion(d.id,key),base=idleGiftFace(d,6);
   assert.equal(sampleGiftFace(p,base,1450).opacity,0);
  }
 }
 assert.ok(unique.size>=15);
 assert.equal(storyEmotion('clover','growth',2,true),'fear');
 // Anger is allowed only as a curated story beat, never in live or context pools.
 assert.equal(storyEmotion('cookie','growth',2,true),'angry');
 assert.equal(storyEmotion('ribbon','growth',2,true),'angry');
});
test('afterwords and confirmed farewell use safe first-read emotions; context pools stay positive',()=>{
 for(const d of DUSTS)for(const kind of ['favorite','route','friend','complete']){
  assert.ok(Object.hasOwn(emotionNames,storyEmotion(d.id,'afterword',kind,true)));
  assert.equal(storyEmotion(d.id,'afterword',kind,false),null);
 }
 assert.equal(storyEmotion('crumb','farewell',null,true),'grateful');
 assert.equal(storyEmotion('crumb','farewell',null,false),null);
 for(const kind of ['nap','play','favorite'])for(let i=0;i<6;i++)assert.ok(['sleepy','calm','happy','amused','delight','love','relief'].includes(socialEmotion(kind,i)));
 assert.equal(socialEmotion(null),null);
});
test('reader routes and confirmed farewell hook to existing story motion only after opening',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(src,/playStoryEmotion\(d,'growth',index,firstRead\)/);
 assert.match(src,/playStoryEmotion\(d,'afterword',kind,r.firstRead\)/);
 assert.match(src,/playStoryEmotion\(d,entry.kind,entry.kind==='growth'\?entry.index:entry.afterwordKind,firstRead\)/);
 assert.match(src,/if\(item\)openCompanionArchive\(old.id,uid,true,old\)/);
 assert.match(src,/playStoryEmotion\(departed,'farewell',null,true/);
});
