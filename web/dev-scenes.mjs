import {creditReturn,editions,markChapterRead} from './monthly-sky.mjs?v=public-growth35-20261215';
import {today} from './constellation.mjs?v=public-growth35-20261215';
import {createState, getDust, storeDust} from './dust-engine.mjs?v=public-growth35-20261215';
import {syncCollection} from './collection-book.mjs?v=public-growth35-20261215';
import {startClock} from './economy.mjs?v=public-growth35-20261215';
import {keepPostcard, personality, observeLife} from './dust-life.mjs?v=public-growth35-20261215';
import {FURNITURE} from './economy.mjs?v=public-growth35-20261215';
import {depart,journal} from './star-trips.mjs?v=public-growth35-20261215';
import {AFTERWORD_KINDS, AFTERWORD_LABELS, afterwordScene} from './story-aftermath.mjs?v=public-growth35-20261215';
import {completeObservation} from './star-lifecycle.mjs?v=public-growth35-20261215';
import {readableRecords} from './star-records.mjs?v=public-growth35-20261215';
import {STORIES} from './dust-data.mjs?v=public-growth35-20261215';
import {firstGreeting} from './dust-character.mjs?v=public-growth35-20261215';
import {readRoomMemory} from './room-memory.mjs?v=public-growth35-20261215';

export const sceneNames = {
  moaGestures:'모아 · 몸짓 8종',
  lumiGestures:'루미 · 몸짓 8종',
  nariGestures:'나리 · 몸짓 8종',
  shelterStart:'튜토리얼 · 처음', shelterReady:'튜토리얼 · 마지막 기억 직전', zones:'은하계 공간 · Lv.20', guest:'오늘의 손님 · Lv.30', books:'이야기 책장 · 20권', album:'엽서', friends:'두 별의 첫 만남', studio:'꾸미기 상점 · Lv.10', skyEnd:'마지막 성장 지도 · Lv.100',
  farewellReady: '개별 배웅 직전', companions: '성장 완료 관측 이후 남은 별', expansion: '은하계 확장 결제', ornaments: '설치물 장식 제작', empty: '보유 별 0마리', stored: '모두 보관 중', detail: '별 상세',
  farewell: '마지막 관측 · 배웅 직전', story: '이야기 미리보기', merge: '합치기 직전',
  newCard: '첫 엽서 귀환', repeatCard: '이미 받은 엽서 귀환'
};
export function storyEntries(id) {
  return [
    {id:'greeting', name:'첫인사'},
    ...STORIES[id].map((s,i) => ({id:String(i), name:(i+1)+'화 · '+s.title})),
    ...AFTERWORD_KINDS.map(kind => ({id:kind, name:'후일담 · '+AFTERWORD_LABELS[kind]}))
  ];
}
export function normalizeScene(input) {
  if (!input || !Object.hasOwn(sceneNames, input.mode)) return null;
  const star = getDust(input.star) ? input.star : 'lemon';
  const rank = Math.max(1,Math.min(input.mode === 'merge' ? 5 : 6,parseInt(input.rank,10) || 1));
  const entry = storyEntries(star).some(e=>e.id===input.entry) ? input.entry : 'greeting';
  return {mode:input.mode,star,rank,entry};
}
export function sceneLabel(scene) {
  if (!scene) return '장면 선택';
  const name = getDust(scene.star).name;
  switch (scene.mode) {
    case 'farewell': return name+' · '+sceneNames.farewell;
    case 'detail': case 'merge': return name+' Lv.'+scene.rank+' · '+sceneNames[scene.mode];
    case 'story': return name+' · '+storyEntries(scene.star).find(e=>e.id===scene.entry).name;
    case 'newCard': case 'repeatCard': return name+' · '+sceneNames[scene.mode];
    default: return sceneNames[scene.mode];
  }
}
export function sceneState(scene, now=Date.now()) {
  const s = createState(now);
  // Rehearsal-only synthetic saves. Use the real reader for every pre-read
  // chapter, leaving the final reward unclaimed for UI QA.
  if(['moaGestures','lumiGestures','nariGestures'].includes(scene.mode)){
    s.roomLevel=30;s.fairyOwned=true;s.dusts[0].xp=4;
    startClock(s,s.dusts[0],now);
    return s;
  }
  if(scene.mode==='shelterStart')return s;
  if(scene.mode==='shelterReady'){
    s.roomLevel=3;
    s.dusts[0].xp=2;
    s.ownedFurniture=['rug'];
    s.furnitureLevels.rug=2;
    s.decorations=['rug'];
    s.adventureCount=1;
    for(let i=0;i<4;i++)if(!readRoomMemory(s,i).ok)throw Error('invalid shelter rehearsal');
    return s;
  }
  s.dusts = [];
  s.nextUid = 1;
  s.selectedUid = null;
  s.collectionBook.discovered = [];
  if (scene.mode === 'empty') return s;
  function addStar(rank,id=scene.star) {
    const d = {id,uid:s.nextUid++,xp:(rank-1)*2,stored:false,nickname:'',readStories:[]};
    startClock(s,d,now);
    s.dusts.push(d);
    syncCollection(s);
    return d;
  }
  if(scene.mode==='books'){
    s.roomLevel=25;
    s.adventureCount=5;
    const star=addStar(5,'crumb');
    star.readStories=[0,1,2];
    s.selectedUid=star.uid;
    for(const [i,id] of ['soot','pink','violet','puff'].entries())addStar(i+2,id).stored=true;
    s.readingDesk={latest:'star-crumb',marks:{'star-crumb':{chapter:2}}};
    s.ownedFurniture=['rug','lamp'];
    Object.assign(s.furnitureLevels,{rug:2,lamp:3});
    journal(s).counts[0]=1;
    const day=today(now);
    for(const e of editions.slice(0,10)){
      for(let i=0;i<3;i++)creditReturn(s,'솔라',day,'crumb',e.id);
      for(let i=0;i<2;i++)markChapterRead(s,e,i,day);
    }
    return s;
  }
  const d = addStar(scene.mode === 'farewell' ? 6 : scene.rank);
  if (scene.mode === 'farewell') d.readStories = STORIES[d.id].map((_,i)=>i);
  s.selectedUid = d.uid;
  if (scene.mode === 'companions' || scene.mode === 'farewellReady') {
    d.xp = 10;
    d.readStories = [0,1,2,3,4];
    const friend = addStar(5);
    friend.xp = 9;
    friend.carePoints = 2;
    friend.readStories = [0,1,2,3];
    if (scene.mode === 'farewellReady') {
      friend.xp = 10;
      friend.carePoints = 0;
      friend.readStories.push(4);
    }
    completeObservation(s, d.uid, readableRecords(s,d), now);
    s.selectedUid = friend.uid;
  }
  if(scene.mode==='friends'||scene.mode==='album'){
    const other=addStar(2,d.id==='crumb'?'soot':'crumb');
    s.roomPositions.dust[d.uid]={x:45,y:50};
    s.roomPositions.dust[other.uid]={x:55,y:50};
    if(scene.mode==='album'){
      d.xp=4;d.readStories=[0,1];
      keepPostcard(s,d,'bookshelf',now);
    }
    observeLife(s,now);
  }
  if(scene.mode==='zones'){
    s.gold=200000;
    s.roomLevel=20;
    for(const id of ['crumb','pink','violet','puff','soot'])addStar(2,id);
    s.ownedFurniture=['rug','plant','lamp'];
    s.decorations=[...s.ownedFurniture];
    s.furnitureLevels={rug:1,plant:1,lamp:1};
  }
  if(scene.mode==='guest'){
    s.roomLevel=30;
    s.ownedFurniture=['rug','bookshelf','lamp','cushion','windchime'];
    s.furnitureLevels=Object.fromEntries(s.ownedFurniture.map(id=>[id,1]));
    s.decorations=[...s.ownedFurniture];
  }
  if(scene.mode==='skyEnd')for(const id of ['crumb','pink','violet','puff','soot'])addStar(2,id);
  if(['studio','skyEnd'].includes(scene.mode)){
    s.roomLevel=scene.mode==='studio'?10:100;
    s.gold=200000;
  }
  if (scene.mode === 'expansion') {
    s.gold = 900;
    s.sparkles = 220;
  }
  if (scene.mode === 'ornaments') {
    s.ownedFurniture=FURNITURE.map(f=>f.id);
    s.furnitureLevels=Object.fromEntries(FURNITURE.map(f=>[f.id,f.id==='rug'?1:2]));
    s.decorations=['rug','plant'];
    const j=journal(s);
    j.crafted.fill(true);
    j.placed[0]=true;
    j.levels.fill(2);
    j.stock=[16,9,6];
    s.gold=Math.max(1000,s.gold);
  }
  if (scene.mode === 'stored') storeDust(s,d.uid,now);
  if (scene.mode === 'merge') {
    d.readStories = Array.from({length:scene.rank-1},(_,i)=>i);
    addStar(1);
  }
  if (scene.mode === 'newCard' || scene.mode === 'repeatCard') {
    const route = 'bookshelf';
    if (scene.mode === 'repeatCard') keepPostcard(s,d,route,now-60000);
    depart(s,d,scene.rank,getDust(d.id).essence,()=>0,now-120000);
    s.starTrips.trip.postcardStop = route;
  }
  return s;
}
// This reader only consumes the manuscript. It never invokes a gameplay reward or read action.
export function sceneStory(scene) {
  const star = getDust(scene.star);
  if (scene.entry === 'greeting') return {title:'안녕, '+star.name+'!',greeting:firstGreeting(star)};
  if (AFTERWORD_KINDS.includes(scene.entry)) {
    const otherId = star.id==='crumb' ? 'soot' : 'crumb';
    return afterwordScene(star,{kind:scene.entry,otherId},personality(star.id).favorite);
  }
  return STORIES[star.id][Number(scene.entry)];
}
