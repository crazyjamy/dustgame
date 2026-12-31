import {rememberFairyVisit} from '../web/fairy-visits.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {withSaveLock} from '../web/save-lock.mjs';
import {snapshotChanged} from '../web/save-files.mjs';
import {createState} from '../web/dust-engine.mjs';
import {collectGold,collectAllGold} from '../web/economy.mjs';
import {collectDailySparkle,dropDailySparkles} from '../web/daily-sparkles.mjs';

const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const block=(from,to)=>src.slice(src.indexOf(from),src.indexOf(to,src.indexOf(from)));
const handlers=[
 block('async function writeProgress(', 'const toastCard='),
 block('async function earnGold(', 'function renderFurnitureFilterResults'),
 block('async function earnDailySparkle(', 'async function updateDailySparkleUI'),
 block('async function claimJournalGifts(', 'function journalDateGroups')
].join('\n');

function fixture(fairyOwned=false){
 const state=createState(Date.now()-120000);
 state.fairyOwned=fairyOwned;
 state.dusts[0].sparkleDropDay--;
 dropDailySparkles(state);
 let raw=JSON.stringify(state),queue=Promise.resolve();
 const env={navigator:{locks:{request(key,options,callback){
  assert.equal(key,'game');assert.equal(options.mode,'exclusive');
  const next=queue.then(callback);
  queue=next.catch(()=>{});
  return next;
 }}}};
 function tab(){
  const ui={};
  const ctx={
   KEY:'game',state:JSON.parse(raw),lastGameSnapshot:raw,saveConflict:false,committing:false,
   saveBlocked:false,previewEnabled:false,placementMode:false,saveLocation:'local',page:'room',
   rememberFairyVisit,performance,structuredClone,walletCount:n=>Number(n).toLocaleString('ko'),collectGold,collectDailySparkle,tripCopy:k=>k,toast:()=>{},
   syncCollection(){},syncRoomMemory(){},syncDailySparkleButtons(){},updateGoldUI(){},updateGoalUI(){},
   thankForDrop(button,uid){ctx.thanks=uid;},
   collectAllGold,guides:{signal(event){(ctx.events??=[]).push(event);}},
   sounds:{play(){ctx.sound=true;}},showCurrencyGain(){ctx.animation=true;return true;},
   $:k=>ui[k]??={setAttribute(){}},ui,
   withSaveLock:(k,fn)=>withSaveLock(k,fn,env),
   checkSnapshot(){ctx.saveConflict=snapshotChanged(raw,ctx.lastGameSnapshot);return !ctx.saveConflict;},
   gameStorage:()=>({setItem(k,v){if(ctx.fail)throw Error('quota');raw=v;}}),
   damagedRaw:null,userPrefs:{},encodeSave:s=>JSON.stringify(s),commitImport(store,k,next){store.setItem(k,JSON.stringify(next));}
  };
  vm.runInNewContext(handlers,ctx);
  return ctx;
 }
 return {tab,read:()=>JSON.parse(raw)};
}
const button={dataset:{dailySparkle:'1'}};
test('competing rewards recheck the latest snapshot inside the lock before showing success',async()=>{
 const {tab,read}=fixture(),a=tab(),b=tab(),start=read();
 await Promise.all([a.earnGold(1),b.earnDailySparkle(button)]);
 assert.ok(read().gold>start.gold);
 assert.equal(b.saveConflict,true);assert.equal(b.animation,undefined);assert.equal(b.thanks,undefined);
 assert.deepEqual(b.state,start);
 await tab().earnDailySparkle(button);
 assert.equal(read().sparkles,start.sparkles+1);
 assert.equal(read().gold,a.state.gold);
});
test('a queued timer or import cannot overwrite a reward from another tab',async()=>{
 for(const operation of [t=>t.save(),t=>t.replaceProgress(createState(),{})]){
  const {tab,read}=fixture(),a=tab(),b=tab();
  const [,ok]=await Promise.all([a.earnDailySparkle(button),operation(b)]);
  assert.equal(ok,false);assert.equal(read().dailySparkles.drops.length,0);
  assert.equal(b.saveConflict,true);
 }
});
for(const name of ['gold','drop','journal'])test(name+' rolls back on quota failure and only succeeds after retry',async()=>{
 const {tab,read}=fixture(),t=tab(),start=read();
 let removed=false;
 const gift={dataset:{journalSparkle:JSON.stringify(start.dailySparkles.drops.map(d=>[d.uid,d.day]))},closest:()=>({remove(){removed=true;}})};
 const run=()=>name==='gold'?t.earnGold(1,button):name==='drop'?t.earnDailySparkle(button):t.claimJournalGifts(gift);
 t.fail=true;
 const first=run();
 assert.equal(t.committing,true);assert.equal(await t.save(),false);
 await first;
 assert.deepEqual(t.state,start);assert.deepEqual(read(),start);
 assert.equal(removed,false);assert.equal(t.sound,undefined);assert.equal(t.animation,undefined);assert.equal(t.thanks,undefined);
 assert.equal(t.ui['#sparkles'],undefined);assert.equal(t.ui['#gold'],undefined);
 t.fail=false;await run();
 if(name==='gold')assert.ok(read().gold>start.gold);
 else assert.equal(read().sparkles,start.sparkles+1);
 assert.equal(String(t.thanks),name==='journal'?'undefined':'1');
 assert.equal(t.sound,true);assert.equal(removed,name==='journal');
});

test('Moa responds once to a saved batch, never to singles, empty batches or failed writes',async()=>{
 const {tab,read}=fixture(true);
 const failed=tab(),before=read();
 failed.fail=true;
 await failed.earnGold(null,button);
 assert.equal(failed.thanks,undefined);
 assert.equal(failed.events,undefined);
 assert.equal(failed.state.fairyVisits,undefined);
 assert.deepEqual(read(),before);
 const t=tab();
 await t.earnGold(null,button);
 assert.deepEqual(t.thanks,[1]);
 assert.deepEqual(t.events,['gold']);
 const saved=read();
 assert.ok(saved.gold>before.gold);
 assert.equal(saved.fairyVisits.fairy.count,1);
 await t.earnGold(null,button);
 assert.deepEqual(t.thanks,[1]);
 assert.deepEqual(t.events,['gold']);
 assert.deepEqual(read(),saved);
 const single=fixture(true).tab();
 await single.earnGold(1);
 assert.equal(single.events,undefined);
 assert.equal(single.state.fairyVisits,undefined);
});
