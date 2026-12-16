// Supplementary expedition rehearsals; loaded only by the existing DEV host gate.
import * as base from './dev-scenes.mjs?v=galaxy-stories-100-20261213';
import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {getDust} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {startClock} from './economy.mjs?v=galaxy-stories-100-20261213';
import {syncCollection} from './collection-book.mjs?v=galaxy-stories-100-20261213';
import {depart,journal} from './star-trips.mjs?v=galaxy-stories-100-20261213';
import {giveStarGift} from './star-gifts.mjs?v=galaxy-stories-100-20261213';
import {creditReturn} from './monthly-sky.mjs?v=galaxy-stories-100-20261213';
import {light} from './constellation.mjs?v=galaxy-stories-100-20261213';
import {personality} from './dust-life.mjs?v=galaxy-stories-100-20261213';
export * from './dev-scenes.mjs?v=galaxy-stories-100-20261213';
const extra={bondGrowth:'교감 표현 · 성장 단계',denseLife:'교감 성능 · 별 50마리',growthPair:'성장 목표 · 합칠 별',growthObserve:'성장 목표 · 마지막 관측',stockEmpty:'발견 완료 · 재료 소진',stockGiftDone:'발견 완료 · 선물 후 재료 소진',afterShort:'발견 완료 · 제작 재료 1개 부족',afterOrnament:'발견 완료 · 장식 제작 가능',afterGift:'발견 완료 · 오늘 선물 완료',returnFinal:'탐험 · 마지막 별자리 이야기 귀환',returnGift:'탐험 · 선물 추천 귀환',returnAlternate:'탐험 · 다른 별 선택'};
export const sceneNames={...base.sceneNames,...extra};
export function normalizeScene(input){
 if(!input||!Object.hasOwn(extra,input.mode))return base.normalizeScene(input);
 if(input.mode==='bondGrowth')return {...base.normalizeScene({...input,mode:'detail'}),mode:'bondGrowth'};
 return {mode:input.mode,star:input.mode==='returnAlternate'?'linen':'crumb',rank:input.mode==='denseLife'?5:4,entry:'greeting'};
}
export function sceneLabel(scene){return scene?.mode==='bondGrowth'?DUSTS.find(x=>x.id===scene.star).name+' Lv.'+scene.rank+' · '+extra.bondGrowth:scene&&Object.hasOwn(extra,scene.mode)?extra[scene.mode]:base.sceneLabel(scene);}
export function sceneState(scene,now=Date.now()){
 if(!Object.hasOwn(extra,scene.mode))return base.sceneState(scene,now);
 const s=base.sceneState({...scene,mode:'detail'},now),d=s.dusts[0],j=journal(s);
 if(scene.mode==='bondGrowth'){
  const id=personality(d.id).favorite.id;s.roomLevel=20;s.ownedFurniture=[id];s.decorations=[id];s.furnitureLevels={[id]:1};return s;
 }
 if(scene.mode==='denseLife'){
  s.roomLevel=100;
  for(const {id} of DUSTS.slice(1)){
   const star={uid:s.nextUid++,id,xp:8,stored:false,nickname:'',readStories:[]};
   s.dusts.push(star);startClock(s,star,now);
  }
  d.xp=8;s.selectedUid=d.uid;
  syncCollection(s);
  s.ownedFurniture=[...new Set(DUSTS.map(info=>personality(info.id).favorite.id))];
  s.decorations=[...s.ownedFurniture];
  s.furnitureLevels=Object.fromEntries(s.ownedFurniture.map(id=>[id,3]));
  j.stock=[5,5,5];return s;
 }
 if(scene.mode==='growthPair'||scene.mode==='growthObserve'){
  s.collectionBook.discovered=DUSTS.map(info=>info.id);
  if(scene.mode==='growthObserve'){d.xp=10;d.readStories=[0,1,2,3,4];}
  else {
   const partner={...d,uid:s.nextUid++,nickname:'',readStories:[...d.readStories]};
   s.dusts.push(partner);startClock(s,partner,now);
  }
 }else if(['afterShort','afterOrnament','afterGift','stockEmpty','stockGiftDone'].includes(scene.mode)){
  j.counts[0]=1;j.counts[1]=1;j.blueprints[0]=true;j.stock[0]=2;
  if(scene.mode!=='afterShort'){
   j.crafted[0]=true;j.placed[0]=true;
   j.levels[0]=scene.mode==='afterOrnament'?2:1;
   s.gold=120;
  }
  if(scene.mode==='stockEmpty')j.stock[0]=0;
  if(scene.mode==='stockGiftDone')j.stock[0]=1;
  if(scene.mode==='afterGift'||scene.mode==='stockGiftDone')giveStarGift(s,d.uid,0,now);
 }else if(scene.mode==='returnFinal'){
  const day=new Date(now+9*3600000).toISOString().slice(0,10);
  j.stock[0]=2;j.blueprints[0]=true;
  for(let n=0;n<4;n++){creditReturn(s,'솔라',day,d.id);light(s,'솔라',false,day);}
  depart(s,d,scene.rank,getDust(d.id).essence,()=>0,now-120000);
  // Deterministic first postcard for the rehearsal.
  j.trip.postcardStop='bookshelf';
 }else if(scene.mode==='returnGift'){
  j.crafted[0]=true;j.blueprints[0]=true;j.levels[0]=1;
  depart(s,d,scene.rank,getDust(d.id).essence,()=>0,now-120000,0);
 }else{
  const other={uid:s.nextUid++,id:'crumb',xp:0,stored:false,nickname:'',readStories:[]};
  startClock(s,other,now);s.dusts.push(other);syncCollection(s);s.selectedUid=other.uid;
  j.blueprints[1]=true;
  depart(s,d,scene.rank,getDust(d.id).essence,()=>0,now-120000,1);
 }
 return s;
}
