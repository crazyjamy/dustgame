import test from 'node:test';
import assert from 'node:assert/strict';
import {DUSTS,STORIES} from '../web/dust-data.mjs';
import {characterProfile} from '../web/dust-character.mjs';
import {growthBond,growthPortraitReaction,growthRoomCue} from '../web/growth-bond.mjs';
import {portraitReaction} from '../web/portrait-reactions.mjs';
import {personality,nearFavorite} from '../web/dust-life.mjs';
import {level,restore} from '../web/dust-engine.mjs';
import {normalizeScene,sceneState} from '../web/dev-trip-scenes.mjs';
import {english} from '../web/english.mjs';
const now=Date.UTC(2026,11,16);
for(const {id} of DUSTS)test(id+' — all six stage-specific bonding profiles and isolated DEV scenes',()=>{
 const profile=characterProfile(id),original=portraitReaction(id),stories=JSON.stringify(STORIES[id]);
 const voices=new Set();
 for(let rank=1;rank<=6;rank++){
  const cue=growthBond(id,rank);
  assert.equal(cue.stage,rank);assert.equal(cue.motion,profile.motion);assert.equal(cue.speech,rank>=3);
  assert.ok(cue.text);voices.add(cue.text);
  if(rank===5){assert.equal(cue.text,profile.words);assert.notEqual(english(cue.text),cue.text);}
  else assert.ok(cue.en&&!/[가-힣]/.test(cue.en));
  for(const localize of [x=>x.text,x=>x.en]){
    const reaction=growthPortraitReaction(id,rank,localize);
    assert.equal(reaction.motion,original.motion);
    assert.equal(reaction.reply,rank<=2?localize(cue):original.reply);
  }
  const scene=normalizeScene({mode:'bondGrowth',star:id,rank}),s=sceneState(scene,now),before=JSON.stringify(s);
  assert.equal(scene.star,id);assert.equal(scene.rank,rank);assert.equal(s.dusts.length,1);
  const saved=restore(before,now),star=saved.dusts[0];
  assert.equal(star.id,id);assert.equal(level(star.xp),rank);
  assert.equal(saved.selectedUid,star.uid);assert.deepEqual(saved.decorations,[personality(id).favorite.id]);assert.ok(nearFavorite(saved,star));
  assert.deepEqual(star.readStories,[]);
  growthBond(id,rank);growthPortraitReaction(id,rank,x=>x.text);
  assert.equal(JSON.stringify(s),before);
  assert.equal(JSON.stringify(STORIES[id]),stories);
  const normal={rank,selected:true,placement:false,pair:null,storyText:''};
  assert.equal(growthRoomCue(normal),rank<5);
  for(const suppressed of [{selected:false},{placement:true},{pair:{kind:'nap'}},{storyText:'actual story'}])assert.equal(growthRoomCue({...normal,...suppressed}),false);
 }
 assert.equal(voices.size,6);
});
test('all six ranks retain 50 distinct lines; bounds and unknown ID handling',()=>{
 for(let rank=1;rank<=6;rank++){
  const cues=DUSTS.map(({id})=>growthBond(id,rank));
  assert.equal(new Set(cues.map(c=>c.text)).size,50);
  assert.equal(new Set(cues.map(c=>c.en??english(c.text))).size,50);
 }
 assert.equal(growthBond('crumb',0).stage,1);assert.equal(growthBond('crumb',99).stage,6);assert.equal(growthBond('invalid',1),null);
});
