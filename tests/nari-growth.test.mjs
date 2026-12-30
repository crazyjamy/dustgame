import test from 'node:test';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {nextGoal} from '../web/progression.mjs';
import {growthGoals} from '../web/nari-growth.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {readRoomMemory} from '../web/room-memory.mjs';
import {ROOM_CHAPTERS,hasHomeSpace,hasStorageSpace} from '../web/rooms.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {THEMES,materialNeeds} from '../web/collection-book.mjs';

const now=Date.now();
function player(){
 const s=createState(now);
 Object.assign(s,{adventureCount:1,roomLevel:3,gold:100,fairyOwned:true});
 Object.assign(s.dusts[0],{xp:2,readStories:[0]});
 claimFurnitureQuest(s,'rug',now);
 readRoomMemory(s,0);
 readRoomMemory(s,1);
 return s;
}
const options=s=>growthGoals(s,nextGoal(s,now),k=>k,k=>k,now);
const actions=s=>options(s).map(g=>g.action);
test('Manual clues survive all 100 galaxy levels without spending or writing to the save',()=>{
 const s=player();
 s.collectionBook.target='soot';
 for(let level=1;level<=100;level++){
  s.roomLevel=level;
  s.roomGrowth.claimed=ROOM_CHAPTERS.filter(c=>c.level<=level).map(c=>c.level);
  s.roomGrowth.read=[...s.roomGrowth.claimed];
  const before=structuredClone(s);
  assert.equal(actions(s)[0],'clue');
  assert.equal(actions(s).includes('room'),level<100);
  assert.deepEqual(s,before);
 }
});
test('A ready return or a read chapter reward precedes the manual clue, unread chapters follow it',()=>{
 const s=player();
 s.roomLevel=50;
 s.collectionBook.target='soot';
 assert.deepEqual(actions(s).slice(0,2),['clue','room-chapter']);
 s.roomGrowth.read=[10];
 assert.deepEqual(actions(s).slice(0,2),['room-chapter','clue']);
 s.starTrips={trip:{uid:1,end:now}};
 assert.equal(actions(s)[0],'return');
});
test('The selected star leads to its actual story, merge preview or resting place',()=>{
 const s=player(),star=s.dusts[0];
 s.collectionBook.target=star.id;
 star.xp=4;
 assert.equal(options(s)[0].attr,'data-chapter="1:1"');
 star.readStories.push(1);
 s.dusts.push({...star,uid:2});
 assert.equal(actions(s)[0],'pair');
 s.dusts[1].stored=true;
 assert.equal(actions(s)[0],'storage');
 s.dusts[1].stored=false;
 s.starTrips={trip:{uid:2,end:now+6000}};
 assert.equal(actions(s)[0],'away');
});
test('Only an affordable regular upgrade can unlock the missing shelter piece',()=>{
 const s=player();
 assert.equal(options(s).find(g=>g.action==='upgrade').attr,'data-nari-upgrade="rug"');
 s.gold=99;
 assert.ok(!actions(s).includes('upgrade'));
 s.gold=100;s.roomLevel=2;
 assert.ok(!actions(s).includes('upgrade'));
 s.roomLevel=3;s.furnitureLevels.rug=2;
 assert.ok(actions(s).includes('memory'));
 assert.ok(!actions(s).includes('upgrade'));
});
test('First trip, empty room and a full room keep their own recovery paths',()=>{
 const s=player();
 s.adventureCount=0;
 assert.deepEqual(actions(s),[]);
 s.adventureCount=1;s.roomLevel=1;
 s.dusts.push({...s.dusts[0],id:'soot',uid:2});
 assert.equal(actions(s)[0],'room');
 assert.ok(!actions(s).includes('discover'));
 s.dusts.forEach(d=>d.stored=true);
 assert.equal(actions(s)[0],'storage');
 s.dusts=[];
 assert.deepEqual(actions(s),[]);
});
test('Theme and discovery suggestions track unclaimed rewards and pending births',()=>{
 const s=player(),theme=THEMES[0];
 s.collectionBook.discovered=theme.members.slice(1);
 assert.ok(actions(s).includes('theme'));
 s.collectionBook.discovered.push(theme.members[0]);
 assert.ok(actions(s).includes('theme-ready'));
 s.collectionBook.claimed.push(theme.id);
 assert.ok(!actions(s).includes('theme-ready'));
 assert.ok(actions(s).includes('discover'));
 s.pending={id:'soot'};
 assert.ok(!actions(s).includes('discover'));
});
test('Moa and expansion are re-evaluated against the current balance',()=>{
 const s=player();
 s.roomLevel=2;s.fairyOwned=false;s.sparkles=80;
 assert.ok(actions(s).includes('shop'));
 assert.ok(actions(s).includes('room'));
 s.sparkles=0;
 assert.equal(options(s).find(g=>g.action==='shop').missing,80);
 s.fairyOwned=true;
 assert.ok(!actions(s).includes('shop'));
});
test('A full galaxy still leads to the pinned star while storage has room',()=>{
 const s=player(),add=stored=>s.dusts.push({...s.dusts[0],id:'pink',uid:s.nextUid++,xp:0,readStories:[],stored});
 s.collectionBook.target='soot';
 assert.match(options(s)[0].attr,/data-recipe="soot"/);
 while(hasHomeSpace(s))add(false);
 assert.ok(hasStorageSpace(s));
 let task=options(s).find(g=>g.chosen);
 assert.equal(task.description,'새 별은 보관함에서 지내요.');
 assert.match(task.attr,/data-recipe="soot"/);
 assert.equal(task.full,false);
 while(hasStorageSpace(s))add(true);
 task=options(s).find(g=>g.chosen);
 assert.match(task.description,/은하계와 보관함이 가득/);
 assert.match(task.attr,/data-detail="soot"/);
 assert.equal(task.full,true);
});

test('Nari recommends a clue in the main card without replacing a chosen star or changing the save',()=>{
 const s=player();
 assert.equal(options(s)[0].attr,'data-detail="soot"');
 s.collectionBook.target='soot';
 const before=structuredClone(s);
 const candidates=options(s);
 assert.equal(candidates.at(-1).progress,undefined);
 assert.equal(candidates[0].attr,'data-recipe="soot"');
 assert.equal(candidates.at(-1).attr,'data-detail="pink"');
 assert.equal(candidates.filter(g=>g.action==='discover').length,1);
 assert.deepEqual(s,before);
 s.collectionBook.discovered.push('soot');
 assert.equal(options(s)[0].attr,'data-detail="pink"');
 assert.ok(!actions(s).includes('clue'));
 assert.equal(s.collectionBook.target,'soot');
 s.pending={};
 assert.ok(!actions(s).includes('clue'));
});

test('The last missing theme star has one entry, then a single reward until claimed',()=>{
 const s=player(),theme=THEMES[0];
 s.collectionBook.discovered=theme.members.filter(id=>id!=='soot');
 assert.equal(options(s).filter(g=>g.attr==='data-detail="soot"').length,1);
 assert.match(options(s).find(g=>g.action==='theme').description,/움브라/);
 s.collectionBook.target='soot';
 assert.equal(options(s)[0].finishes.id,theme.id);
 assert.ok(!actions(s).includes('theme'));
 s.pending={id:'soot'};
 assert.ok(!options(s).some(g=>g.chosen||g.action==='theme'));
 s.pending=null;
 s.collectionBook.discovered.push('soot');
 assert.equal(options(s).filter(g=>g.action==='theme-ready').length,1);
 s.collectionBook.claimed.push(theme.id);
 assert.ok(!actions(s).includes('theme-ready'));
});

test('Pinned star continues to a partner and checks price, storage, travel and completed species',()=>{
 const s=player(),star=s.dusts[0];
 s.collectionBook.target=star.id;
 s.sparkles=0;
 s.fairyOwned=false;
 for(const group of Object.values(s.materials))for(const key in group)group[key]=0;
 const before=structuredClone(s);
 const pinned=()=>options(s).find(g=>g.chosen);
 assert.equal(pinned().action,'repeat');
 assert.equal(pinned().attr,'data-recipe="crumb"');
 assert.match(pinned().materialHint,/쓰다듬어/);
 assert.deepEqual(s,before);
 s.sparkles=100;
 assert.match(pinned().materialHint,/재료 구매 비용/);
 s.pending={id:'crumb'};
 assert.equal(pinned(),undefined);
 s.pending=null;
 s.roomLevel=1;
 s.dusts.push({...star,id:'pink',uid:2});
 assert.equal(pinned().attr,'data-open-storage');
 s.dusts[1].id=star.id;
 assert.equal(pinned().action,'pair');
 s.starTrips={trip:{uid:2,end:now+6000}};
 assert.equal(pinned().action,'away');
 s.dusts.pop();
 s.finalObservations.crumb={};
 assert.ok(!options(s).some(g=>g.action==='repeat'));
});

test('A pinned traveler has one countdown and one return action, even with other stars at home',()=>{
 const s=player();
 s.collectionBook.target='crumb';
 s.dusts.push({...s.dusts[0],id:'soot',uid:2});
 s.starTrips={trip:{q:0,uid:1,end:now+1000}};
 const before=structuredClone(s);
 const away=options(s).find(g=>g.chosen);
 assert.equal(away.action,'away');
 assert.equal(away.end,now+1000);
 assert.match(away.description,/소행성 암석 조각/);
 assert.deepEqual(s,before);
 const arrived=growthGoals(s,nextGoal(s,now+1000),k=>k,k=>k,now+1000);
 assert.deepEqual(arrived.filter(g=>['return','away'].includes(g.action)).map(g=>g.action),['return']);
 assert.equal(arrived.find(g=>g.chosen).attr,'data-open-adventure');
 assert.deepEqual(s,before);
 s.collectionBook.target='pink';
 s.starTrips.trip.end=now;
 assert.equal(options(s).filter(g=>g.action==='return').length,1);
 assert.equal(options(s).find(g=>g.chosen).action,'clue');
});

test('Expedition goals respect destination gates, missing designs and crafting priority without spending',()=>{
 const s=player();
 const j=s.starTrips={stock:[1,3,2],blueprints:[false,true,true],crafted:[false,false,false],trip:null};
 const next=()=>options(s).find(g=>g.action.startsWith('trip-'));
 const before=structuredClone(s);
 assert.equal(next().attr,'data-trip-design="1"');
 assert.deepEqual(next().progress,[3,3]);
 assert.deepEqual(s,before);
 j.crafted[1]=true;
 assert.equal(next().attr,'data-trip-plan="0"');
 assert.equal(next().progress,undefined);
 assert.match(next().description,/도안 단서/);
 j.blueprints[0]=true;
 assert.deepEqual(next().progress,[1,3]);
 j.crafted[0]=true;
 assert.equal(next(),undefined);
 s.dusts[0].xp=8;
 assert.equal(next().attr,'data-trip-plan="2"');
 j.crafted[2]=true;
 assert.equal(next(),undefined);
});

test('Survey and legacy expeditions keep their own entry points',()=>{
 const s=player();
 s.collectionBook.target='soot';
 s.dusts.push({...s.dusts[0],uid:2,id:'soot'});
 s.deskRun={uid:2};
 assert.equal(options(s).find(g=>g.chosen).attr,'data-open-survey');
 s.deskRun=null;
 s.adventures=[{uid:2,end:now+1000}];
 assert.equal(options(s).find(g=>g.chosen).end,now+1000);
 s.adventures[0].end=now;
 assert.equal(options(s).find(g=>g.chosen).action,'return');
});

test('Furniture discovery becomes a claim and then a stored item, without duplicating the reward',()=>{
 const s=player();
 for(const id of ['lamp','basket'])assert.ok(claimFurnitureQuest(s,id,now).ok);
 const find=action=>options(s).find(g=>g.action===action);
 assert.deepEqual(find('furniture-goal').progress,[1,2]);
 assert.equal(find('furniture-goal').attr,'data-quest-guide="furniture:plant"');
 s.collectionBook.discovered.push('soot');
 assert.equal(find('furniture-goal'),undefined);
 assert.ok(claimFurnitureQuest(s,'plant',now).ok);
 assert.ok(!claimFurnitureQuest(s,'plant',now).ok);
 const before=structuredClone(s);
 assert.deepEqual(find('placement').progress,[3,3]);
 assert.equal(find('placement').attr,'data-nari-place="placed"');
 assert.deepEqual(s,before);
 s.decorations=s.decorations.filter(id=>id!=='lamp');
 assert.equal(find('placement').attr,'data-nari-place="plant"');
 assert.deepEqual(find('placement').progress,[2,3]);
});

test('Crafted items use the shared slots, their own upgrade prices and no shelter reward',()=>{
 const s=player();
 s.starTrips={crafted:[true,false,false],placed:[false,false,false],levels:[1,0,0]};
 s.gold=20;
 assert.equal(options(s).find(g=>g.action==='placement').attr,'data-nari-place="trip-0"');
 s.starTrips.placed[0]=true;
 const before=structuredClone(s);
 const upgrade=options(s).find(g=>g.action==='upgrade');
 assert.equal(upgrade.attr,'data-nari-upgrade="trip-0"');
 assert.equal(upgrade.price,20);
 assert.match(upgrade.benefit,/탐험 골드 \+1/);
 assert.equal(upgrade.shelterUpgrade,false);
 assert.deepEqual(s,before);
 s.starTrips.levels[0]=10;
 assert.ok(!actions(s).includes('upgrade'));
});

test('Post-tutorial upgrades respect money, level gates, placement and unchanged effects',()=>{
 const s=player();
 s.furnitureLevels.rug=2;
 s.collectionBook.discovered.push('soot');
 assert.ok(claimFurnitureQuest(s,'plant',now).ok);
 const upgrade=()=>options(s).find(g=>g.action==='upgrade');
 assert.match(upgrade().benefit,/새 이야기 열림 · 효과 동일/);
 s.gold=99;
 assert.equal(upgrade(),undefined);
 s.gold=250;
 s.decorations=['rug'];
 assert.equal(upgrade(),undefined);
 s.roomLevel=5;
 assert.equal(upgrade().attr,'data-nari-upgrade="rug"');
 assert.equal(upgrade().price,250);
 assert.match(upgrade().benefit,/반짝이 \+2/);
});

test('Claims, crafting and a resident story precede discovery without displacing a pin',()=>{
 const s=player(),theme=THEMES[0];
 s.dusts[0].xp=4;
 s.collectionBook.discovered=[...theme.members];
 s.starTrips={stock:[3,0,0],blueprints:[true,false,false],crafted:[false,false,false],trip:null};
 assert.deepEqual(actions(s).slice(0,4),['theme-ready','trip-craft','read','discover']);
 s.collectionBook.claimed.push(theme.id);
 s.starTrips.crafted[0]=true;
 assert.equal(actions(s)[0],'read');
 s.collectionBook.target='crumb';
 assert.equal(options(s)[0].chosen,true);
 assert.equal(actions(s).filter(a=>a==='read').length,1);
 s.collectionBook.target=null;
 s.dusts[0].readStories.push(1);
 assert.equal(actions(s)[0],'discover');
});

test('An unaffordable clue yields to owned materials, then to reading, without changing a pin',()=>{
 const s=player();
 s.sparkles=0;s.fairyOwned=false;
 for(const group of Object.values(s.materials))for(const id in group)group[id]=0;
 assert.equal(actions(s)[0],'galaxy-story');
 assert.ok(actions(s).includes('discover'));
 for(const {key,id,need} of materialNeeds(s,'pink'))s.materials[key][id]=need;
 const before=structuredClone(s);
 assert.equal(options(s)[0].attr,'data-detail="pink"');
 assert.deepEqual(s,before);
 s.collectionBook.target='soot';
 assert.equal(options(s)[0].attr,'data-recipe="soot"');
 s.collectionBook.target=null;s.sparkles=100;
 assert.equal(options(s)[0].attr,'data-detail="soot"');
});
test('After discovery, one remaining star replaces completed observations without duplicating story actions',()=>{
 const s=player();
 s.roomLevel=100;
 s.roomGrowth.read=s.roomGrowth.claimed=ROOM_CHAPTERS.map(c=>c.level);
 s.roomGrowth.storyRead=Array.from({length:100},(_,i)=>i+1).filter(n=>n%10);
 s.collectionBook.discovered=DUSTS.map(d=>d.id);
 s.collectionBook.claimed=THEMES.map(t=>t.id);
 s.finalObservations=Object.fromEntries(DUSTS.slice(1).map(d=>[d.id,{}]));
 s.collectionBook.target='soot';
 const before=structuredClone(s);
 const next=options(s)[0];
 assert.equal(next.action,'growth-detail');
 assert.deepEqual(next.progress,[49,50]);
 assert.match(next.attr,/data-detail="crumb" data-detail-uid="1"/);
 assert.deepEqual(s,before);
 const star=s.dusts[0];
 star.xp=10;
 assert.equal(actions(s)[0],'read');
 assert.ok(!actions(s).includes('growth-detail'));
 star.readStories=[0,1,2,3,4];
 assert.equal(actions(s)[0],'farewell');
 s.finalObservations.crumb={};
 assert.ok(!actions(s).includes('farewell'));
 assert.ok(actions(s).includes('galaxy-complete'));
 s.roomGrowth.storyRead.pop();
 assert.equal(actions(s)[0],'galaxy-story');
 assert.ok(!actions(s).includes('galaxy-complete'));
 s.roomGrowth.storyRead.push(99);
 s.roomGrowth.claimed=s.roomGrowth.claimed.slice(0,-1);
 assert.equal(actions(s)[0],'room-chapter');
 assert.ok(!actions(s).includes('galaxy-complete'));
 s.roomGrowth.claimed.push(100);
 s.dusts=[];
 assert.deepEqual(actions(s),['galaxy-complete','recall']);
});
