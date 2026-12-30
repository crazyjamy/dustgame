import assert from 'node:assert/strict';
import test from 'node:test';
import {createState} from '../web/dust-engine.mjs';
import {growthGoals} from '../web/nari-growth.mjs';
import {growthView} from '../web/nari-progress.mjs';
import {nextGoal} from '../web/progression.mjs';
import {readRoomChapter,claimRoomChapter,ROOMS} from '../web/rooms.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {readRoomMemory} from '../web/room-memory.mjs';
import {THEMES,claimTheme} from '../web/collection-book.mjs';

const ko=k=>k,identity=x=>x;
const art={mobile:()=>'<mobile/>',ornament:n=>'art-'+n,furniture:identity,theme:identity};
const options=s=>growthGoals(s,nextGoal(s),ko,identity);
function view(s,action){
 const goal=options(s).find(g=>g.action===action);
 assert.ok(goal,action);
 return growthView(s,goal,ko,identity,identity,art);
}
function player(){
 const s=createState();
 s.roomLevel=10;s.adventureCount=1;s.fairyOwned=true;
 s.dusts[0].xp=2;s.dusts[0].readStories=[0];
 assert.ok(claimFurnitureQuest(s,'rug').ok);
 return s;
}

test('Only a read, unclaimed chapter previews the claim step and the corresponding ornament',()=>{
 const s=player();
 const first=view(s,'room-chapter');
 assert.match(first.prize,/art-10.*햇살 정수 3개/);
 assert.equal(first.path.match(/step-done/g).length,1);
 readRoomChapter(s,10);
 const ready=view(s,'room-chapter');
 assert.equal(ready.path.match(/step-done/g).length,2);
 assert.ok(claimRoomChapter(s,10).ok);
 assert.ok(!options(s).some(g=>g.action==='room-chapter'));
});
test('A missing supply does not mark later available ingredients as missing',()=>{
 const s=player();
 s.collectionBook.target='soot';
 const needs=options(s).find(g=>g.action==='clue').needs;
 needs.forEach(({key,id,need},i)=>s.materials[key][id]=i===1?0:need);
 const before=structuredClone(s);
 const clue=view(s,'clue');
 assert.match(clue.path,/has-item[\s\S]*needs-item[\s\S]*has-item/);
 assert.equal(clue.hint,'모아 할인으로 무료');
 assert.match(clue.path,/개 부족/);
 assert.deepEqual(s,before);
});
test('Shelter progress counts the final chapter separately from the three pieces',()=>{
 const s=player();
 s.gold=100;
 assert.match(view(s,'upgrade').prize,/100골드/);
 s.furnitureLevels.rug=2;
 for(let i=0;i<4;i++)readRoomMemory(s,i);
 const last=view(s,'memory');
 assert.match(last.path,/4\/5/);
 assert.match(last.cta,/마지막/);
 assert.match(last.prize,/귀가의 별모빌/);
 assert.equal(s.roomMemory.claimed,false);
 assert.ok(readRoomMemory(s,4).reward);
 assert.ok(!options(s).some(g=>g.action==='memory'));
});
test('Theme previews reflect the actual reward and disappear after claiming',()=>{
 const s=player(),theme=THEMES[0];
 s.collectionBook.discovered=theme.members.slice(0,-1);
 assert.match(view(s,'theme').prize,/테마 완성 보상/);
 s.collectionBook.discovered.push(theme.members.at(-1));
 assert.match(view(s,'theme-ready').prize,/다섯 친구 액자/);
 assert.ok(claimTheme(s,theme.id).ok);
 assert.ok(!options(s).some(g=>g.theme?.id===theme.id));
});
test('Expansion previews check both alternatives independently without spending either',()=>{
 const s=player(),next=ROOMS[s.roomLevel];
 for(const [gold,sparkles,n] of [[0,0,0],[next.goldCost,0,1],[0,next.cost,1],[next.goldCost,next.cost,2]]){
  Object.assign(s,{gold,sparkles});
  const cost=view(s,'room');
  assert.equal(cost.path.match(/ funded/g)?.length??0,n);
  assert.match(cost.path,/aria-label="확장 비용 · 골드 또는 반짝이"/);
  assert.doesNotMatch(cost.path,/>또는<|<button/);
  assert.equal(cost.path.match(/부족/g)?.length??0,2-n);
  assert.equal(cost.path.match(/확장 가능/g)?.length??0,n);
  assert.deepEqual([s.gold,s.sparkles],[gold,sparkles]);
 }
});

test('Out-of-order story reads put the check on the chapter actually read',()=>{
 const s=player();
 s.collectionBook.target=s.dusts[0].id;
 Object.assign(s.dusts[0],{xp:6,readStories:[0,2]});
 const story=view(s,'read');
 assert.match(story.path,/step-done[\s\S]*step-now">2<\/span><i><\/i><span class="step-done/);
});

test('Ordinary galaxy pages share the archive cursor and retire without a reward',()=>{
 const s=player();
 s.roomLevel=4;
 s.roomGrowth.storyRead=[1,3];
 const before=structuredClone(s);
 const page=options(s).find(g=>g.action==='galaxy-story');
 assert.equal(page.attr,'data-room-story="2"');
 assert.deepEqual(page.progress,[2,4]);
 assert.equal(view(s,'galaxy-story').prize,undefined);
 assert.deepEqual(s,before);
 s.roomGrowth.storyRead.push(2);
 assert.equal(options(s)[0].attr,'data-room-story="4"');
 s.roomGrowth.storyRead.push(4);
 assert.ok(!options(s).some(g=>g.action==='galaxy-story'));
});

test('Reading a later milestone first leads to its own reward then the earlier unread milestone',()=>{
 const s=player();
 s.roomLevel=20;
 readRoomChapter(s,20);
 assert.equal(options(s)[0].chapter,20);
 assert.match(view(s,'room-chapter').prize,/art-20/);
 assert.ok(claimRoomChapter(s,20).ok);
 assert.equal(options(s)[0].attr,'data-room-story="10"');
 assert.ok(!claimRoomChapter(s,20).ok);
});

test('Expansion reflects the actual sky limit, next milestone and final level',()=>{
 const s=player();
 s.oneSky={home:0,storage:0};
 s.roomLevel=9;
 assert.match(view(s,'room').hint,/별 자리 \+2.*햇살 정수 3개/);
 s.roomLevel=25;
 assert.equal(view(s,'room').hint,'새 이야기 1편');
 s.roomLevel=100;
 s.roomGrowth.read=Array.from({length:10},(_,i)=>10*(i+1));
 s.roomGrowth.claimed=[...s.roomGrowth.read];
 s.roomGrowth.storyRead=Array.from({length:100},(_,i)=>i+1).filter(n=>n%10);
 assert.ok(!options(s).some(g=>['room','galaxy-story','room-chapter'].includes(g.action)));
});
test('every missing ingredient shows its own shortage and full-storage guidance survives',()=>{
 const s=player();s.collectionBook.target='soot';
 const task=options(s).find(g=>g.action==='clue');
 task.needs.forEach(n=>{n.have=0;n.missing=n.need;});
 const v=growthView(s,task,ko,identity,identity,art);
 assert.equal((v.path.match(/개 부족/g)||[]).length,3);
 assert.equal(v.hint,'');
 for(const prop of ['full','storeNew'])assert.equal(growthView(s,{...task,[prop]:true},ko,identity,identity,art).hint,undefined);
});

test('Ready clue supplies speak for themselves without hiding capacity or merge guidance',()=>{
 const s=player();
 s.collectionBook.target='soot';
 const task=options(s).find(g=>g.action==='clue');
 for(const n of task.needs)s.materials[n.key][n.id]=n.need;
 const ready=view(s,'clue');
 assert.equal(ready.hint,'');
 assert.equal(ready.path.match(/has-item/g).length,task.needs.length);
 const clue=options(s).find(g=>g.action==='clue');
 for(const extra of [{full:true},{storeNew:true},{action:'repeat'}]){
  assert.equal(growthView(s,{...clue,...extra},ko,identity,identity,art).hint,undefined);
 }
});

test('A stored or traveling last star keeps its return path and the next galaxy story',()=>{
 for(const stored of [true,false]){
  const s=player();
  if(stored)s.dusts[0].stored=true;
  else s.starTrips={trip:{uid:1,end:Date.now()+60000}};
  const first=stored?'storage':'away';
  assert.equal(options(s)[0].action,first);
  assert.equal(options(s).filter(g=>g.chapter===10).length,1);
  readRoomChapter(s,10);
  assert.match(view(s,'room-chapter').prize,/받을 보상/);
  assert.ok(claimRoomChapter(s,10).ok);
  assert.equal(options(s)[0].action,first);
  assert.equal(options(s).find(g=>g.action==='galaxy-story').attr,'data-room-story="1"');
  assert.ok(!options(s).some(g=>g.action==='room-chapter'));
 }
});

test('Nari follows every expansion, read and one-time reward through a restored Lv.100 save',async()=>{
 const {readGalaxyStory,galaxyStoryProgress}=await import('../web/galaxy-stories.mjs');
 const {upgradeRoom}=await import('../web/economy.mjs');
 const {restore}=await import('../web/dust-engine.mjs');
 let s=player();
 s.roomLevel=1;
 s.gold=s.sparkles=1e8;
 for(let n=1;n<=100;n++){
  if(n>1)assert.ok(upgradeRoom(s,n%2?'gold':'sparkles',n).ok);
  const stories=()=>options(s).filter(g=>['galaxy-story','room-chapter'].includes(g.action));
  assert.deepEqual(stories().map(g=>g.attr),['data-room-story="'+n+'"']);
  assert.ok(readGalaxyStory(s,n));
  assert.equal(galaxyStoryProgress(s).read,n);
  if(n%10===0){
   assert.equal(stories()[0].chapter,n);
   assert.ok(claimRoomChapter(s,n).ok);
   s=restore(JSON.stringify(s),Date.now());
   const before=structuredClone(s);
   assert.equal(claimRoomChapter(s,n).ok,false);
   assert.deepEqual(s,before);
  }
  assert.deepEqual(stories(),[]);
  assert.equal(options(s).filter(g=>g.action==='room').length,Number(n<100));
 }
 assert.equal(s.roomGrowth.claimed.length,10);
 assert.equal(galaxyStoryProgress(s).read,100);
});
