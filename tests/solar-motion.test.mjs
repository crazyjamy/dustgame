import test from 'node:test';
import assert from 'node:assert/strict';
import {usesRoomExpression,sampleRoomExpression,roomFrames} from '../web/room-expression.mjs';
import {idleGiftFace,emotionNames} from '../web/gift-face-tween.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {emotionMotion} from '../web/gift-motion.mjs';

const five=['happy','angry','sad','surprise','love'];
const six=['crumb','soot','mint','pink','dew','night'];
const solar={id:'crumb',xp:8,uid:17};
const host={matches:s=>s==='.room-dust.selected',dataset:{dust:'17'}};
const base=idleGiftFace(DUSTS.find(d=>d.id==='crumb'),5);

test('only five room emotions on selected level three to six stars share the new treatment',()=>{
 for(const d of DUSTS)for(let xp=0;xp<=10;xp++)for(const name of Object.keys(emotionNames)){
  assert.equal(usesRoomExpression(host,{...solar,id:d.id,xp},'idle',name),
    xp>=4&&five.includes(name));
 }
 assert.ok(usesRoomExpression(host,solar,'return','surprise'));
 for(const kind of ['gift','story','pet'])assert.equal(usesRoomExpression(host,solar,kind,'happy'),false);
 assert.equal(usesRoomExpression(host,{...solar,uid:18},'idle','happy'),false);
 assert.equal(usesRoomExpression({...host,matches:()=>false},solar,'idle','happy'),false);
});

test('one face at both seams, no glints, bounded light and unchanged timing',()=>{
 const before=structuredClone(base);
 for(const name of five){
  const plan=emotionMotion('crumb',name);
  assert.equal(plan.duration,1450);
  const frames=roomFrames(name,plan.frames);
  assert.equal(frames[0].offset,0);
  assert.equal(frames.at(-1).offset,1);
  for(let i=0;i<=145;i++){
   const {face,opacity,core,halo,tint,rim}=sampleRoomExpression(base,name,i/145);
   assert.equal(face.shine,0);
   for(const n of [...face.eyes.flat(),...face.mouth])assert.ok(Number.isFinite(n));
   for(const k of [opacity,core,halo,tint,rim]){
    assert.ok(k>=0&&k<=1);
    if(!i||i===145)assert.equal(k,0);
   }
  }
 }
 assert.deepEqual(base,before);
});
test('landing follows the jump, anger follows the brow, sadness has no halo and love fades on its second beat',()=>{
 const at=(name,t)=>sampleRoomExpression(base,name,t);
 assert.equal(at('happy',.34).core,1);
 assert.equal(at('happy',.58).halo,1);
 assert.ok(at('angry',.27).face.brow>0);
 assert.equal(at('angry',.27).rim,0);
 assert.equal(at('angry',.55).rim,1);
 assert.equal(at('sad',.55).halo,0);
 assert.equal(at('surprise',.55).core,0);
 assert.ok(at('love',.30).core>at('love',.65).core);
 assert.ok(at('love',.65).core>at('love',.52).core);
});

test('six identities retain their own silhouette timing through all 30 emotions',()=>{
 for(const mood of five){
  const targets=new Set();
  for(const id of six){
   const start=idleGiftFace(DUSTS.find(d=>d.id===id),5);
   const frames=roomFrames(mood,emotionMotion(id,mood).frames,id);
   assert.equal(frames[0].offset,0);
   assert.equal(frames.at(-1).offset,1);
   for(let i=1;i<frames.length;i++)assert.ok(frames[i].offset>frames[i-1].offset);
   const samples=Array.from({length:101},(_,i)=>sampleRoomExpression(start,mood,i/100,id));
   assert.equal(samples[0].opacity,0);
   assert.equal(samples.at(-1).opacity,0);
   for(const s of samples){
    assert.ok(s.phase>=0&&s.phase<=1);
    for(const v of [...s.face.eyes.flat(),...s.face.mouth])assert.ok(Number.isFinite(v));
   }
   targets.add(JSON.stringify(samples[50].face));
  }
  assert.equal(targets.size,6);
 }
});

import {growthProfiles,roomGain} from '../web/room-star-growth.mjs';
import {dustArt} from '../web/gift-motion-art.mjs';
test('50 room identities retain stage art, young restrictions and bounded light',()=>{
 assert.deepEqual(Object.keys(growthProfiles).sort(),DUSTS.map(d=>d.id).sort());
 assert.equal(usesRoomExpression(host,{...solar,id:'unknown'},'idle','happy'),false);
 for(const d of DUSTS)for(let rank=1;rank<=6;rank++){
  const stage=rank===1?0:rank<4?1:2;
  const art=dustArt(d.id,stage,'room-young',rank);
  const original=dustArt(d.id,stage,'',rank);
  assert.ok(art.includes('aria-label="'+d.name+' '));
  assert.ok(art.includes('--dust-color:'+d.color));
  assert.equal(art.match(/class="dust-body"><path d="([^"]+)"/)[1],original.match(/class="dust-body"><path d="([^"]+)"/)[1]);
  assert.equal(art.includes('-bud'),rank===2);
  assert.equal(art.includes('dust-mouth')||art.includes('reaction-mouth'),rank>1);
  assert.doesNotMatch(dustArt(d.id,stage,'room-young silhouette',rank),/eye-open|-bud|linearGradient/);
  if(rank<3)continue;
  const start=idleGiftFace(d,rank);
  for(const mood of five){
   const frames=roomFrames(mood,emotionMotion(d.id,mood,false,roomGain(rank)).frames,d.id,rank);
   assert.ok(frames.every((f,i)=>!i||f.offset>frames[i-1].offset));
   for(const t of [0,.23,.48,.66,1]){
    const s=sampleRoomExpression(start,mood,t,d.id,rank);
    assert.doesNotMatch(JSON.stringify(s),/null/);
    assert.ok(Math.max(s.core,s.rim,s.halo)<=roomGain(rank));
    if(rank===3)assert.equal(s.halo,0);
    if(t===0||t===1)assert.equal(s.opacity,0);
   }
  }
 }
});
