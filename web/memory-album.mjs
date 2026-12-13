import {DUSTS,STORIES} from './dust-data.mjs?v=public-511-1-nari-empty-20261213';
import {unlockedStories} from './dust-engine.mjs?v=public-511-1-nari-empty-20261213';

// Read only. Chapters belong to a species, meetings to a pair of individuals.
export function memoryAlbum(s,t,translate){
 const species=new Map(DUSTS.map(d=>[d.id,translate(d.name)]));
 const stars=new Map(),chapters=new Map(),pairs=new Map();
 const name=star=>star.nickname||species.get(star.id);
 function chapter(id,i,story){
  if(!story||!STORIES[id]?.[i])return;
  const key=id+':'+i;
  if(!chapters.has(key))chapters.set(key,{id,index:i,title:translate(story.title),body:story.body,
   label:species.get(id)+' · '+t((i+1)+'화','Chapter '+(i+1))});
 }
 for(const d of s.dusts){
  stars.set(d.uid,d);
  for(const i of d.readStories)if(i<unlockedStories(d))chapter(d.id,i,STORIES[d.id][i]);
 }
 function meeting(key,record){
  const ids=key.split(':').map(Number).sort((a,b)=>a-b);
  if(ids.length!==2||!ids.every(n=>Number.isSafeInteger(n)&&n>0)||ids[0]===ids[1])return;
  const pair=ids.join(':');
  if(!pairs.has(pair)||record)pairs.set(pair,{ids,record});
 }
 for(const key of s.life.pairs)meeting(key);
 for(const [id,first] of Object.entries(s.finalObservations||{})){
  for(const a of [first,...(first.companions||[])]){
   if(!stars.has(a.oldUid))stars.set(a.oldUid,{id,nickname:a.nickname});
   for(const r of a.records){
    if(r.kind==='growth'&&r.read&&/^growth:\d+$/.test(r.key))chapter(id,Number(r.key.slice(7)),r);
    if(r.kind==='friend'&&r.key.startsWith('friend:'))meeting(r.key.slice(7),r);
   }
  }
 }
 const friends=[];
 for(const {ids,record} of pairs.values()){
  const members=ids.map(uid=>stars.get(uid));
  const names=members.map(d=>d?name(d):t('함께 지낸 친구','A past friend'));
  const title=names.join(' · ');
  friends.push({title,label:t('함께한 첫 순간','First meeting'),ids,starIds:members.filter(Boolean).map(d=>d.id),
   body:record?.body||t('처음 가까이 앉은 날, 두 별의 이름이 같은 페이지에 남았어요. 지금은 서로 다른 자리에 있어도 그날의 기억은 함께해요.','The first time they sat together, their names found a place on the same page. Even when they are apart, they share that memory.')});
 }
 const cards=s.life.postcards.map(postcard=>({postcard,title:translate(postcard.title),label:species.get(postcard.dustId)}));
 const growth=[...chapters.values()].sort((a,b)=>a.id.localeCompare(b.id)||a.index-b.index);
 return {cards,friends,growth};
}
