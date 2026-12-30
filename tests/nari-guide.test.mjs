import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf('function '+b+'('));
function render(goal,rewards={},state={},goals=[]){
 const ctx={state,readyMissionRewards:()=>({count:0,furniture:[],chapters:[],wishes:[],...rewards}),
 nextGoal:()=>goal,esc:t=>t,tripCopy:t=>t,uiIcon:()=>"",icon:()=>'',storyParagraph:t=>t,firstJourney:()=>null,growthGoals:()=>goals,growthView:()=>({}),ornamentArt:null,themeArt:null,homecomingMobileArt:null,displayCopy:t=>t,memoryProgress:()=>({pieces:0}),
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

test('Chosen goals stay ahead of a separate return link during the visit',()=>{
 const ready={action:'return',title:'Back',cta:'View rewards',attr:'data-open-adventure'};
 const clue={action:'clue',chosen:true,title:'My clue',cta:'Meet'};
 const task={action:'upgrade',title:'Upgrade',cta:'View upgrade'};
 const panel=(goals=[ready,clue,task])=>render(task,{},{},goals);
 assert.match(panel(),/My clue[\s\S]*data-goal="upgrade"[\s\S]*data-open-adventure>View rewards/);
 assert.doesNotMatch(panel([clue,task]),/View rewards/);
 assert.match(panel([ready,task]),/Back/);
 assert.equal(panel([ready,task]).match(/data-open-adventure/g).length,1);
 assert.doesNotMatch(panel([clue]),/nari-deck/);
});

test('closed deck shows the entire chosen goal and keeps extra actions reachable',()=>{
 const reward={action:'upgrade',title:'Upgrade',cta:'Upgrade'};
 const clue={action:'clue',chosen:true,title:'Umbra',cta:'Meet',attr:'data-recipe="soot"'};
 const suggestion={action:'discover',title:'Rosetta',cta:'Clues',attr:'data-detail="pink"'};
 const html=render(reward,{}, {},[reward,clue,suggestion,{action:'storage',title:'Storage'}]);
 const summary=html.split('</summary>')[0];
 assert.match(summary,/Umbra[\s\S]*data-recipe="soot"[\s\S]*class="nari-deck"[^>]*data-layers="3">[\s\S]*다른 목표 3개/);
 assert.doesNotMatch(summary,/Rosetta|Upgrade|deck-preview|<details open/);
 assert.match(html,/data-recipe="soot"[\s\S]*data-detail="pink"[\s\S]*Storage/);
 assert.equal(html.match(/data-fold-goals/g).length,1);
 assert.match(html,/Storage[\s\S]*<\/section>\s*<button [^>]*data-fold-goals[^>]*>[\s\S]*?<\/button><\/div><\/details>/);
 assert.doesNotMatch(render(clue,{},{},[clue]),/data-fold-goals/);
 assert.doesNotMatch(html,/goal-row|data-nari-next|deck-more|guide-more/);
 assert.equal(html.match(/nari-current-goal/g).length,4);
});

test('After the first journey even an unfunded expansion opens the map for both payment options',()=>{
 const goal={action:'room',currency:'choice',title:'성장',attr:'data-quest-guide="progress"'};
 const html=render(goal,{}, {roomLevel:0,gold:0,sparkles:0},[goal]);
 assert.match(html,/data-quest-guide="progress"/);
 assert.doesNotMatch(html,/data-guide-pet/);
});

test('Nari back follows expansion, reading and claim across cards and closed groups',()=>{
 const state={roomLevel:9};
 const position=vm.runInNewContext(part('nariPosition','revealNariAction')+'nariPosition',{state,CSS:{escape:s=>s}});
 const control=(goal,dataset={})=>({dataset,closest:s=>s==='#goalPanel'?{querySelectorAll:()=>[]}:s==='[data-goal]'?{dataset:{goal}}:null});
 const room={closest:()=>null},chapter={closest:()=>null},summary={};
 const buttons=new Map([['[data-goal="room"] button',room]]);
 const panel={querySelector:s=>buttons.get(s)};
 const back=position(control('room'));
 assert.equal(back(panel),room);
 state.roomLevel=10;
 buttons.set('[data-goal="room-chapter"] button',chapter);
 assert.equal(back(panel),chapter);
 buttons.delete('[data-goal="room-chapter"] button');
 buttons.set('[data-room-reward="10"]',{closest:()=>({querySelector:()=>summary})});
 assert.equal(position(control('room-chapter',{roomStory:'10'}))(panel),summary);
 buttons.delete('[data-room-reward="10"]');
 buttons.set('[data-goal="galaxy-story"] button',chapter);
 assert.equal(position(control('room-chapter',{roomReward:'10'}))(panel),room);
});
test('Nari only scrolls the dialog when the restored action is outside its viewport',()=>{
 const reveal=vm.runInNewContext(part('revealNariAction','rememberStoryParent')+'revealNariAction');
 const body={scrollTop:100,clientHeight:400,getBoundingClientRect:()=>({top:50,bottom:450})};
 const show=(top,bottom)=>reveal({closest:s=>s==='.modal-body'?body:null,getBoundingClientRect:()=>({top,bottom})});
 show(100,144);assert.equal(body.scrollTop,100);
 show(430,474);assert.equal(body.scrollTop,124);
 show(10,54);assert.equal(body.scrollTop,84);
});

test('Matching story buttons reference their own goal heading',()=>{
 const goals=['read','memory'].map(action=>({action,title:action,cta:'Read story'}));
 const html=render(goals[0],{},{},goals);
 for(const [i,goal] of goals.entries()){
  assert.match(html,new RegExp('<h3 id="nari-title-'+i+'"[^>]*>'+goal.title+'</h3>'));
  assert.match(html,new RegExp('<button aria-describedby="nari-title-'+i+'"[^>]*>Read story</button>'));
 }
});
