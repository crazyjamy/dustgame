import {recipeHint} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {bundleQuote} from './economy-support.mjs?v=galaxy-stories-100-20261213';
import {DUSTS,STORIES} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {level,mergeCandidates,unlockedStories} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {roomResidents,isAway} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {galaxyStory,galaxyStoryProgress,galaxyStoryRead} from './galaxy-stories.mjs?v=galaxy-stories-100-20261213';
import {ROOM_CHAPTERS,ROOMS,hasHomeSpace,hasStorageSpace} from './rooms.mjs?v=galaxy-stories-100-20261213';
import {destinations,recipeQuantity,canVisit,tripUpgradePrice} from './star-trips.mjs?v=galaxy-stories-100-20261213';
import {completedSpecies,farewellStatus} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import {storagePair} from './storage-pair.mjs?v=galaxy-stories-100-20261213';
import {collectionGrowthGoal} from './progression.mjs?v=galaxy-stories-100-20261213';
import {repeatStarCopy,repeatStarGoal} from './repeat-star.mjs?v=galaxy-stories-100-20261213';
import {THEMES,materialNeeds,suggestedStar} from './collection-book.mjs?v=galaxy-stories-100-20261213';
import {memoryProgress,ROOM_MEMORY} from './room-memory.mjs?v=galaxy-stories-100-20261213';
import {FAIRY_PRICE,FURNITURE} from './economy.mjs?v=galaxy-stories-100-20261213';
import {furnitureQuest} from './furniture-quests.mjs?v=galaxy-stories-100-20261213';
import {furnitureLimit,placedCount,hasFurnitureSpace} from './furniture-space.mjs?v=galaxy-stories-100-20261213';
import {canUpgrade,furnitureLevel,upgradeCost,furnitureEffect} from './furniture.mjs?v=galaxy-stories-100-20261213';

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

// Only functional furnishings consume slots. A guide button opens the shelf;
// placement and spending still require a separate action there.
function furnitureGoals(s,t,copy,add){
 const j=s.starTrips;
 const owned=s.ownedFurniture.map(id=>{
  const f=FURNITURE.find(f=>f.id===id);
  return {id,art:id,name:copy(f.name),lv:furnitureLevel(s,id),placed:s.decorations.includes(id),price:upgradeCost(s,id)};
 });
 destinations.forEach((d,i)=>{
  if(!j?.crafted?.[i])return;
  const lv=j.levels?.[i]||1;
  owned.push({id:'trip-'+i,art:d.art,name:copy(d.furniture),lv,placed:!!j.placed?.[i],price:tripUpgradePrice(lv),place:copy(d.name)});
 });
 const stored=owned.filter(f=>!f.placed);
 if(stored.length){
  const item=stored.at(-1),free=hasFurnitureSpace(s);
  const title=free?t(item.name+' 배치하기','Place '+item.name):t('보관 중인 설치물 '+stored.length+'개',stored.length+' in storage');
  const needed=placedCount(s)-furnitureLimit(s.roomLevel)+1;
  const hint=free?t('보관 중인 설치물을 은하계에 놓을 수 있어요.','You can place this stored item in your galaxy.')
   :t('지금 놓인 설치물 '+needed+'개를 보관하면 자리가 생겨요.','Store '+needed+' placed '+(needed===1?'item':'items')+' to free a slot.');
  add(goal('placement',title,hint,free?t('보관함에서 보기','View in storage'):t('배치한 설치물 보기','View placed furniture'),
   'data-nari-place="'+(free?item.id:'placed')+'"',[placedCount(s),furnitureLimit(s.roomLevel)]));
 }else{
  // Claimable items already have a button in the rewards disclosure.
  const quests=FURNITURE.map(f=>furnitureQuest(s,f.id));
  if(!quests.some(q=>q.ready)){
   const next=quests.filter(q=>q.progress).sort((a,b)=>(a.progress[1]-a.progress[0])-(b.progress[1]-b.progress[0]))[0];
   if(next)add(goal('furniture-goal',copy(next.f.name),copy(next.condition),t('획득 조건 보기','View requirements'),
    'data-quest-guide="furniture:'+next.f.id+'"',next.progress));
  }
 }
 const shelter=!s.roomMemory.unlocked.includes(2)&&!Object.values(s.furnitureLevels).some(l=>l>=2);
 const eligible=owned.filter(f=>canUpgrade(s,f.lv)&&f.price<=s.gold);
 const first=shelter&&(eligible.find(f=>!f.place&&f.placed)||eligible.find(f=>!f.place));
 const target=first||eligible.filter(f=>f.placed).sort((a,b)=>a.price-b.price)[0];
 if(!target)return;
 const {id,art,name,lv,price,place}=target;
 let benefit;
 if(first)benefit=t('쉼터의 기억 조각을 얻어요','Unlock a shelter memory piece');
 else if(place)benefit=t(place+' 탐험 골드 +'+lv,place+' · +'+lv+' gold per expedition');
 else{
  const next=furnitureEffect({...s,furnitureLevels:{...s.furnitureLevels,[id]:lv+1}},id);
  benefit=next===furnitureEffect(s,id)?t('새 이야기 열림 · 효과 동일','New story · Same effect'):copy(next);
 }
 add({...goal('upgrade',t(name+' Lv.'+(lv+1)+' 강화하기','Upgrade '+name+' to Lv.'+(lv+1)),'',
  t('강화 효과 보기','Preview upgrade'),'data-nari-upgrade="'+id+'"'),item:art,lv,price,benefit,shelterUpgrade:!!first});
}

// Respect the catalog order unless the suggested recipe is out of reach.
// An alternative must use only materials already owned, including its full essence cost.
function discoveryOption(s,now){
 if(s.pending||!hasHomeSpace(s))return {};
 const first=suggestedStar(s);
 if(!first)return {};
 const quote=bundleQuote(s,first,now);
 if(!quote||quote.total<=s.sparkles)return {star:first};
 const ready=DUSTS.find(d=>d.id!==s.collectionBook.target&&!s.collectionBook.discovered.includes(d.id)&&
  !completedSpecies(s,d.id)&&materialNeeds(s,d.id).every(n=>!n.missing));
 return ready?{star:ready,available:true}:{star:first,blocked:true};
}

function galaxyMilestone(s,t){
 if(s.roomLevel!==ROOMS.length||!DUSTS.every(d=>completedSpecies(s,d.id))||
  !ROOM_CHAPTERS.every(c=>s.roomGrowth.claimed.includes(c.level))||galaxyStoryProgress(s).unread)return;
 return goal('galaxy-complete',t('별들의 성장 기록','Your stars’ journey'),
  t('별 '+DUSTS.length+'종의 마지막 관측과 은하계 이야기 '+ROOMS.length+'편을 모두 기록했어요.',
    'You recorded all '+DUSTS.length+' final observations and read all '+ROOMS.length+' galaxy stories.'),
  t('추억 앨범 보기','Open memory album'),'data-postcards="stories"');
}

// Candidate selection never spends currency, marks a chapter read or changes the catalog target.
export function growthGoals(s,base,t,copy,now=Date.now()){
 const milestone=galaxyMilestone(s,t);
 if(!s.dusts.length)return milestone?[milestone,base]:[];
 if(!s.adventureCount)return [];
 const list=[];
 const add=g=>{
  if(!g)return;
  const index=list.findIndex(item=>item.action===g.action);
  if(index<0)list.push(g);
  else if(g.chosen)list[index]=g;
 };
 const residents=roomResidents(s).sort((a,b)=>Number(b.uid===s.selectedUid)-Number(a.uid===s.selectedUid));
 const storage=()=>goal('storage',t('보관한 별 데려오기','Bring a star back'),t('보관함에서 함께할 별을 골라요.','Choose a star from storage.'),t('보관함 열기','Open storage'),'data-open-storage');
 const expedition=expeditionGoal(s,residents,t,copy,now);
 if(expedition?.action==='return')add(expedition);
 // A later chapter may already have a reward even when earlier pages are unread.
 const chapters=ROOM_CHAPTERS.filter(c=>c.level<=s.roomLevel&&!s.roomGrowth.claimed.includes(c.level));
 const ready=chapters.find(c=>galaxyStoryRead(s,c.level));
 const chapter=ready||chapters[0];
 const chapterGoal=chapter&&{action:'room-chapter',chapter:chapter.level,attr:'data-room-story="'+chapter.level+'"'};
 const progress=!chapter&&galaxyStoryProgress(s);
 function addUnreadStory(){
  if(!progress)return;
  const {firstUnread,read,unlocked}=progress;
  if(firstUnread){
   const story=galaxyStory(firstUnread);
   const title=story.enTitle?t(story.title,story.enTitle):copy(story.title);
   add(goal('galaxy-story','Lv.'+firstUnread+' · '+title,'',t('이야기 읽기','Read story'),
    'data-room-story="'+firstUnread+'"',[read,unlocked]));
  }
 }
 if(!residents.length){
  if(expedition?.traveler){
   expedition.chosen=s.dusts.some(d=>d.uid===expedition.traveler&&d.id===s.collectionBook.target);
   add(expedition);
  }
  if(s.dusts.some(d=>d.stored)&&hasHomeSpace(s))add(storage());
  // A trip or a stored star should not lock the galaxy archive.
  if(s.ownedFurniture.length){
   add(chapterGoal);
   addUnreadStory();
   add(milestone);
  }
  return list;
 }
 if(!s.ownedFurniture.length||base.id==='story'||base.id==='birth')return [];
 const book=s.collectionBook;
 const selected=DUSTS.find(d=>d.id===book.target);
 const {star:discovery,available,blocked}=discoveryOption(s,now);
 const suggestion=discovery&&goal('discover',t(copy(discovery.name)+' 만나기','Meet '+copy(discovery.name)),
  available?t('지금 가진 재료로 만날 수 있어요.','You have all the materials for this star.'):copy(recipeHint(discovery.id,{preview:true})),
  t('별 단서 보기','View star clues'),'data-detail="'+discovery.id+'"');
 const storedPair=storagePair(s);
 const pairTask=storedPair&&goal('storage',t('보관함의 두 별','A pair in storage'),
  storedPair.stage==='offer'?t('함께 자랄 같은 종류의 별 두 마리가 있어요.','Two stars of the same kind can grow together.'):t('시작한 두 별의 성장을 이어가요.','Continue the pair’s growth.'),
  t('보관함에서 보기','View in storage'),'data-open-storage');
 if(storedPair&&storedPair.stage!=='offer')add(pairTask);
 if(ready)add(chapterGoal);
 function starTask(stars){
  const ready=stars.find(d=>!completedSpecies(s,d.id)&&farewellStatus(s,d)==='ready');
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
 if(selected&&!completedSpecies(s,selected.id)){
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
  if(!task&&!away&&growing&&!s.pending){
   const {title}=repeatStarCopy(selected.id,t,copy);
   const next=level(growing.xp)+1;
   task=hasHomeSpace(s)
    ?{...goal('repeat',title,t('합치면 Lv.'+next+' 이야기가 열려요.','Merge to unlock the Lv.'+next+' story.'),t('조합 재료 놓기','Place materials'),'data-recipe="'+selected.id+'"'),needs:materialNeeds(s,selected.id)}
    :goal('storage',title,t('다른 별을 보관해 자리를 만들어요.','Store another star to make room.'),t('보관함 열기','Open storage'),'data-open-storage');
  }
  if(!task&&!away&&!s.pending&&!book.discovered.includes(selected.id)){
   const needs=materialNeeds(s,selected.id);
   const full=!hasHomeSpace(s)&&!hasStorageSpace(s);
   task=goal('clue',t(name+' 만나기','Meet '+name),
    full?t('은하계와 보관함이 가득 찼어요. 자리를 먼저 준비해요.','Your galaxy and storage are full. Make room first.'):
    !hasHomeSpace(s)?t('새 별은 보관함에서 지내요.','Your new star will stay in storage.'):'',
    full?t('별 단서 보기','View star clues'):t(name+' 만나러 가기','Go meet '+name),
    full?'data-detail="'+selected.id+'"':'data-recipe="'+selected.id+'"');
   Object.assign(task,{needs,full,storeNew:!hasHomeSpace(s)&&!full});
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
 if(expedition?.chosen)add(expedition);
 const hasChosen=list.some(g=>g.chosen);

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
 // Claims and finished preparations come before new suggestions.
 if(expedition?.action==='trip-craft')add(expedition);
 if(chapter&&!ready)add(chapterGoal);
 const next=ROOMS[s.roomLevel];
 const expansion=next&&{id:'room',action:'room',title:t('은하계 Lv.'+next.level+' 확장','Expand to galaxy Lv.'+next.level),currency:'choice',cta:t('확장 비용 보기','View expansion cost'),attr:'data-quest-guide="progress"'};
 const affordable=next&&(s.gold>=next.goldCost||s.sparkles>=next.cost);
 if(s.roomLevel===1||!hasHomeSpace(s)&&affordable)add(expansion);
 const personal=(!storedPair||storedPair.stage==='offer')&&starTask(residents);
 add(personal);
 if(!hasChosen&&!newest&&!blocked)add(otherStar);
 if(!blocked)add(lastMember);
 addUnreadStory();
 // Once the catalog is full, focus on a remaining species instead of repeating a general clue.
 if(!personal&&!storedPair&&!hasChosen&&!s.pending&&book.discovered.length===DUSTS.length){
  const growth=collectionGrowthGoal(selected?{...s,collectionBook:{...book,target:null}}:s);
  if(growth){
   const observed=Object.keys(s.finalObservations||{}).length;
   const name=copy(DUSTS.find(d=>d.id===growth.species).name);
   const stored=growth.action==='storage';
   add({...goal(growth.action,t(name+' · 성장 이어가기',name+' · Continue growing'),copy(growth.description),
    stored?t('보관함 열기','Open storage'):t('별 상세보기','View star'),
    stored?'data-open-storage':'data-detail="'+growth.species+'"'+(growth.uid?' data-detail-uid="'+growth.uid+'"':''),[observed,DUSTS.length]),observations:true});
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
 add(milestone);
 furnitureGoals(s,t,copy,add);
 add(pairTask);
 if(base.id==='fairy')add(base);
 const repeat=repeatStarGoal(s,t,copy);
 if(repeat)add(goal('repeat',repeat.title,repeat.label,repeat.cta,repeat.attr));
 if(!milestone&&!hasHomeSpace(s)&&!repeat?.full)add(goal('storage',t('별 자리 만들기','Make room for a star'),t('은하계 별 찾기에서 쉴 별을 골라요.','Find a galaxy star to move into storage.'),t('보관함 열기','Open storage'),'data-open-storage'));
 add(expansion);
 // When a target is active, place the suggestion after the other available goals.
 if(blocked)add(lastMember);
 if(hasChosen||newest||blocked)add(otherStar);
 if(!list.length&&base.id==='collection')add(base);
 return list;
}
