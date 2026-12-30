import {recipeHint} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {bundleQuote} from './economy-support.mjs?v=galaxy-stories-100-20261213';
import {DUSTS,STORIES} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {level,mergeCandidates,unlockedStories} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {roomResidents,isAway} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {galaxyStory,galaxyStoryProgress,galaxyStoryRead} from './galaxy-stories.mjs?v=galaxy-stories-100-20261213';
import {ROOM_CHAPTERS,ROOMS,hasHomeSpace,hasStorageSpace} from './rooms.mjs?v=galaxy-stories-100-20261213';
import {destinations,recipeQuantity,canVisit} from './star-trips.mjs?v=galaxy-stories-100-20261213';
import {completedSpecies,farewellStatus} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import {storagePair} from './storage-pair.mjs?v=galaxy-stories-100-20261213';
import {repeatStarCopy,repeatStarGoal} from './repeat-star.mjs?v=galaxy-stories-100-20261213';
import {THEMES,materialNeeds,suggestedStar} from './collection-book.mjs?v=galaxy-stories-100-20261213';
import {memoryProgress,ROOM_MEMORY} from './room-memory.mjs?v=galaxy-stories-100-20261213';
import {FAIRY_PRICE,FURNITURE} from './economy.mjs?v=galaxy-stories-100-20261213';
import {canUpgrade,furnitureLevel,upgradeCost} from './furniture.mjs?v=galaxy-stories-100-20261213';

const unread=d=>Array.from({length:unlockedStories(d)},(_,i)=>i).find(i=>!d.readStories.includes(i));
const goal=(action,title,description,cta,attr,progress)=>({action,title,description,cta,attr,progress});

// Use the same departure and design screens as Lumi. Reading the guide must not
// initialize an old journal, collect the trip or consume crafting materials.
function expeditionGoal(s,residents,t,copy,now){
 const j=s.starTrips,trip=j?.trip;
 const returning=s.adventures.find(a=>a.end<=now);
 const active=trip&&(trip.end??0)<=now?trip:returning||trip||s.adventures[0];
 if(active){
  const ready=(active.end??0)<=now;
  const star=s.dusts.find(d=>d.uid===active.uid);
  const name=star?.nickname||copy(DUSTS.find(d=>d.id===star?.id)?.name||'별');
  const place=active===trip&&destinations[Math.floor(trip.q/2)];
  const title=ready?t(name+' · 귀환 완료',name+' · Returned'):t(name+' · 탐험 중',name+' · Exploring');
  const destination=place&&!trip.skyTarget&&!trip.seoulObservation?copy(place.name)+' · ':'';
  const reward=place?destination+copy(place.material)+' ×1':'';
  const task=goal(ready?'return':'away',title,reward,
   ready?t('귀환 보상 보기','View return rewards'):t('루미의 수첩 보기','View Lumi’s journal'),
   ready?'data-open-adventure':'data-trip-tab="trip"');
  return {...task,traveler:active.uid,end:ready?null:active.end};
 }
 if(!j?.stock)return;
 const candidates=destinations.map((d,i)=>({d,i,stock:j.stock[i],known:j.blueprints?.[i]}))
  .filter(({i,known,stock})=>!j.crafted[i]&&(known||stock))
  .sort((a,b)=>Number(b.known&&b.stock>=recipeQuantity)-Number(a.known&&a.stock>=recipeQuantity)
   ||Number(b.known)-Number(a.known)||b.stock-a.stock);
 for(const {d,i,stock,known} of candidates){
  const craft=known&&stock>=recipeQuantity;
  if(!craft&&!residents.some(p=>canVisit(d,level(p.xp),DUSTS.find(x=>x.id===p.id).essence)))continue;
  const item=copy(d.furniture),place=copy(d.name),material=copy(d.material);
  const title=craft?t(item+' 제작하기','Craft '+item):known?t(item+' 재료 모으기','Gather materials for '+item):t(item+' 도안 찾기','Find the '+item+' design');
  const hint=known?material:t('도안 단서 · ','Design clue · ')+copy(d.quests[0]);
  const cta=craft?t('도감에서 제작 보기','View crafting in catalog'):t(place+' 탐험 준비','Plan an expedition to '+place);
  return goal(craft?'trip-craft':'trip-plan',title,hint,cta,craft?'data-trip-design="'+i+'"':'data-trip-plan="'+i+'"',
   known?[Math.min(stock,recipeQuantity),recipeQuantity]:undefined);
 }
}

// Candidate selection never spends currency, marks a chapter read or changes the catalog target.
export function growthGoals(s,base,t,copy,now=Date.now()){
 if(!s.adventureCount||!s.dusts.length)return [];
 const list=[];
 const add=g=>{if(g&&!list.some(item=>item.action===g.action))list.push(g);};
 const residents=roomResidents(s).sort((a,b)=>Number(b.uid===s.selectedUid)-Number(a.uid===s.selectedUid));
 const storage=()=>goal('storage',t('보관한 별 데려오기','Bring a star back'),t('보관함에서 함께할 별을 골라요.','Choose a star from storage.'),t('보관함 열기','Open storage'),'data-open-storage');
 const expedition=expeditionGoal(s,residents,t,copy,now);
 if(expedition?.action==='return')add(expedition);
 if(!residents.length){
  if(expedition?.traveler){
   expedition.chosen=s.dusts.some(d=>d.uid===expedition.traveler&&d.id===s.collectionBook.target);
   add(expedition);
  }
  if(s.dusts.some(d=>d.stored)&&hasHomeSpace(s))add(storage());
  return list;
 }
 if(!s.ownedFurniture.length||base.id==='story'||base.id==='birth')return [];
 const book=s.collectionBook;
 const selected=DUSTS.find(d=>d.id===book.target);
 const discovery=!s.pending&&hasHomeSpace(s)&&suggestedStar(s);
 const suggestion=discovery&&goal('discover',t(copy(discovery.name)+' 만나기','Meet '+copy(discovery.name)),
  copy(recipeHint(discovery.id,{preview:true})),
  t('별 단서 보기','View star clues'),'data-detail="'+discovery.id+'"');
 const storedPair=storagePair(s);
 const pairTask=storedPair&&goal('storage',t('보관함의 두 별','A pair in storage'),
  storedPair.stage==='offer'?t('함께 자랄 같은 종류의 별 두 마리가 있어요.','Two stars of the same kind can grow together.'):t('시작한 두 별의 성장을 이어가요.','Continue the pair’s growth.'),
  t('보관함에서 보기','View in storage'),'data-open-storage');
 if(storedPair&&storedPair.stage!=='offer')add(pairTask);
 // A later chapter may already have a reward even when earlier pages are unread.
 const chapters=ROOM_CHAPTERS.filter(c=>c.level<=s.roomLevel&&!s.roomGrowth.claimed.includes(c.level));
 const ready=chapters.find(c=>galaxyStoryRead(s,c.level));
 const chapter=ready||chapters[0];
 const chapterGoal=chapter&&{action:'room-chapter',chapter:chapter.level,attr:'data-room-story="'+chapter.level+'"'};
 if(ready)add(chapterGoal);
 function starTask(stars){
  const ready=stars.find(d=>farewellStatus(s,d)==='ready');
  const story=stars.find(d=>unread(d)!==undefined);
  const pair=stars.find(d=>mergeCandidates(s,d.uid).length);
  const d=ready||story||pair;
  if(!d)return;
  const name=copy(DUSTS.find(info=>info.id===d.id).name);
  if(ready)return goal('farewell',t(name+'의 마지막 관측',name+' · Final observation'),t('별 상세에서 배웅 조건을 확인해요.','Review the farewell in star details.'),t('별 상세보기','View star'),'data-detail="'+d.id+'" data-detail-uid="'+d.uid+'"');
  if(story){
   const nextIndex=unread(d),chapters=STORIES[d.id];
   return {...goal('read',t(name+'의 새 이야기',name+' · New story'),copy(chapters[nextIndex].title),
    t('이야기 읽기','Read story'),'data-chapter="'+d.uid+':'+nextIndex+'"',[d.readStories.length,chapters.length]),readIndices:d.readStories,nextIndex};
  }
  return goal('pair',t(name+' 두 마리 합치기','Merge two '+name+' stars'),t('합치기 전에 남길 별을 확인해요.','Choose which star to keep before merging.'),t('합칠 두 별 확인하기','Review the pair'),'data-open-merge="'+d.uid+'"');
 }
 if(selected){
  const name=copy(selected.name);
  const matches=s.dusts.filter(d=>d.id===selected.id);
  let task=starTask(residents.filter(d=>d.id===selected.id));
  if(!task&&matches.some(d=>d.stored))task=goal('storage',t(name+' 만나기','Find '+name),hasHomeSpace(s)?t('보관함에서 꺼낼 수 있어요.','Bring this star back from storage.'):t('다른 별을 먼저 보관해 자리를 만들어요.','Store another star to free a spot.'),t('보관함 열기','Open storage'),'data-open-storage');
  const away=matches.find(d=>isAway(s,d.uid));
  if(!task&&away){
   if(s.deskRun?.uid===away.uid)task=goal('survey',t(name+' · 직접 탐사',name+' · Field survey'),'',t('탐사 이어가기','Resume field survey'),'data-open-survey');
   else if(expedition?.traveler===away.uid)expedition.chosen=true;
   else if(expedition?.action==='away')task=goal('away',t(name+' · 탐험 중',name+' · Exploring'),'',t('소식 보기','Check progress'),'data-trip-tab="trip"');
  }
  // The pin survives discovery. Only offer a new partner after checking existing copies.
  const growing=matches.find(d=>d.xp<10&&!d.stored);
  if(!task&&!away&&growing&&!s.pending&&!completedSpecies(s,selected.id)){
   const {title}=repeatStarCopy(selected.id,t,copy);
   const next=level(growing.xp)+1;
   task=hasHomeSpace(s)
    ?{...goal('repeat',title,t('합치면 Lv.'+next+' 이야기가 열려요.','Merge to unlock the Lv.'+next+' story.'),t('조합 재료 놓기','Place materials'),'data-recipe="'+selected.id+'"'),needs:materialNeeds(s,selected.id)}
    :goal('storage',title,t('다른 별을 보관해 자리를 만들어요.','Store another star to make room.'),t('보관함 열기','Open storage'),'data-open-storage');
  }
  if(!task&&!away&&!s.pending&&(!book.discovered.includes(selected.id)||(!discovery&&completedSpecies(s,selected.id)))){
   const complete=completedSpecies(s,selected.id);
   const needs=materialNeeds(s,selected.id);
   const have=needs.filter(n=>!n.missing).length;
   // 은하계만 찼으면 새 별은 보관함으로 간다. 둘 다 찼을 때만 자리를 먼저 비우라고 한다.
   const full=!hasHomeSpace(s)&&!hasStorageSpace(s),known=book.discovered.includes(selected.id),clueOnly=full&&!known;
   task=goal('clue',complete?t(name+'의 기록',name+' · Memories'):t(name+' 만나기','Meet '+name),
    complete?t('함께한 기록을 펼쳐 봐요.','Revisit your memories.'):full?t('은하계와 보관함이 가득 찼어요. 자리를 먼저 준비해요.','Your galaxy and storage are full. Make room first.'):!hasHomeSpace(s)?t('새 별은 보관함에서 지내요.','Your new star will stay in storage.'):have===needs.length?t('조합에 필요한 재료가 모두 있어요.','All ingredients are ready.'):t('부족한 재료를 확인하고 채워요.','See what is missing and fill it.'),
    complete?t('기록 보기','View memories'):clueOnly?t('별 단서 보기','View star clues'):t(name+' 만나러 가기','Go meet '+name),
    complete?'data-final-archive="'+selected.id+'"':clueOnly?'data-detail="'+selected.id+'"':'data-recipe="'+selected.id+'"');
   if(!complete)Object.assign(task,{needs,full,storeNew:!hasHomeSpace(s)&&!full});
  }
  if(task?.needs&&!task.full&&task.needs.some(n=>n.missing)){
   const quote=bundleQuote(s,selected,now);
   if(quote){
    task.cta=t('조합 재료 보기','View mix materials');
    task.materialHint=quote.total>s.sparkles
     ?t('별을 쓰다듬어 반짝이 '+(quote.total-s.sparkles)+'개를 더 모아요.','Pet a star to collect '+(quote.total-s.sparkles)+' more sparkles.')
     :quote.total?t('재료 구매 비용 · 반짝이 '+quote.total+'개','Materials · '+quote.total+' sparkles'):t('모아 할인으로 무료','Free with Moa’s discount');
   }
  }
  if(task)add({...task,chosen:true});
 }
 if(expedition?.action==='trip-craft'||expedition?.chosen)add(expedition);
 const hasChosen=list.some(g=>g.chosen);
 if(chapter&&!ready)add(chapterGoal);
 const progress=!chapter&&galaxyStoryProgress(s);
 const newest=progress&&progress.firstUnread===s.roomLevel&&s.roomLevel>1;
 // Keep the last discovery and its theme prize together, with just one action.
 let lastMember;
 for(const theme of THEMES){
  if(book.claimed.includes(theme.id))continue;
  const missing=theme.members.filter(id=>!book.discovered.includes(id));
  const total=theme.members.length;
  if(!missing.length){
   add({...goal('theme-ready',copy(theme.name),'',t('테마 보기','View theme'),'data-open-theme="'+theme.id+'"',[total,total]),theme});
  }else if(missing.length===1&&!s.pending){
   const id=missing[0],name=copy(DUSTS.find(d=>d.id===id).name);
   const pinned=list.find(g=>g.chosen&&g.action==='clue'&&selected.id===id);
   if(pinned)pinned.finishes??=theme;
   else if(!lastMember)lastMember={...goal('theme',copy(theme.name),t('마지막 별 · '+name,'Last star · '+name),
    t('별 단서 보기','View star clues'),'data-detail="'+id+'"',[total-1,total]),theme};
  }
 }
 const otherStar=suggestion&&suggestion.attr!==lastMember?.attr?suggestion:null;
 if(!hasChosen&&!newest)add(otherStar);
 add(lastMember);
 const next=ROOMS[s.roomLevel];
 const expansion=next&&{id:'room',action:'room',title:t('은하계 Lv.'+next.level+' 확장','Expand to galaxy Lv.'+next.level),currency:'choice',cta:t('확장 비용 보기','View expansion cost'),attr:'data-quest-guide="progress"'};
 if(s.roomLevel===1||!hasHomeSpace(s))add(expansion);
 if(!chapter){
  const {firstUnread,read,unlocked}=progress;
  if(firstUnread){
   const story=galaxyStory(firstUnread);
   const title=story.enTitle?t(story.title,story.enTitle):copy(story.title);
   add(goal('galaxy-story','Lv.'+firstUnread+' · '+title,'',t('이야기 읽기','Read story'),
    'data-room-story="'+firstUnread+'"',[read,unlocked]));
  }
 }
 add(expedition);
 if(s.roomLevel>=2&&!s.fairyOwned&&s.sparkles>=FAIRY_PRICE){
  add(goal('shop',t('모아 만나기','Meet Moa'),
   t('반짝이 '+FAIRY_PRICE+'개로 골드 모두 받기를 열어요.','Unlock gold collection for '+FAIRY_PRICE+' sparkles.'),
   t('작은 상점으로','Open shop'),'data-page="shop"'));
 }
 // memoryProgress synchronizes unlocks. Keep that write local to the projection.
 const memory=memoryProgress({...s,roomMemory:structuredClone(s.roomMemory)});
 if(!memory.complete&&memory.canRead)add(goal('memory',t('작은 쉼터의 기억','Shelter memories'),t('다음 이야기 · '+ROOM_MEMORY[memory.next].title,'Next chapter · '+copy(ROOM_MEMORY[memory.next].title)),t('이야기 읽기','Read story'),'data-memory-chapter="'+(memory.next+1)+'"',[memory.read,ROOM_MEMORY.length]));
 if(!memory.complete&&!s.roomMemory.unlocked.includes(2)&&!Object.values(s.furnitureLevels).some(l=>l>=2)){
  const f=FURNITURE.find(f=>canUpgrade(s,furnitureLevel(s,f.id))&&upgradeCost(s,f.id)<=s.gold);
  if(f){
   const name=copy(f.name),cost=upgradeCost(s,f.id);
   add({...goal('upgrade',t(name+' Lv.2 강화하기','Upgrade '+name+' to Lv.2'),t('골드 '+cost+'개로 쉼터의 기억 조각을 열어요.','Unlock a shelter memory piece for '+cost+' gold.'),t('강화 효과 보기','Preview upgrade'),'data-nari-upgrade="'+f.id+'"'),item:f.id,price:cost});
  }
 }
 if(!storedPair||storedPair.stage==='offer')add(starTask(residents));
 add(pairTask);
 if(base.id==='fairy')add(base);
 const repeat=repeatStarGoal(s,t,copy);
 if(repeat)add(goal('repeat',repeat.title,repeat.label,repeat.cta,repeat.attr));
 if(!hasHomeSpace(s)&&!repeat?.full)add(goal('storage',t('별 자리 만들기','Make room for a star'),t('은하계 별 찾기에서 쉴 별을 골라요.','Find a galaxy star to move into storage.'),t('보관함 열기','Open storage'),'data-open-storage'));
 add(expansion);
 // When a target is active, place the suggestion after the other available goals.
 if(hasChosen||newest)add(otherStar);
 if(base.id==='collection'&&!selected&&!discovery)add(base);
 return list;
}
