import {creditReturn,editions,markChapterRead} from './monthly-sky.mjs?v=galaxy-stories-100-20261213';
import {today} from './constellation.mjs?v=galaxy-stories-100-20261213';
import {createState, getDust, storeDust} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {syncCollection} from './collection-book.mjs?v=galaxy-stories-100-20261213';
import {startClock} from './economy.mjs?v=galaxy-stories-100-20261213';
import {keepPostcard, personality, observeLife} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {FURNITURE} from './economy.mjs?v=galaxy-stories-100-20261213';
import {depart,journal} from './star-trips.mjs?v=galaxy-stories-100-20261213';
import {AFTERWORD_KINDS, AFTERWORD_LABELS, afterwordScene} from './story-aftermath.mjs?v=galaxy-stories-100-20261213';
import {completeObservation} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import {readableRecords} from './star-records.mjs?v=galaxy-stories-100-20261213';
import {STORIES} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {firstGreeting} from './dust-character.mjs?v=galaxy-stories-100-20261213';
import {ROOMS, MAX_ROOM_LEVEL, ROOM_CHAPTERS, roomCapacity} from './rooms.mjs?v=galaxy-stories-100-20261213';
import {zoneCount} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {furnitureLimit} from './furniture-space.mjs?v=galaxy-stories-100-20261213';
import {claimFurnitureQuest, unlockGalaxy} from './furniture-quests.mjs?v=galaxy-stories-100-20261213';
import {styleLevel} from './galaxy-looks.mjs?v=galaxy-stories-100-20261213';
import {guestLevel} from './guest-memories.mjs?v=galaxy-stories-100-20261213';
import {skyLevel} from './personal-sky.mjs?v=galaxy-stories-100-20261213';
import {readRoomMemory} from './room-memory.mjs?v=galaxy-stories-100-20261213';
import {escapeText as esc} from './story-text.mjs?v=galaxy-stories-100-20261213';

export const sceneNames = {
  moaGestures:'모아 · 몸짓 8종',
  lumiGestures:'루미 · 몸짓 8종',
  nariGestures:'나리 · 몸짓 8종',
  shelterStart:'튜토리얼 · 처음', shelterReady:'튜토리얼 · 마지막 기억 직전', galaxy:'은하계 레벨 비교', zones:'은하계 공간 · Lv.20', guest:'오늘의 손님 · Lv.30', books:'이야기 책장 · 20권', album:'엽서', friends:'두 별의 첫 만남', studio:'꾸미기 상점 · Lv.10', skyEnd:'마지막 성장 지도 · Lv.100',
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
  if (input.mode === 'galaxy') {
    return {mode:input.mode,star:'crumb',rank:2,entry:'greeting',
      beforeLevel:galaxyLevel(input.beforeLevel,1),
      afterLevel:galaxyLevel(input.afterLevel,10),
      view:input.view === 'before' ? 'before' : 'after'};
  }
  return {mode:input.mode,star,rank,entry};
}
// DEV comparison uses the same level range and rules as a new normal galaxy.
function galaxyLevel(value,fallback=1){
  const n=typeof value==='number'||typeof value==='string'&&/^-?\d+$/.test(value.trim())?Number(value):NaN;
  return Number.isInteger(n)
    ? Math.max(1,Math.min(MAX_ROOM_LEVEL,n)) : fallback;
}
export const galaxySceneLevel=scene=>scene.view==='before'?scene.beforeLevel:scene.afterLevel;
export function galaxyPreview(value){
  const room=ROOMS[galaxyLevel(value)-1], level=room.level;
  return {...room,zones:zoneCount(level),furniture:furnitureLimit(level),
    chapters:level,
    unlockedFurnitureQuests:FURNITURE.filter(f=>unlockGalaxy[f.id]<=level).length,
    studio:level>=styleLevel,guest:level>=guestLevel,personalSky:level>=skyLevel};
}
export function galaxyCompareTable(beforeLevel,afterLevel,t,translate){
 const a=galaxyPreview(beforeLevel),b=galaxyPreview(afterLevel);
 const status=v=>v?t('해금','Unlocked'):t('잠김','Locked');
 const rows=[
  [t('기본 테마','Base theme'),translate(a.name),translate(b.name)],
  [t('공간','Zones'),a.zones,b.zones],
  [t('별 자리','Star slots'),a.capacity,b.capacity],
  [t('설치물 자리','Furniture slots'),a.furniture,b.furniture],
  [t('보관함','Storage'),a.storage,b.storage],
  [t('골드 보너스','Gold bonus'),'+'+a.bonus+'%','+'+b.bonus+'%'],
  [t('성장 이야기','Growth stories'),a.chapters,b.chapters],
  [t('설치물 임무 해금','Furniture quests unlocked'),a.unlockedFurnitureQuests,b.unlockedFurnitureQuests],
  [t('별빛 공방','Starlight Studio'),status(a.studio),status(b.studio)],
  [t('오늘의 손님','Daily guest'),status(a.guest),status(b.guest)],
  [t('나만의 별자리','Personal constellation'),status(a.personalSky),status(b.personalSky)]
 ];
 return `<section class="dev-galaxy-comparison" data-card-surface="group" data-card-layout="related">
  <table class="growth-levels" aria-label="${t('은하계 레벨 비교','Galaxy level comparison')}"><thead><tr><th scope="col">${t('성장 항목','Growth')}</th><th scope="col">Lv.${a.level}</th><th scope="col">Lv.${b.level}</th></tr></thead><tbody>${rows.map(([label,x,y])=>`<tr data-changed="${x!==y}"><th scope="row">${esc(label)}</th><td>${esc(String(x))}</td><td>${esc(String(y))}</td></tr>`).join('')}</tbody></table>
  <p data-card-part="description">${t('별·설치물 자리는 공간 전체가 공유해요. 해금 이후에도 획득 임무와 보상 수령은 별도예요.','All zones share slots. Quests and reward claims are still required after unlocking.')}</p>
 </section>`;
}
export function sceneLabel(scene) {
  if (!scene) return '장면 선택';
  const name = getDust(scene.star).name;
  switch (scene.mode) {
    case 'galaxy': return sceneNames.galaxy+' · Lv.'+galaxySceneLevel(scene);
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
  if(scene.mode==='galaxy'){
    // Fresh synthetic data, not a copy of any player save. Keep examples consistent
    // at every level (only truncate at the real capacity). Never grant chapter rewards.
    s.roomLevel=galaxySceneLevel(scene);
    s.gold=200000;
    for(const id of ['crumb','pink','violet','puff','soot','lemon'].slice(0,roomCapacity(s))){
      const sample=addStar(2,id);
      sample.readStories=[0];
    }
    s.selectedUid=s.dusts[0].uid;
    // Only real, satisfied acquisition quests may yield sample furniture.
    // Their normal placement routine observes the global furniture-slot limit.
    for(const f of FURNITURE)claimFurnitureQuest(s,f.id,now);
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
    j.blueprints.fill(true);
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
