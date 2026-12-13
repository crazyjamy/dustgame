import {currentZone,setStarZone,rememberDropZone} from './galaxy-zones.mjs?v=public-511-1-nari-empty-20261213';
import {syncReceiver} from './receiver.mjs?v=public-511-1-nari-empty-20261213';
import {sparkleDay} from './daily-sparkles.mjs?v=public-511-1-nari-empty-20261213';
import {hasHomeSpace, hasStorageSpace, homeCount, roomCapacity} from './rooms.mjs?v=public-511-1-nari-empty-20261213';
import {goldProduction, startClock} from './economy.mjs?v=public-511-1-nari-empty-20261213';
import {DUSTS, STORIES} from './dust-data.mjs?v=public-511-1-nari-empty-20261213';
import {localDay} from './dust-life.mjs?v=public-511-1-nari-empty-20261213';
import {isAway} from './adventures.mjs?v=public-511-1-nari-empty-20261213';

export const completedSpecies = (s, id) => Object.hasOwn(s.finalObservations || {}, id);
export const remainingSpecies = s => DUSTS.filter(d => !completedSpecies(s, d.id));
const mature = d => !!d && d.xp === 10 && Array.isArray(d.readStories) && STORIES[d.id]?.every((_,i)=>d.readStories.includes(i));
export const finalStar = (s, d) => mature(d) && completedSpecies(s,d.id);

// A first farewell closes births. The ordinary stars already present can still grow.
export const remainingCompanion = (s, d) => !!d && completedSpecies(s, d.id) && !finalStar(s, d);
export const petsPerXp = 3;
export function growCompanion(s, d, points) {
  if (!remainingCompanion(s, d) || d.xp >= 10) return false;
  const total = (d.carePoints || 0) + points;
  d.xp = Math.min(10, d.xp + Math.floor(total / petsPerXp));
  d.carePoints = d.xp === 10 ? 0 : total % petsPerXp;
  return true;
}

export function farewellStatus(s, star) {
  if (!mature(star)) return 'locked';
  if (isAway(s, star.uid)) return 'away';
  if (s.pending?.id === star.id) return 'pending';
  return 'ready';
}

export function farewellMemory(entries) {
  const candidates = entries.filter(e => ['postcards','place','friends'].includes(e.section));
  return candidates.find(e => !e.shared) || candidates[0] ||
    entries.filter(e => e.kind === 'growth' && e.read).at(-1);
}

export function completeObservation(s, uid, entries, now = Date.now()) {
  const index = s.dusts.findIndex(d => d.uid === uid);
  const old = s.dusts[index];
  if (completedSpecies(s, old?.id) || farewellStatus(s, old) !== 'ready') return null;
  const records = archiveRecords(entries);
  const memory = farewellMemory(records);
  if (!memory) return null;
  s.farewellVersion=2;
  s.departedStars ??= {};
  if(!s.collectionBook.discovered.includes(old.id))s.collectionBook.discovered.push(old.id);
  if(s.collectionBook.target===old.id)s.collectionBook.target=null;
  const archive={kind:'observation',oldUid:uid,newUid:uid,nickname:old.nickname||'',at:now,memoryKey:memory.key,records,greeted:true};
  (s.finalObservations??={})[old.id]=archive;
  return archive;
}

function archiveRecords(entries) {
  return entries.filter(e => e.available).map(e => ({
    key:e.key, section:e.section, kind:e.kind, title:e.title, body:e.body,
    read:e.read === true, shared:!!e.shared || e.kind === 'care',
    ...(e.at ? {at:e.at} : {}), ...(e.observation ? {observation:e.observation} : {})
  }));
}

export function completeCompanionFarewell(s, uid, entries, now = Date.now()) {
  const index=s.dusts.findIndex(d=>d.uid===uid),d=s.dusts[index];
  if(!finalStar(s,d)||farewellStatus(s,d)!=='ready')return null;
  const records=archiveRecords(entries),memory=farewellMemory(records);
  if(!memory)return null;
  s.farewellVersion=2;
  const departures=s.departedStars??={};
  if(departures[uid])return null;
  const first=s.finalObservations[d.id],companions=first.companions??=[];
  const prev=companions.find(a=>a.oldUid===uid);
  const combined=[...new Map([...(prev?.records||[]),...records].map(e=>[e.key,e])).values()];
  const item={oldUid:uid,nickname:d.nickname||'',at:now,memoryKey:memory.key,records:combined};
  if(prev)companions[companions.indexOf(prev)]=item;else companions.push(item);
  syncReceiver(s,now);
  s.gold+=goldProduction(s,d,now).amount;
  const star=structuredClone(d);
  startClock(s,star,now);star.stored=false;
  rememberDropZone(s,d);
  departures[uid]={star,at:now};
  s.dusts.splice(index,1);
  delete s.roomPositions.dust[uid];
  // Keep wish/gift/drop receipts keyed to the same UID across departure and return.
  if(s.selectedUid===uid)s.selectedUid=s.dusts.find(x=>!x.stored&&!isAway(s,x.uid))?.uid??null;
  return item;
}

export function inviteStar(s,uid,now=Date.now()){
  const entry=s.departedStars?.[uid];
  if(!entry||s.dusts.some(d=>d.uid===uid)||!completedSpecies(s,entry.star.id))return {ok:false,reason:'missing'};
  if(!hasHomeSpace(s)||(s.pending&&!hasStorageSpace(s)&&homeCount(s)+1>=roomCapacity(s)))return {ok:false,reason:'space'};
  const star=structuredClone(entry.star);
  star.stored=false;
  // No passive production while away; preserve daily limits and identity.
  if(entry.legacy){
    star.sparkleDropDay=Math.max(star.sparkleDropDay??-1,sparkleDay(now));
    s.life.requests[uid]=Math.max(s.life.requests[uid]??0,localDay(now));
  }
  const pendingDrop=s.dailySparkles.drops.find(d=>d.uid===uid);
  if(pendingDrop)rememberDropZone(s,star);
  if(pendingDrop)star.sparkleDropDay=Math.max(star.sparkleDropDay??-1,pendingDrop.day);
  startClock(s,star,now);
  syncReceiver(s,now);
  if(!star.stored)setStarZone(star,currentZone(s));s.dusts.push(star);s.selectedUid=uid;
  delete s.departedStars[uid];
  return {ok:true,star};
}

export const departedOf=(s,id)=>Object.values(s.departedStars||{}).filter(e=>e.star.id===id).sort((a,b)=>b.at-a.at);

function validMemory(a) {
  return typeof a.nickname === 'string' && Number.isSafeInteger(a.at) && a.at >= 0 && a.at <= 8640000000000000 &&
    Array.isArray(a.records) && a.records.length <= 12000 &&
    a.records.every(e => e && ['key','section','kind','title','body'].every(k => typeof e[k] === 'string') &&
      typeof e.read === 'boolean' && typeof e.shared === 'boolean' &&
      (e.observation === undefined || typeof e.observation === 'string')) &&
    a.records.some(e => e.key === a.memoryKey);
}

export function initFinalObservations(s) {
  if(s.finalObservations===undefined)s.finalObservations={};
  if(s.nariObservation===undefined)s.nariObservation=0;
  const archive=s.finalObservations;
  if(!archive||typeof archive!=='object'||Array.isArray(archive)||![0,1,2].includes(s.nariObservation))throw Error('invalid final observations');
  const legacy=s.farewellVersion===undefined;
  if(!legacy&&s.farewellVersion!==2)throw Error('invalid farewell version');
  if(!legacy&&(!s.departedStars||typeof s.departedStars!=='object'||Array.isArray(s.departedStars)))throw Error('invalid departed stars');
  const departures=legacy?{}:s.departedStars, ids=new Map();
  const validUid=uid=>Number.isSafeInteger(uid)&&uid>0&&uid<s.nextUid;
  const register=(uid,id)=>{if(!validUid(uid)||(ids.has(uid)&&ids.get(uid)!==id))throw Error('invalid final uid');ids.set(uid,id);};
  const legacyEntry=(id,a)=>({star:{uid:a.oldUid,id,xp:10,readStories:[0,1,2,3,4],stored:false,nickname:a.nickname},at:a.at,legacy:true});
  for(const [id,a] of Object.entries(archive)){
    if(!DUSTS.some(d=>d.id===id)||!a||!validMemory(a)||typeof a.greeted!=='boolean'||s.pending?.id===id)throw Error('invalid final observation record');
    register(a.oldUid,id);register(a.newUid,id);
    if(a.kind==='observation'){
      if(legacy||a.newUid!==a.oldUid)throw Error('invalid final observation record');
    }else if(a.kind!==undefined||a.oldUid>=a.newUid)throw Error('invalid final observation record');
    if(legacy){
      if(s.dusts.some(d=>d.uid===a.oldUid)||!s.dusts.some(d=>d.uid===a.newUid&&d.id===id&&mature(d)))throw Error('invalid final observation record');
      departures[a.oldUid]=legacyEntry(id,a);
    }
    if(a.companions!==undefined&&!Array.isArray(a.companions))throw Error('invalid companion archive');
    const companions=new Set();
    for(const item of a.companions||[]){
      if(!item||!validMemory(item)||companions.has(item.oldUid))throw Error('invalid companion memory');
      register(item.oldUid,id);companions.add(item.oldUid);
      if(legacy){
        if(item.oldUid>=a.newUid||departures[item.oldUid]||s.dusts.some(d=>d.uid===item.oldUid))throw Error('invalid companion memory');
        departures[item.oldUid]=legacyEntry(id,item);
      }
    }
  }
  for(const [uid,e] of Object.entries(departures)){
    const d=e?.star;
    if(!d||String(d.uid)!==uid||!validUid(d.uid)||ids.get(d.uid)!==d.id||!mature(d)||d.stored!==false||
        !Array.isArray(d.readStories)||d.readStories.length!==5||new Set(d.readStories).size!==5||typeof d.nickname!=='string'||Array.from(d.nickname).length>12||/[\u0000-\u001f\u007f<>]/u.test(d.nickname)||!Number.isSafeInteger(e.at)||e.at<0||
        (e.legacy!==undefined&&e.legacy!==true)||s.dusts.some(x=>x.uid===d.uid))throw Error('invalid departed star');
    if(d.sparkleDropDay!==undefined&&(!Number.isSafeInteger(d.sparkleDropDay)||d.sparkleDropDay< -1))throw Error('invalid departed sparkle day');
  }
  for(const d of s.dusts){
    if(ids.has(d.uid)&&(ids.get(d.uid)!==d.id||!mature(d)))throw Error('invalid final observation identity');
    if(d.carePoints!==undefined&&(!Number.isInteger(d.carePoints)||d.carePoints<0||d.carePoints>=petsPerXp))throw Error('invalid care progress');
  }
  for(const uid of ids.keys())if(!s.dusts.some(d=>d.uid===uid)&&!departures[uid])throw Error('invalid final observation identity');
  s.farewellVersion=2;s.departedStars=departures;
  return s;
}
