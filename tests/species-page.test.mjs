import {paymentLabel} from '../web/price-label.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {nextGoalStar,materialNeeds,THEMES} from '../web/collection-book.mjs';
import {DUSTS,GROUPS,RARITIES,ESSENCES} from '../web/dust-data.mjs';
import {recipe} from '../web/dust-engine.mjs';
import {knownDust} from '../web/collection-book.mjs';
const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const block=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));

test('T-23 보관함의 종별 보기는 은하계·탐험 중·쉬고 있는 별을 빠짐없이 나눈다',()=>{
 const ctx={document:{addEventListener(){}},state:{dusts:[{uid:1,id:'a',xp:0},{uid:2,id:'a',xp:0},{uid:3,id:'a',xp:0,stored:true},{uid:4,id:'b',xp:0}],roomLevel:1},
  copies:id=>ctx.state.dusts.filter(d=>d.id===id),isAway:(_,uid)=>uid===2,dustName:()=>'솔라',esc:x=>x,displayCopy:x=>x,tripCopy:x=>x,getDust:()=>({name:'솔라'}),
  zoneCount:()=>1,zoneLabel:()=>'',starZone:()=>0,copyAction:(d,a)=>`<copy ${a}=${d.uid}>`,dustPortrait:()=>'',journeyComplete:()=>false,finalStar:()=>false,level:()=>1,growthName:()=>'',
  unlockedStories:()=>0,uiIcon:()=>'',recordGroup:rows=>rows.join('')};
 vm.createContext(ctx);vm.runInContext(block('function storedCard(','function storedStars('),ctx);
 const html=ctx.speciesStars('a');
 assert.match(html,/3마리/);
 assert.match(html,/은하계에서 지내는 별[^]*data-visit-star="1"[^]*탐험 중[^]*copy=2[^]*쉬고 있는 별[^]*data-take-out="3"/);
 assert.doesNotMatch(html,/data-detail-uid="4"/);
 assert.match(ctx.speciesStars('none'),/지금 함께 지내는/);
});

test('T-23 다른 화면으로 가거나 분류 탭을 누르면 종별 보기가 풀린다',()=>{
 assert.match(src,/function go\(next,fromNavigation=false,species=null\)\{\n storageSpecies=species;/);
 assert.match(src,/history\.scrollRestoration='manual'/,'종 소개에서 보관함으로 옮길 때 맨 위에서 시작한다');
 assert.match(src,/storageTab=b\.dataset\.storageTab;storageSpecies=null;/);
});

const goalState=(target,discovered,extra={})=>({collectionBook:{target,discovered,claimed:[]},dusts:[],materials:{group:{daily:1},rarity:{rare:0},essence:{leaf:2}},pending:null,...extra});
test('핀은 직접 정한 미발견 별에만 붙고, 만난 뒤에는 같은 테마의 다음 별을 추천한다',()=>{
 const pinned=nextGoalStar(goalState('soot',['crumb']));
 assert.deepEqual([pinned.dust.id,pinned.pinned,pinned.theme.theme.id,pinned.theme.found.length],['soot',true,'neighbors',1]);
 const met=nextGoalStar(goalState('crumb',['crumb']));
 assert.equal(met.pinned,false);assert.equal(met.dust.id,'soot');
 const moon=THEMES.find(t=>t.id==='moon'),last=moon.members.at(-1);
 const after=nextGoalStar(goalState(last,[last]));
 assert.equal(after.pinned,false);assert.ok(moon.members.includes(after.dust.id),'방금 만난 별의 테마를 이어 간다');
 assert.equal(nextGoalStar(goalState(null,[])).pinned,false);
 assert.equal(nextGoalStar(goalState(null,DUSTS.map(d=>d.id))),null);
});

test('은하계에는 작은 빛 셋만 보이고, 고른 재료는 그 위에 얹힌다',()=>{
 const none={group:'',rarity:'',essence:''},soot={group:'daily',rarity:'rare',essence:'leaf'};
 const run=(state,{selection=none,space=true,storage=true,placementMode=false,check={ok:true}}={})=>vm.runInNewContext(block('const MIX_PARTS=','function showGlow(')+';glowButton()',
  {state,selection,placementMode,nextGoalStar,materialNeeds,recipe,knownDust,GROUPS,RARITIES,ESSENCES,checkMix:()=>check,remainingSpecies:()=>[1],hasHomeSpace:()=>space,hasStorageSpace:()=>storage,
   find:(a,id)=>a.find(x=>x.id===id),icon:()=>'',dustArt:id=>'[별 '+id+']',speciesPortrait:id=>'[그림자 '+id+']',firstSteps:s=>[{done:!s.newcomer}],tripCopy:x=>x,displayCopy:x=>x,esc:x=>x,uiIcon:x=>'['+x+']'});
 const free=run(goalState(null,['crumb']));
 assert.equal(free.match(/data-birth-slot/g).length,3);assert.equal(free.match(/birth-spark/g).length,3);assert.doesNotMatch(free.replace(/aria-label="[^"]*"/g,''),/그룹|희귀도|정수/,'빈 빛에는 이름을 붙이지 않는다');assert.doesNotMatch(free,/<small>/,'고르기 전에는 빛만 보인다(2026-12-29 담당자 결정)');assert.match(free,/id="glowTrigger" aria-label="랜덤으로 만나기"/);
 assert.doesNotMatch(free,/birth-goal|그림자/,'목표가 없으면 추천도 띄우지 않는다');
 assert.doesNotMatch(run(goalState('soot',['crumb'])),/움브라|그림자|부족/,'목표는 재료 창에서만 보인다');
 assert.match(run(goalState(null,['crumb'],{newcomer:true})),/is-first[^]*<small>빛을 눌러 새 별 만나기<\/small><\/button>$/);
 const ready=run(goalState('soot',['crumb']),{selection:soot});
 assert.match(ready,/is-ready[^]*\[그림자 soot\][^]*움브라 만나기/);assert.equal(ready.match(/is-set/g).length,3);
 const secret=run(goalState(null,['crumb']),{selection:soot});
 assert.match(secret,/모르는 별 만나기/);assert.doesNotMatch(secret,/움브라|soot/,'직접 고르지 않은 새 별의 이름은 알려 주지 않는다');
 assert.match(run(goalState(null,['crumb']),{selection:{...none,group:'pop'}}),/is-group is-set[^]*몽글[^]*고른 재료로 만나기/);
 const stored=run(goalState('soot',['crumb']),{space:false,selection:soot});
 assert.match(free,/birth-glow needs-star/);
 for(const full of [stored,run(goalState(null,['crumb']),{space:false}),run(goalState(null,['crumb']),{space:false,storage:false})]){
  assert.match(full,/birth-glow[^"]*room-full/);
  assert.doesNotMatch(full,/needs-star|is-first/);
 }
 assert.equal(stored.match(/data-birth-slot/g).length,3);
 assert.match(stored,/움브라 만나기 · 보관함/);
 for(const dark of [run(goalState('soot',['crumb']),{space:false,storage:false}),run(goalState('soot',['crumb']),{placementMode:true})])assert.doesNotMatch(dark,/birth-slot/);
 const born=run(goalState('soot',['crumb'],{pending:{}}));assert.equal(born.match(/is-merging/g).length,3,'태어나는 동안 빛 셋이 합쳐진다');assert.doesNotMatch(born,/data-birth-slot/);
});

test('목표를 정해도 보던 화면에 머물고, 따로 있던 별 단서 화면은 없다',()=>{
 assert.match(src,/b\.dataset\.collectTarget\)\{changeGoal\(b,b\.dataset\.collectTarget\);/);
 assert.doesNotMatch(src,/id="missionCollection"|openQuestGuide\('(collection|growth)'\)|data-quest-guide="(collection|growth)"/);
 assert.doesNotMatch(readFileSync(new URL('../web/nari-growth.mjs',import.meta.url),'utf8'),/data-quest-guide="collection"/);
});

test('조합 재료 창은 상황마다 큰 버튼을 하나만 보여 준다',()=>{
 const run=(check,quote,count,{sparkles=100,full=false,home=true,roomLevel=1}={})=>vm.runInNewContext(block('function mixAction(','let mixJournal')+';mixAction(check,quote,count)',
  {paymentLabel,check,quote,count,state:{sparkles,roomLevel,pending:null},mixFull:()=>full,hasHomeSpace:()=>home,ROOMS:{length:50},tripCopy:x=>x,esc:x=>x,sparkleTask:()=>({cta:'별 쓰다듬기'})});
 const quote={needs:[{missing:1},{missing:3}],gross:27,total:27,discount:0},short={ok:false,reason:'short'};
 const cases=[[run({ok:true},null,0),/id="placeMix">빛으로 돌아가기/],[run({ok:true},null,1),/id="placeMix" >재료 놓기/],[run({ok:false},null,2),/id="placeMix" disabled>/],[run({ok:true},null,3),/id="placeMix" >재료 놓기/],
  [run({ok:true},null,0,{home:false}),/id="placeMix">빛으로 돌아가기/],[run({ok:true},null,3,{home:false}),/id="placeMix" >재료 놓기/],
  [run(short,quote,3),/data-bundle[^]*반짝이 27개[^]*부족한 재료 4개 구매/],[run(short,quote,3,{sparkles:7}),/data-guide-pet>별 쓰다듬기/],
  [run({ok:false},null,0,{full:true}),/data-open-rooms>성장 지도 보기/],[run({ok:false},null,0,{full:true,roomLevel:50}),/data-open-storage>보관함 보기/]];
 for(const [html,expected] of cases){assert.match(html,expected);assert.equal(html.match(/<button/g).length,1);}
});

test('수집 전에는 이름을 숨기고 목표로 정한 뒤에는 재료 상태에 맞춰 안내한다',()=>{
 const d=DUSTS.find(v=>v.id==='soot'),state=goalState(null,['crumb']);
 const render=vm.runInNewContext(block('function starMaterials(','function speciesPage(')+block('function collectionClue(','function detail(id,')+';collectionClue',
  {state,bundleQuote:(_,d)=>materialNeeds(state,d.id).some(n=>n.missing)?{total:12}:null,tripCopy:k=>k,uiIcon:()=>'',clueNote:text=>text,recipeHint:()=> '단서',materialNeeds,GROUPS,RARITIES,ESSENCES,find:(list,id)=>list.find(x=>x.id===id),icon:()=>'',esc:x=>x,displayCopy:x=>x});
 assert.match(render(d),/단서[^]*목표 설정/);
 assert.doesNotMatch(render(d),/움브라|data-recipe|star-materials/);
 state.collectionBook.target=d.id;
 assert.match(render(d),/구매 비용 · 반짝이 12/);
 assert.match(render(d),/목표 해제[^]*star-materials[^]*개 부족[^]*부족한 재료 보기[^]*직접 재료 고르기/);
 for(const n of materialNeeds(state,d.id))state.materials[n.key][n.id]=n.need;
 assert.match(render(d),/재료 채우기/);
 assert.doesNotMatch(render(d),/구매 비용|부족한 재료|개 부족|움브라|단서/);
});
