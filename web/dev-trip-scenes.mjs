import {initGreetings} from './star-greetings.mjs?v=public-growth35-20261215';
import {getDust} from './dust-engine.mjs?v=public-growth35-20261215';
// Supplementary expedition rehearsals; loaded only by the existing DEV host gate.
import {dropDailySparkles,sparkleDay} from './daily-sparkles.mjs?v=public-growth35-20261215';
import * as base from './dev-scenes.mjs?v=public-growth35-20261215';
import {DUSTS} from './dust-data.mjs?v=public-growth35-20261215';
import {startClock} from './economy.mjs?v=public-growth35-20261215';
import {journal} from './star-trips.mjs?v=public-growth35-20261215';
import {syncCollection} from './collection-book.mjs?v=public-growth35-20261215';
import {giveStarGift,preferredMaterial} from './star-gifts.mjs?v=public-growth35-20261215';
import {creditReturn,editions} from './monthly-sky.mjs?v=public-growth35-20261215';
import {light,sky,constellationFigure} from './constellation.mjs?v=public-growth35-20261215';
import {readAfterword,aftermathFor} from './story-aftermath.mjs?v=public-growth35-20261215';
import {personality,observeLife,recordAfterwordReturn} from './dust-life.mjs?v=public-growth35-20261215';
import {skyPlan} from './sky-planning.mjs?v=public-growth35-20261215';
export * from './dev-scenes.mjs?v=public-growth35-20261215';
export const bondDailyEntries=[
 {id:'baseline',ko:'기존 성장 표현',en:'Original growth expression'},
 {id:'ordinary',ko:'일상 교감',en:'Everyday variation'},
 {id:'thirdDay',ko:'세 번째 날의 교감',en:'Third day'},
 {id:'noMemory',ko:'기억이 없는 날',en:'No memories yet'},
 {id:'firstGift',ko:'첫 선물 기억 · Lv.3+',en:'First gift memory · Lv.3+'},
 {id:'favoriteGift',ko:'선호 선물 기억 · Lv.3+',en:'Favorite gift memory · Lv.3+'},
 {id:'placeMemory',ko:'설치물 추억 · Lv.3+',en:'Favorite place memory · Lv.3+'},
 {id:'friendMemory',ko:'친구와 나눈 말 · Lv.3+',en:'A friend’s conversation · Lv.3+'},
 {id:'afterword',ko:'읽은 설치물 후일담 · Lv.3+',en:'Read favorite-place afterword · Lv.3+'},
 {id:'routeMemory',ko:'읽은 항로 후일담 · Lv.3+',en:'Read route afterword · Lv.3+'},
 {id:'completeMemory',ko:'성장 이야기 5편 완료 · Lv.6',en:'All five growth stories read · Lv.6'}
];
export const bondDailyPhase=scene=>scene.entry==='baseline'?0:scene.entry==='thirdDay'?2:scene.entry==='ordinary'||['friendMemory','afterword','routeMemory','completeMemory'].includes(scene.entry)?1:3;
const extra={tripStar:'원정 보낼 별 고르기 · 은하계 Lv.10',greetings:'별마다 다른 인사 · 솔라 6마리',lightPlay:'빛 주고받기',reunion:'처음 인사한 두 별의 재회',returnFriend:'돌아온 별을 반기는 친구',storageLong:'보관함 · 별 67마리',storagePair:"보관함 · 첫 이야기",skyPlanner:'별자리 · 선택 관측과 수집 일정',bondDaily:'교감 표현 · 일상과 기억',bondGrowth:'교감 표현 · 성장 단계',denseLife:'교감 성능 · 별 50마리',denseRewards:'직접 수령 · 별 50마리'};
export const sceneNames={...base.sceneNames,...extra};
export function normalizeScene(input){
 if(!input||!Object.hasOwn(extra,input.mode))return base.normalizeScene(input);
 if(['lightPlay','reunion','returnFriend'].includes(input.mode))return {mode:input.mode,star:getDust(input.star)?input.star:'crumb',rank:4,entry:getDust(input.entry)?input.entry:'soot'};
 if(input.mode==='bondDaily'){
  const scene=base.normalizeScene({...input,mode:'detail'});
  const entry=bondDailyEntries.some(e=>e.id===input.entry)?input.entry:'ordinary';
  return {...scene,mode:'bondDaily',entry,rank:entry==='completeMemory'?6:['firstGift','favoriteGift','placeMemory','friendMemory','afterword','routeMemory'].includes(entry)?Math.max(scene.rank,3):scene.rank};
 }
 if(input.mode==='bondGrowth')return {...base.normalizeScene({...input,mode:'detail'}),mode:'bondGrowth'};
 return {mode:input.mode,star:'crumb',rank:5,entry:'greeting'};
}
export function sceneLabel(scene){return ['bondGrowth','bondDaily'].includes(scene?.mode)?DUSTS.find(x=>x.id===scene.star).name+' Lv.'+scene.rank+' · '+extra[scene.mode]:scene&&Object.hasOwn(extra,scene.mode)?extra[scene.mode]:base.sceneLabel(scene);}
export function sceneState(scene,now=Date.now()){
 if(!Object.hasOwn(extra,scene.mode))return base.sceneState(scene,now);
 if(scene.mode==='returnFriend'){
  const s=base.sceneState({...scene,mode:'repeatCard'},now),d=s.dusts[0];
  const friend={uid:s.nextUid++,id:scene.entry,xp:6,stored:false,nickname:'',readStories:[]};
  s.dusts.push(friend);startClock(s,friend,now);
  d.metBy={uid:friend.uid,id:friend.id,nickname:''};s.adventureCount=1;
  return syncCollection(initGreetings(s));
 }
 const s=base.sceneState({...scene,mode:'detail'},now),d=s.dusts[0],j=journal(s);
 if(scene.mode==='tripStar'){
  // Lv.10 opens distant skies. Each star can reach a different set of places.
  s.roomLevel=10;d.xp=10;
  for(const [id,xp] of [['linen',10],['pink',10],['petal',4],['soot',0]]){
   const star={uid:s.nextUid++,id,xp,stored:false,nickname:'',readStories:[]};
   s.dusts.push(star);startClock(s,star,now);
  }
  [[50,30],[24,30],[76,32],[30,56],[70,56]].forEach(([x,y],i)=>{s.roomPositions.dust[s.dusts[i].uid]={x,y};});
  // One story already begun, so its constellation leads the list.
  const day=new Date(now+9*3600000).toISOString().slice(0,10),begun=skyPlan(s,day).find(x=>!x.seoul&&x.next?.day===day);
  if(begun)for(let n=0;n<2;n++)creditReturn(s,'솔라',day,d.id,begun.id);
  return syncCollection(s);
 }
 if(scene.mode==='greetings'){
  s.roomLevel=25;d.xp=0;d.readStories=[];
  for(let n=1;n<7;n++){
   const star={uid:s.nextUid++,id:n<6?'crumb':'soot',xp:n%2?4:0,stored:n===5,nickname:'',readStories:[]};
   s.dusts.push(star);startClock(s,star,now);
  }
  const soot=s.dusts.at(-1);for(const star of s.dusts.slice(1,4))star.metBy={uid:soot.uid,id:soot.id,nickname:''};
  [[22,28],[50,24],[78,30],[28,56],[72,56],[0,0],[50,50]].forEach(([x,y],i)=>{if(i!==5)s.roomPositions.dust[s.dusts[i].uid]={x,y};});
  return syncCollection(initGreetings(s));
 }
 if(scene.mode==='reunion'){
  const friend={uid:s.nextUid++,id:scene.entry,xp:6,stored:false,nickname:'',readStories:[]};
  s.dusts.push(friend);startClock(s,friend,now);
  d.metBy={uid:friend.uid,id:friend.id,nickname:''};
  s.roomPositions.dust[d.uid]={x:37,y:40};
  s.roomPositions.dust[friend.uid]={x:63,y:46};
  return syncCollection(initGreetings(s));
 }
 if(scene.mode==='lightPlay'){
  const friend={uid:s.nextUid++,id:scene.entry,xp:6,stored:false,nickname:'',readStories:[]};
  s.dusts.push(friend);startClock(s,friend,now);
  s.roomPositions.dust[d.uid]={x:44,y:35};
  s.roomPositions.dust[friend.uid]={x:56,y:42};
  return syncCollection(s);
 }
 if(scene.mode==='storagePair'||scene.mode==='storageLong'){
  s.roomLevel=10;d.readStories=[0];s.ownedFurniture=['rug'];s.decorations=['rug'];s.furnitureLevels={rug:1};
  if(scene.mode==='storageLong'){
   const pairs=new Map([[1,'soot'],[35,'soot'],[8,'pink'],[21,'pink'],[34,'puff'],[66,'puff'],[67,'pink']]);
   for(let i=1;i<=67;i++){
    const star={uid:s.nextUid++,id:pairs.get(i)||'violet',xp:pairs.has(i)?0:2,stored:true,nickname:'',readStories:[]};
    s.dusts.push(star);startClock(s,star,now);
   }
   return syncCollection(s);
  }
  for(const nickname of ['밤비','구름','달빛']){
   const star={uid:s.nextUid++,id:'soot',xp:0,stored:true,nickname,readStories:[]};
   s.dusts.push(star);startClock(s,star,now);
  }
  return syncCollection(s);
 }
 if(scene.mode==='skyPlanner'){
  s.roomLevel=10;const day=new Date(now+9*3600000).toISOString().slice(0,10);
  const candidate=skyPlan(s,day).find(x=>x.seoul&&x.option&&x.name!==sky(day)[0]);
  if(candidate){const story=editions.find(x=>x.id===candidate.id);s.nightSky={counts:{[candidate.name]:Math.max(0,constellationFigure(candidate.name)[1].length-1)},days:{}};for(let i=0;i<4;i++)creditReturn(s,'솔라',day,d.id,story.id);}
  return s;
 }
 if(scene.mode==='bondGrowth'||scene.mode==='bondDaily'){
  const id=personality(d.id).favorite.id;s.roomLevel=20;s.ownedFurniture=[id];s.decorations=[id];s.furnitureLevels={[id]:1};
  if(scene.mode==='bondDaily'){
   const past=Math.max(0,now-2*86400000);
   if(['firstGift','favoriteGift'].includes(scene.entry)){
    j.stock=[2,2,2];const material=preferredMaterial(d.id);
    if(!giveStarGift(s,d.uid,scene.entry==='favoriteGift'?material:(material+1)%3,past).ok)throw Error('invalid gift rehearsal');
   }else if(scene.entry==='placeMemory'){
    s.furnitureLevels[id]=3;observeLife(s,past);
   }else if(scene.entry==='friendMemory'){
    const friend={uid:s.nextUid++,id:d.id==='crumb'?'soot':'crumb',xp:4,stored:false,nickname:'',readStories:[]};
    s.dusts.push(friend);startClock(s,friend,now);syncCollection(s);
    s.roomPositions.dust[d.uid]={x:40,y:65};
    s.roomPositions.dust[friend.uid]={x:49,y:65};
    d.readStories=[0];observeLife(s,past);readAfterword(s,d.uid,'friend');
   }else if(scene.entry==='afterword'){
    d.readStories=[0];observeLife(s,past);readAfterword(s,d.uid,'favorite');
   }else if(scene.entry==='routeMemory'){
    d.readStories=[0];recordAfterwordReturn(s,d,aftermathFor(d).route,past);readAfterword(s,d.uid,'route');
   }else if(scene.entry==='completeMemory'){
    d.readStories=[0,1,2,3,4];observeLife(s,past);
   }
  }
  return s;
 }
 if(scene.mode==='denseRewards'){
  const room=sceneState(normalizeScene({mode:'denseLife'}),now);
  for(const star of room.dusts){star.goldAt=now-120000;star.sparkleDropDay=sparkleDay(now)-1;}
  dropDailySparkles(room,now);
  return room;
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
 return s;
}
