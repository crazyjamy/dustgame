import {clockAnchor} from './gold-clock.mjs?v=galaxy-stories-100-20261213';
import {tempo} from './star-tempo.mjs?v=galaxy-stories-100-20261213';
import {validateSky} from './one-sky.mjs?v=galaxy-stories-100-20261213';
import {initPostcardSenders} from './postcard-sender.mjs?v=galaxy-stories-100-20261213';
import {giveGreeting,initGreetings} from './star-greetings.mjs?v=galaxy-stories-100-20261213';
import {restoreFairyVisits} from './fairy-visits.mjs?v=galaxy-stories-100-20261213';
import {setStarZone,currentZone,starZone,viewZone,rememberDropZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {validateLooks} from './galaxy-looks.mjs?v=galaxy-stories-100-20261213';
import {syncReceiver} from './receiver.mjs?v=galaxy-stories-100-20261213';
import {initStarGifts,mergeGiftHistory} from './star-gifts.mjs?v=galaxy-stories-100-20261213';
import {validateVariants} from './ornament-variants.mjs?v=galaxy-stories-100-20261213';
import {expeditionHistory} from './expedition-history.mjs?v=galaxy-stories-100-20261213';
import {restoreOtherSkyNotes,restoreSeoulObservations} from './constellation.mjs?v=galaxy-stories-100-20261213';
import {growCompanion, initFinalObservations, remainingSpecies, completedSpecies, finalStar} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import{syncCollection}from'./collection-book.mjs?v=galaxy-stories-100-20261213';
import{initLife,updatePostcardTitles}from'./dust-life.mjs?v=galaxy-stories-100-20261213';
import{afterwordKey}from'./story-journey.mjs?v=galaxy-stories-100-20261213';
import{mergeAfterwords}from'./story-aftermath.mjs?v=galaxy-stories-100-20261213';
import{hasHomeSpace,hasStorageSpace,roomCapacity,storageCapacity}from'./rooms.mjs?v=galaxy-stories-100-20261213';
import{activeLevel,half,third}from'./furniture.mjs?v=galaxy-stories-100-20261213';
import{isAway,initAdventures}from'./adventures.mjs?v=galaxy-stories-100-20261213';
import{initEconomy,lockProduction,pauseGold,startClock,installed,collectGold}from'./economy.mjs?v=galaxy-stories-100-20261213';
import{DUSTS,GROUPS,RARITIES,ESSENCES,STORIES}from'./dust-data.mjs?v=galaxy-stories-100-20261213';
export const getDust=id=>DUSTS.find(d=>d.id===id);
export const stage=xp=>xp>=6?2:xp>=2?1:0;
export const level=xp=>1+Math.floor(xp/2);
export const unlockedStories=dust=>Math.min(level(dust.xp)-1,STORIES[dust.id].length);
export const inRoom=s=>s.dusts.filter(d=>!d.stored&&!isAway(s,d.uid));
export function createState(now=Date.now()){return initGreetings(initLife(initEconomy({version:1,farewellVersion:2,departedStars:{},finalObservations:{},nariObservation:0,gold:60,dusts:[{uid:1,id:'crumb',xp:0,stored:false,readStories:[]}],nextUid:2,selectedUid:1,sparkles:6,materials:{group:{daily:3,pop:3,dream:3},rarity:{common:4,rare:2,legend:1},essence:Object.fromEntries(ESSENCES.map(e=>[e.id,e.id==='moon'?8:e.added?3:5]))},pending:null,adventures:[],adventureCount:0,keeperRoute:'bookshelf',giftAt:0,gifts:0,petAt:0},now),now));}
export function migrateCats(raw){const c=JSON.parse(raw);if(c.version!==2||!c.cats?.length)throw Error();const s=createState();s.importedCats=true;const ids={butter:'crumb',denim:'pink',momo:'puff'};s.dusts=c.cats.map((d,i)=>({uid:i+1,id:ids[d.id]||'crumb',xp:Math.max(0,Math.min(10,Math.floor(d.xp/10)||0)),stored:false,readStories:[]}));s.nextUid=s.dusts.length+1;s.selectedUid=1;s.sparkles=Math.max(0,c.food||24);return initEconomy(initGreetings(s));}
import {validSky} from './personal-sky.mjs?v=galaxy-stories-100-20261213';
export function createTempoState(now=Date.now()){
 const s=createState(now);
 s.tempo={version:1,freeUsed:false,pairUsed:false};
 s.goldClockVersion=3;
 startClock(s,s.dusts[0],now);
 return s;
}
export function birthTiming(s,id,mode){
 if(mode==='random'&&!s.tempo.freeUsed)return {kind:'free',ms:5000};
 if(mode==='recipe'&&id==='crumb'&&!s.tempo.pairUsed&&firstSola(s)&&!s.dusts.some(d=>d.id==='crumb'&&d.uid!==1))
  return {kind:'pair',ms:10000};
 const kind=s.collectionBook.discovered.includes(id)?'repeat':'first';
 return {kind,ms:tempo[id][kind]};
}
function validateTiming(s){
 const t=s.tempo,p=s.pending;
 if(t?.version!==1||typeof t.freeUsed!=='boolean'||typeof t.pairUsed!=='boolean')throw Error('invalid E version');
 if(!p)return;
 const ms=p.kind==='legacy'&&t.fromDev===true?1400:p.kind==='free'&&t.freeUsed&&p.mode==='random'?5000:
  p.kind==='pair'&&t.pairUsed&&p.id==='crumb'&&p.mode==='recipe'?10000:
  ['first','repeat'].includes(p.kind)?tempo[p.id]?.[p.kind]:0;
 if(!ms||!Number.isSafeInteger(p.start)||p.start<0||!Number.isSafeInteger(p.end)||p.end!==p.start+ms)
  throw Error('invalid E birth');
}
export function restore(raw,now=Date.now(),{allowEmpty=false}={}){const s=JSON.parse(raw);if(s.tempo!==undefined)validateTiming(s);validateLooks(s);if(s.materials?.essence)for(const e of ESSENCES)if(e.added&&s.materials.essence[e.id]===undefined)s.materials.essence[e.id]=3;if(s.version!==1||!Array.isArray(s.dusts)||(!allowEmpty&&!s.dusts.length&&!(s.farewellVersion===2&&Object.keys(s.departedStars||{}).length))||s.dusts.length>10000||!s.dusts.every(d=>getDust(d.id)&&Number.isSafeInteger(d.uid)&&d.uid>0&&Number.isInteger(d.xp)&&d.xp>=0&&d.xp<=10)||new Set(s.dusts.map(d=>d.uid)).size!==s.dusts.length||!Number.isSafeInteger(s.nextUid)||s.nextUid<=Math.max(0,...s.dusts.map(d=>d.uid)))throw Error('invalid dusts');for(const k of ['sparkles','giftAt','gifts','petAt'])if(!Number.isFinite(s[k])||s[k]<0)throw Error('invalid value');for(const [key,items]of[['group',GROUPS],['rarity',RARITIES],['essence',ESSENCES]])for(const x of items)if(!Number.isInteger(s.materials?.[key]?.[x.id])||s.materials[key][x.id]<0)throw Error('invalid materials');if(s.pending&&(!getDust(s.pending.id)||!Number.isFinite(s.pending.end)))throw Error('invalid pending');if(s.pending?.mode!==undefined&&!['random','recipe'].includes(s.pending.mode))throw Error('invalid birth mode');for(const d of s.dusts){if(d.stored===undefined)d.stored=false;if(typeof d.stored!=='boolean')throw Error('invalid storage');if(d.readStories===undefined){d.readStories=[];d.unknownStoryHistory=true;}if(!Array.isArray(d.readStories)||new Set(d.readStories).size!==d.readStories.length||!d.readStories.every(i=>Number.isInteger(i)&&i>=0&&i<unlockedStories(d)))throw Error('invalid stories');}initAdventures(s);if(!s.dusts.some(d=>d.uid===s.selectedUid&&!d.stored&&!isAway(s,d.uid)))s.selectedUid=inRoom(s)[0]?.uid??null;initLife(initEconomy(s,now),now);
 if(s.personalSky!==undefined&&!validSky(s,s.personalSky))throw Error('invalid personal sky');
 if(s.expeditionHistory!==undefined)s.expeditionHistory=expeditionHistory(s);
 restoreOtherSkyNotes(s);restoreSeoulObservations(s);
 if(s.starGifts!==undefined)initStarGifts(s);validateVariants(s);
 restoreFairyVisits(s);
 initFinalObservations(s);initGreetings(s);initPostcardSenders(s);
 updatePostcardTitles(s.life);validateSky(s);
 return s;
}
export const recipe=selection=>DUSTS.find(d=>d.group===selection.group&&d.rarity===selection.rarity&&d.essence===selection.essence);
const MIX_KEYS=['group','rarity','essence'];
// 놓은 재료에 맞는 별. 일부만 놓으면 이 가운데 하나가 고르게 태어난다. 성장을 마친 종류는 빠진다.
export const mixPool=(s,v={})=>remainingSpecies(s).filter(d=>MIX_KEYS.every(k=>!v?.[k]||d[k]===v[k]));
// 놓은 재료만 쓴다. 희귀 재료는 정수와 함께 놓아야 한다. 희귀도를 고르지 않은 정수는 가장 적은 양을 쓴다.
export const mixNeeds=(s,v={})=>MIX_KEYS.filter(k=>v?.[k]).map(key=>{const id=v[key],need=key==='essence'?(RARITIES.find(r=>r.id===v.rarity)||RARITIES[0]).cost:1,have=s.materials[key][id];return {key,id,need,have,missing:Math.max(0,need-have)};});
export function checkMix(s,v={}){if(!remainingSpecies(s).length)return {ok:false,reason:'allComplete',message:'모든 종류의 성장이 완료됐어요. 도감에서 추억을 펼쳐보세요.'};if(!hasHomeSpace(s)&&!hasStorageSpace(s))return {ok:false,message:'은하계와 보관함이 가득 찼어요. 은하계를 업그레이드해 주세요.'};if(s.pending)return{ok:false,message:'별이 모이고 있어요.'};const selected=['group','rarity','essence'].filter(k=>v?.[k]);if(!selected.length)return{ok:true,mode:'random',cost:0};const full=selected.length===3,dust=full?recipe(v):null;if(full&&!dust)return{ok:false,message:'아직 발견되지 않은 조합이에요.'};if(full&&completedSpecies(s,dust.id))return {ok:false,reason:'complete',message:'성장 완료 · 이 종류의 성장을 완료했어요.'};if(!mixPool(s,v).length)return {ok:false,reason:'complete',message:'이 재료로 만날 수 있는 별은 모두 성장을 마쳤어요.'};if(v.rarity==='legend'&&!v.essence)return {ok:false,reason:'essence',message:'희귀 재료는 정수와 함께 놓아 주세요.'};const needs=mixNeeds(s,v);if(needs.some(n=>n.missing))return{ok:false,reason:'short',message:'재료가 모자라요. 모험을 떠나거나 상점에서 재료를 사보세요.'};return full?{ok:true,mode:'recipe',dust,cost:needs[2].need}:{ok:true,mode:'match'};}
export function mix(s,v={},now=Date.now(),random=Math.random){const r=checkMix(s,v);if(!r.ok)return r;const pool=mixPool(s,v);const dust=r.mode!=='recipe'?pool[Math.min(pool.length-1,Math.max(0,Math.floor(random()*pool.length)))]:r.dust;for(const n of mixNeeds(s,v))s.materials[n.key][n.id]-=n.need;const mode=r.mode==='recipe'?'recipe':'random';
 if(s.tempo){
  const {kind,ms}=birthTiming(s,dust.id,r.mode);
  if(kind==='free')s.tempo.freeUsed=true;
  if(kind==='pair'||dust.id==='crumb')s.tempo.pairUsed=true;
  s.pending={id:dust.id,start:now,end:now+ms,kind,mode};
 }else s.pending={id:dust.id,end:now+1400,mode};return{ok:true,mode:r.mode};}
export function finishMix(s,now=Date.now()){if(!s.pending||now<s.pending.end||s.tempo&&!hasHomeSpace(s)&&!hasStorageSpace(s))return null;const mode=s.pending.mode||'recipe',id=s.pending.id,isNew=!s.dusts.some(d=>d.id===id),dust={uid:s.nextUid++,id,nickname:'',xp:0,stored:!hasHomeSpace(s),readStories:[]};giveGreeting(s,dust);syncReceiver(s,now);startClock(s,dust,now);s.dusts.push(dust);if(!dust.stored){setStarZone(dust,currentZone(s));s.selectedUid=dust.uid;}s.pending=null;syncCollection(s);return{dust,isNew,mode};}
// Retain the old API for callers of earlier builds; sparkles no longer grant XP.
export function feed(){return {ok:false,message:'같은 종류의 별 두 마리를 합쳐 키워 주세요.'};}
export function mergeCandidates(s,uid){const d=s.dusts.find(d=>d.uid===uid);if(!d||finalStar(s,d)||d.xp>=10||(d.stored&&!s.oneSky)||isAway(s,uid))return [];return s.dusts.filter(x=>x.uid!==uid&&x.id===d.id&&!finalStar(s,x)&&x.xp<10&&(!x.stored||s.oneSky&&!d.stored)&&!isAway(s,x.uid));}
// UID 1 is the starter assigned by createState. Migrated cat saves have no starter.
export function firstSola(s){
 if(s.importedCats||s.dusts.some(d=>d.xp>=2||d.readStories.length))return null;
 return s.dusts.find(d=>d.uid===1&&d.id==='crumb'&&d.xp<2)||null;
}
export function firstSolaPair(s,uid){
 const starter=firstSola(s);
 if(!starter)return null;
 const matches=mergeCandidates(s,starter.uid);
 if(matches.length!==1||matches[0].xp>=2)return null;
 return uid===starter.uid||uid===matches[0].uid?[starter.uid,matches[0].uid]:null;
}
export function mergeResultLevel(first,second){return Math.max(level(first.xp),level(second.xp))+1;}
export function mergeDust(s,uid,otherUid,now=Date.now()){
 const dust=s.dusts.find(d=>d.uid===uid),other=mergeCandidates(s,uid).find(d=>d.uid===otherUid);
 if(!other)return {ok:false,message:'은하계에 있는 같은 종류의 다른 별을 골라 주세요.'};
 // A stored partner never starts a new production cycle during preview.
 if(dust.stored||other.stored){
  const resting=dust.stored?dust:other,active=dust.stored?other:dust;
  resting.stored=false;resting.goldAt=clockAnchor(resting,now)+resting.goldRemaining;
  if(dust===resting){
   const saved=s.roomPositions.dust[active.uid];
   if(saved)s.roomPositions.dust[uid]={...saved};else delete s.roomPositions.dust[uid];
   const page=s.oneSky.dust[active.uid];
   if(page!==undefined)s.oneSky.dust[uid]=page;else delete s.oneSky.dust[uid];
   setStarZone(dust,starZone(active));
   const index=s.dusts.indexOf(active);
   s.dusts[s.dusts.indexOf(dust)]=active;s.dusts[index]=dust;
  }
 }
 if(s.oneSky)delete s.oneSky.dust[otherUid];
 // Settle old-level production before the donor disappears or the recipient grows.
 const settled=[uid,otherUid].map(id=>collectGold(s,id,now));
 const gold=settled.reduce((sum,r)=>sum+(r.amount||0),0),goldSparkles=settled.reduce((sum,r)=>sum+(r.sparkles||0),0),prev=stage(dust.xp);
 dust.sparkleDropDay=Math.max(dust.sparkleDropDay,other.sparkleDropDay);dust.xp=(mergeResultLevel(dust,other)-1)*2;if(dust.carePoints!==undefined)dust.carePoints=0;dust.readStories=[...new Set([...dust.readStories,...other.readStories])].sort();
 if(s.life.memories.includes(String(otherUid))&&!s.life.memories.includes(String(uid)))s.life.memories.push(String(uid));
 if(s.life.storyMoments.includes(afterwordKey(otherUid))&&!s.life.storyMoments.includes(afterwordKey(uid)))s.life.storyMoments.push(afterwordKey(uid));
 s.life.storyMoments=s.life.storyMoments.filter(key=>key!==afterwordKey(otherUid));
 mergeAfterwords(s,uid,otherUid);mergeGiftHistory(s,uid,otherUid);
 const claimed=s.life.requests[otherUid];if(claimed!==undefined)s.life.requests[uid]=Math.max(s.life.requests[uid]??0,claimed);
 rememberDropZone(s,other);
 delete s.roomPositions.dust[otherUid];delete s.life.requests[otherUid];
 s.dusts=s.dusts.filter(d=>d.uid!==otherUid);s.selectedUid=uid;viewZone(s,starZone(dust));
 dust.petDay=Math.max(dust.petDay??-1,other.petDay??-1);
 const bonus=half(activeLevel(s,'rug'))+(level(dust.xp)>=3?third(activeLevel(s,'starmobile')):0);s.sparkles+=bonus;syncCollection(s);
 return {ok:true,dust,consumed:other,gold,bonus,goldSparkles,totalSparkles:bonus+goldSparkles,grew:stage(dust.xp)>prev,leveled:true,chapter:level(dust.xp)-2};
}
const petDay=now=>Math.floor((now+9*3600000)/86400000);
export function petSparkles(s,dust,now=Date.now()){
 if((dust.petDay??-1)>=petDay(now))return 1;
 return 1+half(activeLevel(s,'plant'))+(getDust(dust.id).rarity==='legend'?third(activeLevel(s,'prism')):0);
}
export function pet(s,now=Date.now(),uid=s.selectedUid){const dust=s.dusts.find(d=>d.uid===uid);if(!dust||dust.stored||isAway(s,uid))return{ok:false,message:'은하계에 있는 별을 쓰다듬어 주세요.'};if(now<s.petAt)return{ok:false,message:'좋아서 몽글거리는 중이에요.'};const amount=petSparkles(s,dust,now);
 dust.petDay=Math.max(dust.petDay??-1,petDay(now));
 s.sparkles+=amount;s.petAt=now+1100;const firstHello=finalStar(s,dust)&&s.finalObservations[dust.id].kind!=='observation'&&s.finalObservations[dust.id].newUid===dust.uid&&!s.finalObservations[dust.id].greeted;if(firstHello)s.finalObservations[dust.id].greeted=true;let points=1;
 if(s.finalObservations?.[dust.id]&&dust.xp<10){
  lockProduction(s,dust,now);
  const credit=(dust.careBonus||0)+activeLevel(s,'teacup')*5;
  points+=Math.floor(credit/100);dust.careBonus=credit%100;
 }
 const grew=growCompanion(s,dust,points);return{ok:true,amount,firstHello,grew};}

export function storeDust(s,uid,now=Date.now()){const d=s.dusts.find(d=>d.uid===uid);if(!d||d.stored||isAway(s,uid))return{ok:false,message:'보관할 별을 골라 주세요.'};if(!hasStorageSpace(s))return {ok:false,message:s.oneSky?'보관함이 가득 찼어요. 같은 별을 합칠 수 있는지 확인해 주세요.':'보관함 '+storageCapacity(s)+'자리가 가득 찼어요. 은하계를 업그레이드해 주세요.'};syncReceiver(s,now);pauseGold(s,d,now);d.stored=true;if(s.selectedUid===uid)s.selectedUid=inRoom(s)[0]?.uid??null;return{ok:true,dust:d};}
export function takeOutDust(s,uid,now=Date.now()){const d=s.dusts.find(d=>d.uid===uid);if(!d||!d.stored)return{ok:false,message:'이미 은하계에 있는 별이에요.'};if(!hasHomeSpace(s))return {ok:false,message:'은하계 '+roomCapacity(s)+'자리가 가득 찼어요. 모험 중인 친구 자리도 포함돼요.'};syncReceiver(s,now);d.stored=false;setStarZone(d,currentZone(s));d.goldAt=clockAnchor(d,now)+d.goldRemaining;s.selectedUid=uid;return{ok:true,dust:d};}
export function swapStoredDust(s,incomingUid,outgoingUid,now=Date.now()){
 const incoming=s.dusts.find(d=>d.uid===incomingUid&&d.stored);
 const outgoing=inRoom(s).find(d=>d.uid===outgoingUid);
 if(!incoming||!outgoing)return {ok:false,message:'은하계에 있는 별과 보관함의 별을 골라 주세요.'};
 pauseGold(s,outgoing,now);
 outgoing.stored=true;
 incoming.stored=false;setStarZone(incoming,starZone(outgoing));
 incoming.goldAt=clockAnchor(incoming,now)+incoming.goldRemaining;
 s.selectedUid=incoming.uid;
 return {ok:true,dust:incoming};
}
export function readStory(s,uid,index){const d=s.dusts.find(d=>d.uid===uid);if(!d||!Number.isInteger(index)||index<0||index>=unlockedStories(d))return{ok:false,message:'레벨이 오르면 이 이야기를 읽을 수 있어요.'};const bonus=d.readStories.includes(index)?0:half(activeLevel(s,'bookshelf'));if(!d.readStories.includes(index))d.readStories.push(index);s.sparkles+=bonus;return{ok:true,story:STORIES[d.id][index],bonus};}
