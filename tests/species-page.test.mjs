import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {nextGoalStar,materialNeeds,THEMES} from '../web/collection-book.mjs';
import {recipeHint} from '../web/dust-life.mjs';
import {DUSTS} from '../web/dust-data.mjs';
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

test('핀한 별은 재료를 채우고, 추천만 한 별은 단서를 연다',()=>{
 const run=(state,inMix=true,selection={},goal='room')=>vm.runInNewContext(block('const recipeOf=','function mixContent(')+';goalRow('+inMix+')',
  {state,selection,nextGoalStar,materialNeeds,recipeHint,tripCopy:x=>x,displayCopy:x=>x,esc:x=>x,speciesPortrait:()=>'',uiIcon:x=>'['+x+']',nextGoal:()=>({id:goal}),mixFull:()=>false});
 const pinned=run(goalState('soot',['crumb']));
 assert.match(pinned,/is-pinned[^]*data-recipe="soot"[^]*\[pin\]다음 수집 목표[^]*움브라[^]*작은 이웃들 1\s\/\s5 · 재료 4개 부족[^]*재료 채우기/);
 assert.equal(run(goalState('soot',['crumb']),true,{group:'daily',rarity:'rare',essence:'leaf'}),'','채운 뒤에는 카드를 접는다');
 assert.match(run(goalState('soot',['crumb']),false),/만나러 가기/);
 const suggested=run(goalState(null,['crumb']));
 assert.match(suggested,/data-detail="soot"[^]*추천하는 별/);
 assert.doesNotMatch(suggested,/is-pinned|data-recipe|\[pin\]/,'추천만으로 조합을 알려 주지 않는다');
 assert.equal(run(goalState('soot',['crumb'],{pending:{}})),'');
 for(const step of ['birth','story']){
  assert.equal(run(goalState(null,['crumb']),true,{},step),'','첫 안내 중에는 다른 별을 추천하지 않는다');
  assert.match(run(goalState('soot',['crumb']),true,{},step),/is-pinned/,'직접 고른 목표는 첫 안내 중에도 보인다');
 }
});

test('목표를 정해도 보던 화면에 머물고, 따로 있던 별 단서 화면은 없다',()=>{
 assert.match(src,/b\.dataset\.collectTarget\)\{changeGoal\(b,b\.dataset\.collectTarget\);/);
 assert.doesNotMatch(src,/id="missionCollection"|openQuestGuide\('(collection|growth)'\)|data-quest-guide="(collection|growth)"/);
 assert.doesNotMatch(readFileSync(new URL('../web/nari-growth.mjs',import.meta.url),'utf8'),/data-quest-guide="collection"/);
});

test('별 만나기는 상황마다 큰 버튼을 하나만 보여 준다',()=>{
 const run=(check,quote,random,mixPicking,sparkles=100,full=false,roomLevel=1)=>vm.runInNewContext(block('function mixAction(','const mixFull=')+';mixAction(check,quote,random)',
  {check,quote,random,mixPicking,state:{sparkles,roomLevel,pending:null},mixFull:()=>full,ROOMS:{length:50},tripCopy:x=>x,uiIcon:()=>'',esc:x=>x,sparkleTask:()=>({cta:'별 쓰다듬기'})});
 const quote={needs:[{missing:1},{missing:3}],gross:27,total:27,discount:0},short={ok:false,reason:'short'};
 const cases=[[run({ok:true},null,true,false),/id="summon" >✧ 랜덤으로 만나기/],[run({ok:true},null,true,true),/id="summon" disabled>조합하기/],[run({ok:true},null,false,true),/id="summon" >조합하기/],
  [run(short,quote,false,true),/data-bundle[^]*부족한 재료 4개 구매 · 반짝이 27/],[run(short,quote,false,true,7),/data-guide-pet>별 쓰다듬기[^]*반짝이 20개가 더 필요해요/],
  [run({ok:false},null,true,false,100,true),/data-open-rooms>성장 지도 보기/],[run({ok:false},null,true,false,100,true,50),/data-open-storage>보관함 보기/]];
 for(const [html,expected] of cases){assert.match(html,expected);assert.equal(html.match(/<button/g).length,1);}
});
