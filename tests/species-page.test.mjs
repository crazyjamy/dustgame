import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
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

test('T-23 조합 창의 목표는 미발견 별이면 단서를, 만난 별이면 조합을 연다',()=>{
 const run=(target,known,extra={})=>{
  const d={id:'a',name:'베가'};
  const ctx={state:{collectionBook:{target},pending:null,...extra},targetDust:()=>d,completedSpecies:()=>!!extra.done,knownDust:()=>known,DUSTS:[d],
   materialNeeds:()=>[{missing:2},{missing:1}],recipeHint:()=>'단서',tripCopy:x=>x,displayCopy:x=>x,esc:x=>x,speciesPortrait:()=>'',uiIcon:()=>''};
  return vm.runInNewContext(block('function mixGoal(','function mixContent(')+';mixGoal()',ctx);
 };
 assert.match(run('a',false),/data-detail="a"[^]*다음 수집 목표 · 01[^]*베가[^]*단서/);
 assert.doesNotMatch(run('a',false),/data-recipe/,'미발견 별의 조합을 대신 채우지 않는다');
 assert.match(run('a',true),/data-recipe="a"[^]*재료 3개가 부족/);
 assert.match(run(null,false),/추천하는 별/);
 assert.equal(run('a',true,{pending:{}}),'');
 assert.equal(run('a',true,{done:true}),'');
});
