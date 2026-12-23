import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf('function '+b+'('));
function render(goal,rewards={},state={}){
 const ctx={state,readyMissionRewards:()=>({count:0,furniture:[],chapters:[],wishes:[],...rewards}),
 nextGoal:()=>goal,esc:t=>t,tripCopy:t=>t,uiIcon:()=>"",icon:()=>'',storyParagraph:t=>t,firstJourney:()=>null,growthGoals:()=>[],displayCopy:t=>t,memoryProgress:()=>({pieces:0}),
 hasFurnitureSpace:()=>true,furnitureArt:()=>'',taskRowGroup:rows=>rows.join(''),wishRow:()=>'<button data-claim-wish></button>',
 dailyWishesContent:rows=>rows.length?'remaining:'+rows.length:'',shelterTutorialCard:()=>'',sparkleTask:()=>({cta:'별 쓰다듬기'}),
 ROOMS:[{cost:30,goldCost:100}],roomCostText:()=> 'cost'};
 return vm.runInNewContext(part('todayRewards','missionFairyArt')+part('goalPanelContent','syncGoalPanel')+'goalPanelContent()',ctx);
}
test('Nari shows the recommended reward once and keeps ready wishes out of pending tasks',()=>{
 const ready={w:{ready:true}},pending={w:{ready:false}};
 const html=render({action:'rug',title:'첫 설치물 받기',reward:'행성 고리'},{count:2,furniture:[{f:{id:'rug'}}],wishes:[ready,pending],thanks:[ready]});
 assert.match(html,/aria-label="오늘의 부탁" value="0" max="2"/);
 assert.equal(html.match(/data-claim-furniture/g).length,1);
 assert.match(html,/data-claim-furniture="rug"[\s\S]*받을 고마움 1건[\s\S]*data-claim-wish[\s\S]*remaining:1/);
 assert.doesNotMatch(html,/data-next-goal|nari-postcard|journey-steps/);
});
test('expansion recommends petting only when neither payment is available',()=>{
 const goal={action:'room',currency:'choice',title:'성장'};
 const view=(gold,sparkles)=>render(goal,{}, {gold,sparkles,roomLevel:0});
 assert.match(view(99,20),/aria-label="반짝이" value="20" max="30"/);
 assert.match(view(99,20),/반짝이 10개[\s\S]*data-guide-pet/);
 for(const html of [view(100,0),view(0,30)])assert.match(html,/data-next-goal >은하계 확장 보기/);
});

test('Ready wishes have one destination and no empty second disclosure',()=>{
 const ready={w:{ready:true}};
 const html=render({action:'room',title:'성장'},{count:1,wishes:[ready],thanks:[ready]});
 assert.equal(html.match(/data-claim-wish/g).length,1);
 assert.match(html,/받을 고마움 1건/);
 assert.doesNotMatch(html,/guide-wishes|data-show-thanks/);
});
test('Mixed rewards identify and list thanks before other rewards',()=>{
 const ready={w:{ready:true}};
 const html=render({action:'room',title:'성장'},{count:2,furniture:[{f:{id:'lamp',name:'항법 비콘'}}],wishes:[ready],thanks:[ready]});
 assert.match(html,/받을 보상 2개[\s\S]*고마움 1건 포함[\s\S]*data-claim-wish[\s\S]*data-claim-furniture/);
});
