import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {connectStoryEffects} from '../web/story-effects.mjs';

test('ordinary page scrolling skips story work, but an open dialog or care dock still requests it',t=>{
 const listeners={},dialog={classList:{contains:()=>hidden},addEventListener(){}};
 let hidden=true,dock=null,frames=0;
 const env={
  document:{documentElement:{},addEventListener:(key,fn)=>listeners[key]=fn,getElementById:()=>dock},
  window:{addEventListener(){}},matchMedia:()=>({addEventListener(){}}),
  MutationObserver:class{observe(){}},cancelAnimationFrame(){},requestAnimationFrame:()=>++frames,
 };
 for(const [key,value] of Object.entries(env))install(key,value);
 function install(key,value){
  const previous=Object.getOwnPropertyDescriptor(globalThis,key);
  globalThis[key]=value;
  t.after(()=>previous?Object.defineProperty(globalThis,key,previous):delete globalThis[key]);
 }
 connectStoryEffects(dialog);
 listeners.scroll();
 dock={firstElementChild:null};
 listeners.scroll();
 assert.equal(frames,0);
 hidden=false;
 listeners.scroll();
 assert.equal(frames,1);
 hidden=true;
 dock.firstElementChild={};
 listeners.scroll();
 assert.equal(frames,2);
});

const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const block=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
test('catalog counts siblings once per copy and displays peak growth and distinct departures',()=>{
 const ctx={
  state:{collectionBook: {target: null}, dusts:[{id:'a',xp:6},{id:'a',xp:1}],departedStars:{2:{star:{id:'b'}},3:{star:{id:'b'}}}},
  DUSTS:[{id:'a'},{id:'b'}],knownDust:()=>true,completedSpecies:(_,id)=>id==='b',
  stage:x=>x,level:x=>x,dustArt:(id,s)=>id+'-xp'+s,completionLabel:()=>'완료',uiIcon:()=>'',
  GROUPS:[],RARITIES:[],find:()=>({name:''}),displayCopy:x=>x,tripCopy:x=>x,dustFilter:'all'
 };
 vm.runInNewContext(block('function departedSpecies()', 'function renderStorage()'),ctx);
 const html=ctx.renderDustFilterResults();
 assert.match(html,/2마리/);
 assert.match(html,/a-xp6/);
 assert.equal(ctx.departedSpecies().size,1);
 ctx.dustFilter='grown';
 const departed=ctx.renderDustFilterResults();
 assert.doesNotMatch(departed,/data-species="a"/);
 assert.match(departed,/0마리 · 완료 · 배웅/);
 assert.match(departed,/b-xp10/);
});
test('gold UI skips absent controls but still sums all stars for Moa',()=>{
 let calls=0,fairy=null,amount=4,text='',writes=0;
 const attrs=new Map(),status={get textContent(){return text},set textContent(v){text=v;writes++;}};
 const ctx={document:{querySelectorAll:()=>[]},$:id=>id==='#fairyCollect'?fairy:id==='#fairyStatus'?status:null,
  state:{dusts:[{uid:1},{uid:2}]},goldProduction:()=>{calls++;return {cycles:1,amount}}};
 vm.runInNewContext(block('function updateGoldUI(', 'function showCurrencyGain('),ctx);
 ctx.updateGoldUI();
 assert.equal(calls,0);
 fairy={dataset:{},getAttribute(k){return attrs.get(k)??null},setAttribute(k,v){attrs.set(k,v);writes++;}};
 ctx.updateGoldUI();
 assert.equal(calls,2);
 assert.equal(fairy.title,'8 골드 모두 받기');
 assert.equal(writes,2);
 ctx.updateGoldUI();
 assert.equal(calls,4);assert.equal(writes,2,'unchanged text and accessibility label are not rewritten');
 amount=5;ctx.updateGoldUI();assert.equal(fairy.title,'10 골드 모두 받기');assert.equal(text,'10 골드 모두 받기');assert.equal(writes,4);
});

test('room selection paints a single final pickup layout and normal ticks reuse it',()=>{
 const layer={},calls=[],origin={left:12,top:24};
 const ctx={document:{querySelectorAll:()=>[]},$:id=>id==='.care-mode #dailySparkleDrops'?layer:null,
  state:{dusts:[{uid:1}]},goldProduction:()=>({cycles:1,amount:12}),
  placeRoomPickups:ready=>{calls.push(['place',ready.get(1)]);return origin},syncRoomPickups:(el,ready)=>calls.push(['sync',ready.get(1)])};
 vm.runInNewContext(block('function updateGoldUI(', 'function showCurrencyGain('),ctx);
 assert.equal(ctx.updateGoldUI(true),origin);
 assert.equal(ctx.updateGoldUI(),undefined);
 assert.deepEqual(calls,[['place',12],['sync',12]]);
});

test('settling rewards cancels tracked effects only, without querying the layout tree',()=>{
 const layer={},field={querySelector:()=>layer},events=[];
 const dropAnimations=new WeakMap([[layer,new Set([{cancel:()=>events.push('drop')}])]]);
 const roomFlights=new Map([[{remove:()=>events.push('remove')},{cancel:()=>events.push('flight')}]]);
 const ctx={dropAnimations,roomFlights};
 vm.runInNewContext(block('function settleRoomRewards(', 'function showCurrencyGain('),ctx);
 ctx.settleRoomRewards(field);
 ctx.settleRoomRewards(field);
 assert.deepEqual(events,['drop','flight','remove']);
 assert.equal(dropAnimations.has(layer),false);
 assert.equal(roomFlights.size,0);
});
