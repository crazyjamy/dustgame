import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {createState,restore} from '../web/dust-engine.mjs';
import {ROOM_MEMORY,memoryProgress,readRoomMemory,toggleMemoryDecor,keepHomecomingLetter} from '../web/room-memory.mjs';
const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const part=(a,b)=>source.slice(source.indexOf('function '+a),source.indexOf('function '+b));
function surface(state,lang='ko'){
 const t=(k,e)=>lang==='ko'?k:e;
 const ctx={state,ROOM_MEMORY,memoryProgress,tripCopy:t,displayCopy:s=>s,uiIcon:()=>'',esc:s=>String(s),roomListContent:()=>'<div>growth</div>',shelfHeader:()=>'<div>mobile</div>',homecomingMobileArt:()=>'',disclosureSummary:t=>'<summary>'+t+'</summary>'};
 vm.runInNewContext(part('missionProgress()','greetReturningStar')+part('homecomingShelfCard','ownedFurnitureShelf'),ctx);return ctx;
}
test('tutorial is explicitly shown only in Today; growth panel never repeats it',()=>{
 const state=createState(0),ui=surface(state);
 assert.match(ui.shelterTutorialCard(),/튜토리얼/);
 assert.match(ui.shelterTutorialCard(),/data-memory-chapter="1"/);
 assert.doesNotMatch(ui.missionProgress(),/memory-overview|data-room-memory/);
 assert.match(part("goalPanelContent","syncGoalPanel"),/return currentGoal[\s\S]*todayRewards\(rewards\)[\s\S]*shelterTutorialCard\(/);
 assert.match(surface(state,'en').shelterTutorialCard(),/Tutorial/);
});
test('matching Today recommendation suppresses only the duplicate action and keeps objectives',()=>{
 const state=createState(0);readRoomMemory(state,0);
 let ui=surface(state);
 assert.match(ui.shelterTutorialCard({action:'merge'}),/별 하나를 Lv.2까지 키우기/);
 assert.doesNotMatch(ui.shelterTutorialCard({action:'merge'}),/data-memory-grow/);
 assert.doesNotMatch(ui.shelterTutorialCard({action:'birth'}),/data-memory-grow/);
 assert.match(ui.shelterTutorialCard({action:'shop'}),/data-memory-grow/);
 state.dusts[0].xp=2;assert.ok(readRoomMemory(state,1).ok);
 assert.doesNotMatch(surface(state).shelterTutorialCard({action:'room'}),/data-page="shop"/);
 assert.match(surface(state).shelterTutorialCard({action:'birth'}),/data-page="shop"/);
});
test('tutorial unlocks and completion survive restore; shelf access works placed and stored',()=>{
 const state=createState(0);const baseline={gold:state.gold,sparkles:state.sparkles};
 assert.ok(readRoomMemory(state,0).ok);
 state.dusts[0].xp=2;assert.ok(readRoomMemory(state,1).ok);
 state.roomLevel=3;state.ownedFurniture.push('rug');state.furnitureLevels.rug=2;
 assert.ok(readRoomMemory(state,2).ok);
 state.adventureCount=1;
 const ready=memoryProgress(state);assert.equal(ready.pieces,3);
 assert.ok(readRoomMemory(state,3).ok);assert.match(surface(state).shelterTutorialCard(),/data-memory-chapter="5"/);
 assert.equal(readRoomMemory(state,4).reward,true);assert.equal(readRoomMemory(state,4).reward,false);
 assert.equal(surface(state).shelterTutorialCard(),'');
 assert.match(surface(state).homecomingShelfCard(true),/data-room-memory/);
 assert.equal(keepHomecomingLetter(state,state.dusts[0],45),true);
 toggleMemoryDecor(state);
 const loaded=restore(JSON.stringify(state),50);
 assert.deepEqual(loaded.roomMemory,state.roomMemory);
 assert.equal(surface(loaded).shelterTutorialCard(),'');
 assert.match(surface(loaded).homecomingShelfCard(false),/작은 쉼터의 기억 다시 읽기/);
 assert.match(surface(loaded,'en').homecomingShelfCard(false),/Read shelter memories again/);
 assert.equal(loaded.gold,baseline.gold);assert.equal(loaded.sparkles,baseline.sparkles);
 assert.equal(keepHomecomingLetter(loaded,loaded.dusts[0],60),false);
});
test('return after tutorial actions points to Today and handles completion without deleted target',()=>{
 const restoreCode=part('restoreMemoryOrigin','memoryBackButton');
 assert.match(restoreCode,/openQuestGuide\('today'\)/);
 assert.match(restoreCode,/querySelector\('#goalPanel'\)/);
 assert.match(source,/const memoryTarget=.*querySelector\('#goalPanel'\)/);
 assert.match(source,/data-room-memory>\$\{tripCopy\('작은 쉼터의 기억 다시 읽기'/);
});
test('two pieces and one read story lead to reading before the remaining upgrade',()=>{
 const s=createState(0);s.dusts[0].xp=2;s.adventureCount=1;readRoomMemory(s,0);
 const ui=surface(s),card=()=>ui.shelterTutorialCard();
 assert.match(card(),/같은 구름에서 태어난 별[\s\S]*data-memory-chapter="2"[\s\S]*1 \/ 5편 읽음/);
 assert.doesNotMatch(card(),/미완료|✓ 완료|다음 할 일|data-page="shop"|<details[^>]* open/);
 assert.equal((card().match(/role="listitem"/g)||[]).length,3);
 readRoomMemory(s,1);
 assert.match(card(),/은하계 Lv.3부터[\s\S]*data-page="shop"/);
 s.roomLevel=3;
 assert.match(card(),/data-quest-guide="furniture"/);
 s.ownedFurniture.push('rug');
 assert.match(card(),/data-nari-upgrade="rug"/);
 assert.match(surface(s,'en').shelterTutorialCard(),/Preview upgrade/);
});
test('Only matching deck actions replace shelter shortcuts, preserving the book and checklist',()=>{
 const s=createState(0),card=attr=>surface(s).shelterTutorialCard({action:'clue'},[{attr}]);
 assert.doesNotMatch(card('data-memory-chapter="1"'),/memory-next/);
 assert.match(card('data-memory-chapter="1"'),/data-room-memory[\s\S]*memory-conditions/);
 assert.match(card('data-memory-chapter="2"'),/memory-next/);
 readRoomMemory(s,0);
 s.dusts[0].xp=2;
 readRoomMemory(s,1);
 s.roomLevel=3;
 s.ownedFurniture.push('rug');
 assert.doesNotMatch(card('data-nari-upgrade="rug"'),/memory-next/);
 assert.match(card('data-nari-upgrade="trip-0"'),/data-nari-upgrade="rug"/);
});
