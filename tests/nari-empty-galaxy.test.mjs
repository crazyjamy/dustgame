import {materialNeeds as recipeNeeds} from '../web/collection-book.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore,mix,finishMix,checkMix,recipe,storeDust,takeOutDust} from '../web/dust-engine.mjs';
import {DUSTS,GROUPS,RARITIES,ESSENCES} from '../web/dust-data.mjs';
import {hasHomeSpace} from '../web/rooms.mjs';
import {knownDust,nextGoalStar} from '../web/collection-book.mjs';
import {recipeHint} from '../web/dust-life.mjs';
import {completeObservation,completeCompanionFarewell,remainingSpecies,completedSpecies,inviteStar} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {nextGoal,firstSteps,collectionGrowthGoal} from '../web/progression.mjs';
import {startAdventure,claimAdventure} from '../web/adventures.mjs';
import {encodeSave,decodeSave} from '../web/save-files.mjs';
import {defaultPreferences} from '../web/player-settings.mjs';
import {english} from '../web/english.mjs';

const now=Date.UTC(2026,11,13,10);
const roundtrip=(s,t=now)=>decodeSave(encodeSave(s,defaultPreferences(true),t),t).state;
function emptyAfterFarewell(count){
 const s=createState(now);
 for(const [i,info] of DUSTS.slice(0,count).entries()){
  const d=i?{uid:s.nextUid++,id:info.id,stored:false,nickname:'',xp:0,readStories:[]}:s.dusts[0];
  if(i)s.dusts.push(d);
  Object.assign(d,{xp:10,readStories:[0,1,2,3,4],nickname:'별 '+d.uid});
  assert.ok(completeObservation(s,d.uid,readableRecords(s,d),now),info.id);
  assert.ok(completeCompanionFarewell(s,d.uid,readableRecords(s,d),now),info.id);
 }
 assert.equal(s.dusts.length,0);
 return roundtrip(s);
}
for(const count of [1,49])test(`empty galaxy after ${count} completed species recommends free observation and excludes every completed kind`,()=>{
 const s=emptyAfterFarewell(count),before=structuredClone(s);
 const goal=nextGoal(s,now);
 assert.equal(goal.action,'birth');assert.equal(goal.cta,'무료로 별 만나기');
 assert.equal(goal.cost,0);assert.deepEqual(s,before,'recommendation is read-only');
 for(const info of DUSTS.slice(0,count))assert.equal(checkMix(s,info).reason,'complete');
 const pool=remainingSpecies(s);assert.equal(pool.length,50-count);
 for(const r of [0,.5,.999999,1]){
  const trial=structuredClone(s);
  assert.ok(mix(trial,{},now,()=>r).ok);
  assert.ok(pool.some(d=>d.id===trial.pending.id));
  if(count===49)assert.equal(trial.pending.id,pool[0].id);
  assert.deepEqual(trial.materials,before.materials);
  const pending=roundtrip(trial);
  assert.equal(nextGoal(pending,now).cta,'탄생 기다리기');
  const reservation=structuredClone(pending.pending);
  assert.equal(mix(pending,{},now+10).ok,false);
  assert.deepEqual(pending.pending,reservation);
  assert.equal(finishMix(pending,now+1399),null);
  const result=finishMix(pending,now+1400);assert.ok(result);
  assert.equal(result.dust.id,reservation.id);assert.equal(result.dust.uid,before.nextUid);
  assert.equal(finishMix(pending,now+1401),null);
  assert.deepEqual(pending.finalObservations,before.finalObservations);
  assert.deepEqual(pending.departedStars,before.departedStars);
  assert.deepEqual(pending.materials,before.materials);
  assert.equal(pending.gold,before.gold);assert.equal(pending.sparkles,before.sparkles);
  assert.equal(roundtrip(pending,now+1401).dusts.length,1);
 }
});
test('an empty galaxy at 50 completed species routes to the departed catalog; recall keeps UID, records and birth closure',()=>{
 const s=emptyAfterFarewell(50),before=structuredClone(s);
 assert.equal(nextGoal(s,now).action,'recall');assert.deepEqual(s,before);
 assert.equal(checkMix(s,{}).reason,'allComplete');
 assert.equal(mix(s,{},now).reason,'allComplete');
 for(const info of DUSTS)assert.equal(mix(s,info,now).reason,'allComplete');
 assert.deepEqual(s,before);
 const uid=1,at=now+3600000,r=inviteStar(s,uid,at);assert.ok(r.ok);
 assert.equal(r.star.uid,uid);assert.equal(r.star.nickname,before.departedStars[uid].star.nickname);
 assert.equal(r.star.xp,10);assert.deepEqual(r.star.readStories,[0,1,2,3,4]);
 assert.equal(s.nextUid,before.nextUid);assert.equal(s.gold,before.gold);assert.equal(s.sparkles,before.sparkles);
 assert.deepEqual(s.materials,before.materials);assert.deepEqual(s.finalObservations,before.finalObservations);
 assert.equal(Object.keys(s.departedStars).length,49);assert.equal(inviteStar(s,uid,at).ok,false);
 const saved=restore(JSON.stringify(s),at);
 assert.equal(saved.dusts[0].uid,uid);assert.deepEqual(saved.finalObservations,before.finalObservations);
 assert.equal(remainingSpecies(saved).length,0);assert.equal(checkMix(saved,{}).reason,'allComplete');
 assert.notEqual(nextGoal(saved,at).action,'birth');
 assert.ok(completeCompanionFarewell(saved,uid,readableRecords(saved,saved.dusts[0]),at));
 assert.equal(nextGoal(saved,at).action,'recall');
 assert.equal(Object.keys(saved.finalObservations).length,50);
 assert.equal(saved.finalObservations.crumb.companions.length,1);
});
for(const count of [1,49,50])test(`stored stars are owned at ${count} completed species; recovery takes priority`,()=>{
 const s=emptyAfterFarewell(count);
 const r=inviteStar(s,1,now);assert.ok(r.ok);
 assert.ok(storeDust(s,1,now).ok);
 const saved=roundtrip(s),before=structuredClone(saved);
 assert.equal(nextGoal(saved,now).action,'storage');assert.deepEqual(saved,before);
 assert.ok(takeOutDust(saved,1,now).ok);assert.equal(saved.dusts[0].uid,1);
 if(count===50)assert.equal(checkMix(saved,{}).reason,'allComplete');
});
test('away stars retain return space and goal points to Lumi, not a free birth or recall',()=>{
 const s=emptyAfterFarewell(1);
 assert.ok(inviteStar(s,1,now).ok);
 assert.ok(startAdventure(s,1,'bookshelf',now).ok);
 for(const t of [now,now+120000]){
  const before=structuredClone(s);assert.equal(nextGoal(s,t).action,'adventure');assert.deepEqual(s,before);
 }
 assert.ok(claimAdventure(s,1,now+120000).ok);
 assert.equal(s.dusts[0].uid,1);
});
test('new player onboarding remains unchanged; new Nari goal copy is localized',()=>{
 assert.equal(nextGoal(createState(now),now).action,'birth');
 const states=[emptyAfterFarewell(1),emptyAfterFarewell(50)];
 const pending=structuredClone(states[0]);assert.ok(mix(pending,{},now).ok);states.push(pending);
 const stored=structuredClone(states[0]);assert.ok(inviteStar(stored,1,now).ok);assert.ok(storeDust(stored,1,now).ok);states.push(stored);
 const away=structuredClone(states[0]);assert.ok(inviteStar(away,1,now).ok);assert.ok(startAdventure(away,1,'bookshelf',now).ok);states.push(away);
 for(const s of states)for(const key of ['title','description','reward','cta'])assert.doesNotMatch(english(nextGoal(s,now)[key]),/[가-힣]/,key);
});

test('rendered Nari and empty-home buttons lead into existing free-mix, pending, storage and recall handlers',async()=>{
 const {readFileSync}=await import('node:fs');
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const slice=(a,b)=>src.slice(src.indexOf('function '+a+'('),src.indexOf('function '+b+'('));
 const markup=slice('recipeRow','recipeRecord')+slice('goalPanelContent','syncGoalPanel')+slice('followGoal','economyTable')+src.slice(src.indexOf('const MIX_PARTS='),src.indexOf('function openMix('))+slice('meetFree','openStoryRecipe');
 const openMix=slice('openMix','renderCollection');
 // Include just the actual openMix declaration (the following helpers are not needed).
 const openMixCode=openMix.slice(0,openMix.indexOf('\n'));
 const renderEmpty=slice('renderEmptyRoom','archiveDust');
 const paths=slice('openStorage','storyList');
 assert.match(src,/b\.hasAttribute\('data-next-goal'\)\)followGoal\(\)/);
 assert.match(src,/b\.dataset\.inviteStar\)confirmInvite\(Number\(b\.dataset\.inviteStar\)\)/);
 assert.match(src,/b\.id==='glowTrigger'\)birthHere\(\)/);
 assert.match(src,/async function startBirth\(\)\{\n const before=structuredClone\(state\),r=mix\(state,selection\)/);
 const render=(state)=>{
  let destination=null,dialog=null,focused=null;
  const esc=t=>String(t),tripCopy=ko=>ko;
  const args={nextGoalStar,uiIcon:()=>'',recipeHint,speciesPortrait:()=>'',materialNeeds:recipeNeeds,state,nextGoal,firstSteps,remainingSpecies,esc,tripCopy,
   counts:()=>({total:state.dusts.length,stored:state.dusts.filter(d=>d.stored).length,away:state.adventures.length}),
   firstJourney:()=>null,growthGoals:()=>[],displayCopy:t=>t,memoryProgress:()=>({pieces:0}),readyMissionRewards:()=>({furniture:[],chapters:[],wishes:[]}),
   storyParagraph:t=>'<p>'+t+'</p>',clueNote:t=>'<p>'+t+'</p>',
   nariPostcardSection:()=>'',todayRewards:()=>'',shelterTutorialCard:()=>'',dailyWishesContent:()=>'',storyRow:()=>'',uiIcon:()=>'',roomCostText:()=>'',ROOMS:[],
   go:next=>{destination=next;},close:()=>{},storyModal:(_key,_reopen,title,html)=>{dialog={title,html};},
   checkMix,recipe,knownDust,completedSpecies,DUSTS,GROUPS,RARITIES,ESSENCES,hasHomeSpace,
   find:(a,id)=>a.find(d=>d.id===id),icon:()=>'',dustArt:()=>'',completionLabel:()=> '성장 완료',displayCopy:t=>t,$:selector=>({classList:{add(){}},focus(){focused=selector;}}),
   openAdventures:()=>{destination='adventure';},currentRoom:()=>({color:'#000',theme:1}),
   placementMode:false,hidePlacementStars:false,...Object.fromEntries(['skyButton','roomDecor','roomOrnament','guestButton','memoryDecor','themeDecorations','questGuide','roomGestureTools','adventureDoor','roomFairy','windowSpot','dailySparkleButtons'].map(k=>[k,()=>'']))};
  const f=new Function(...Object.keys(args),`let selection={group:'daily',rarity:'rare',essence:'moon'},mixDialogOpen=false,collectionTab='postcards',storageTab='furniture';\n`+
   markup+openMixCode+renderEmpty+paths+
   '\nreturn {goalPanelContent,followGoal,renderEmptyRoom,selection:()=>selection,tabs:()=>({collectionTab,storageTab})};')(...Object.values(args));
  return {...f,destination:()=>destination,dialog:()=>dialog,focused:()=>focused};
 };
 for(const count of [1,49]){
  const s=emptyAfterFarewell(count),ui=render(s);
  assert.match(ui.goalPanelContent(),/data-next-goal\s*>무료로 별 만나기/);
  assert.match(ui.renderEmptyRoom(),/data-next-goal\s*>무료로 별 만나기/);
  ui.followGoal();
  assert.deepEqual(ui.selection(),{group:'',rarity:'',essence:''});
  assert.equal(ui.destination(),'room','팝업 없이 은하계의 빛으로 보낸다');assert.equal(ui.dialog(),null);
  assert.match(ui.renderEmptyRoom(),/id="glowTrigger"[^]*(랜덤으로|새 별) 만나기/);
  assert.ok(mix(s,ui.selection(),now).ok);
  const waiting=render(s);assert.match(waiting.goalPanelContent(),/data-next-goal disabled>탄생 기다리기/);
  assert.match(waiting.renderEmptyRoom(),/data-next-goal disabled>탄생 기다리기/);
 }
 const all=emptyAfterFarewell(50),recall=render(all);
 assert.match(recall.goalPanelContent(),/data-next-goal\s*>도감에서 별 다시 초대하기/);
 assert.match(recall.renderEmptyRoom(),/data-next-goal\s*>도감에서 별 다시 초대하기/);
 assert.doesNotMatch(recall.renderEmptyRoom(),/id="glowTrigger"/);
 recall.followGoal();
 assert.equal(recall.destination(),'collection');assert.equal(recall.tabs().collectionTab,'dust');assert.match(recall.focused(),/data-species=/);
 assert.ok(inviteStar(all,1,now).ok);assert.ok(storeDust(all,1,now).ok);
 const storage=render(all);assert.match(storage.goalPanelContent(),/data-next-goal\s*>보관함 열기/);storage.followGoal();
 assert.equal(storage.destination(),'storage');assert.equal(storage.tabs().storageTab,'stars');
});
test('all discovered points to an actionable individual while preserving manual goals and finished species',()=>{
 const s=createState(),star=s.dusts[0];
 s.collectionBook.discovered=DUSTS.map(d=>d.id);
 const pair={...star,uid:2};s.dusts.push(pair);
 assert.match(collectionGrowthGoal(s).description,/합칠/);
 pair.xp=10;pair.readStories=[0,1,2,3,4];
 assert.equal(collectionGrowthGoal(s).uid,2);
 assert.match(collectionGrowthGoal(s).description,/마지막 관측을 시작/);
 s.collectionBook.target=star.id;assert.equal(collectionGrowthGoal(s),null);
 s.collectionBook.target=null;s.collectionBook.discovered.pop();assert.equal(collectionGrowthGoal(s),null);
 s.collectionBook.discovered=DUSTS.map(d=>d.id);
 s.finalObservations=Object.fromEntries(DUSTS.map(d=>[d.id,{}]));
 assert.equal(collectionGrowthGoal(s),null);
});

test('a stored matching star is the next goal until it returns home',()=>{
 const s=createState(),star=s.dusts[0];
 s.collectionBook.discovered=DUSTS.map(d=>d.id);
 star.xp=8;
 const partner={...star,uid:s.nextUid++,xp:0,stored:true};
 s.dusts.push(partner);
 assert.equal(collectionGrowthGoal(s).action,'storage');
 const other={...star,id:'soot',uid:s.nextUid++};
 s.dusts.push(other);
 while(hasHomeSpace(s))s.dusts.push({...other,uid:s.nextUid++});
 assert.match(collectionGrowthGoal(s).description,/다른 별을 먼저 보관/);
 assert.ok(storeDust(s,other.uid).ok);
 assert.ok(takeOutDust(s,partner.uid).ok);
 assert.match(collectionGrowthGoal(s).description,/합칠 친구/);
 partner.stored=true;partner.xp=10;
 assert.doesNotMatch(collectionGrowthGoal(s).description,/보관함/);
});
