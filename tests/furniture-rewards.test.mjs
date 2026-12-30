import assert from 'node:assert/strict';
import {test} from 'node:test';
import {firstExpeditionBonus} from '../web/furniture.mjs';
import {english} from '../web/english.mjs';
import {readFileSync} from 'node:fs';
import { createState,mergeDust,pet,readStory,restore } from '../web/dust-engine.mjs';
import { FURNITURE,collectGold,goldAmount,goldInterval,baseGoldInterval,startClock,buyMaterial,collectAllGold } from '../web/economy.mjs';
import { DUSTS } from '../web/dust-data.mjs';
import { currentRoom } from '../web/rooms.mjs';
import { journal,depart,collectTrip,destinations,workshop,tripSeconds } from '../web/star-trips.mjs';
import { dropDailySparkles,collectDailySparkle,autoCollectDailySparkles } from '../web/daily-sparkles.mjs';
import { localDay,claimWish } from '../web/dust-life.mjs';
import { keepHomecomingLetter } from '../web/room-memory.mjs';
const now=Date.parse('2026-12-11T00:00:00Z'), day=86400000;
function install(s,id,l,on=true){s.ownedFurniture=[id];s.furnitureLevels={[id]:l};s.decorations=on?[id]:[];}
function delta(s,key,n,fn){const before=s[key];const r=fn();assert.equal(s[key]-before,n);return r;}
const eq=assert.equal;
function trip(s,time=now,target=0,ess='leaf'){assert.ok(depart(s,s.dusts[0],5,ess,()=>0,time,target));return journal(s).trip;}
for(const {id} of FURNITURE)for(let l=1;l<=10;l++)for(const on of [true,false])test(id+'/'+l+'/'+on,()=>{
 const n=on?l:0,s=createState(now),d=s.dusts[0];install(s,id,l,on);
 switch(id){
 case 'rug':case 'starmobile':{d.xp=2;s.dusts.push({...d,uid:2,readStories:[]});s.nextUid=3;const b=id==='rug'?Math.ceil(n/2):Math.ceil(n*.3);assert.ok(delta(s,'sparkles',b,()=>mergeDust(s,1,2,now)).ok);break;}
 case 'plant':case 'prism':{if(id==='prism')d.id=DUSTS.find(x=>x.rarity==='legend').id;assert.ok(delta(s,'sparkles',1+(id==='plant'?Math.ceil(n/2):Math.ceil(n*.3)),()=>pet(s,now)).ok);break;}
 case 'teacup':{assert.ok(pet(s,now).ok);eq(s.petAt,now+1100);eq(pet(s,s.petAt-1).ok,false);assert.ok(pet(s,s.petAt).ok);break;}
 case 'lamp':{eq(goldInterval(s,d),Math.round(baseGoldInterval(d)*(1-.02*n)));break;}
 case 'cushion':case 'hourglass':{const exp=100+(id==='cushion'?3*n:Math.ceil(n*1.5));eq(goldAmount(s,d),exp/100);startClock(s,d,now);assert.ok(delta(s,'gold',Math.floor(exp*90/100),()=>collectGold(s,1,now+1800000)).ok);break;}
 case 'bookshelf':{d.xp=2;assert.ok(delta(s,'sparkles',Math.ceil(n/2),()=>readStory(s,1,0)).ok);delta(s,'sparkles',0,()=>readStory(s,1,0));break;}
 case 'musicbox':case 'candle':{startClock(s,d,now);assert.ok(delta(s,'sparkles',id==='musicbox'?0:2*n,()=>collectGold(s,1,d.goldAt)).ok);assert.ok(delta(s,'sparkles',id==='musicbox'?n:0,()=>collectGold(s,1,now+320000)).ok);break;}
 case 'basket':case 'windchime':case 'blanket':case 'terrarium':case 'postbox':{const t=trip(s,now,id==='postbox'?null:0);eq(t.end-now,Math.round(tripSeconds[0]*1000*(id==='windchime'?1-Math.ceil(n*2.5)/100:1)));const before=s.materials.essence.leaf;assert.ok(delta(s,'sparkles',id==='blanket'?Math.ceil(.3*n):id==='terrarium'||id==='postbox'?n:0,()=>collectTrip(s,t.end,()=>0)));eq(s.materials.essence.leaf-before,id==='basket'?Math.ceil(n/5):0);eq(collectTrip(s,t.end),false);if(id==='terrarium'||id==='postbox'){const t2=trip(s,t.end+1,id==='postbox'?null:0);delta(s,'sparkles',0,()=>collectTrip(s,t2.end,()=>0));}break;}
 case 'starlamp':{const drops=dropDailySparkles(s,now+day);eq(drops[0].amount,1+Math.ceil(n/5));assert.ok(delta(s,'sparkles',1+Math.ceil(n/5),()=>collectDailySparkle(s,1,now+day)).ok);eq(collectDailySparkle(s,1,now+day).ok,false);break;}
 case 'glassjar':{dropDailySparkles(s,now+day);const t=now+day,interval=(60-5*(l-1))*1000;autoCollectDailySparkles(s,t);eq(autoCollectDailySparkles(s,t+interval-1).amount,0);eq(autoCollectDailySparkles(s,t+interval).amount,on?1:0);break;}
 case 'wishboard':{let t=now;while((localDay(t)+1)%3!==1)t+=day;s.roomPositions.dust[1]={x:68,y:22};assert.ok(delta(s,'sparkles',3+Math.ceil(n/2),()=>claimWish(s,1,t)).ok);eq(claimWish(s,1,t).ok,false);break;}
 case 'workbench':{s.sparkles=100;assert.ok(delta(s,'sparkles',-Math.ceil(10*(100-2*n)/100),()=>buyMaterial(s,'rarity','common')).ok);break;}
 default:throw Error('uncovered');
 }
});
for(let i=0;i<3;i++)for(let l=1;l<=10;l++)for(const on of [true,false])test('craft/'+i+'/'+l+'/'+on,()=>{const s=createState(now),j=journal(s);j.blueprints[i]=true;j.stock[i]=3;assert.ok(workshop(s,'craft',i));j.levels[i]=l;j.placed[i]=on;const t=trip(s,now,i,['leaf','dew','moon'][i]);assert.ok(delta(s,'gold',destinations[i].gold+(on?l-1:0),()=>collectTrip(s,t.end,()=>0)));eq(j.stock[i],1);eq(collectTrip(s,t.end),false);});
for(const on of [true,false])test('homecoming/'+on,()=>{const s=createState(now);s.roomMemory.claimed=true;s.roomMemory.placed=on;eq(keepHomecomingLetter(s,s.dusts[0],now),on);eq(keepHomecomingLetter(s,s.dusts[0],now),false);});
test('candle after first gold unplaced',()=>{const s=createState(now),d=s.dusts[0];install(s,'candle',10,false);collectGold(s,1,d.goldAt);s.decorations=['candle'];eq(collectGold(s,1,d.goldAt).sparkles,0); const tomorrow=now+day; eq(collectGold(s,1,tomorrow).sparkles,20);});
test('merge actual wallet vs result',()=>{const s=createState(now),d=s.dusts[0];s.ownedFurniture=['rug','starmobile','musicbox','candle'];s.decorations=[...s.ownedFurniture];s.furnitureLevels={rug:2,starmobile:4,musicbox:3,candle:5};d.xp=2;s.dusts.push({...d,uid:2,readStories:[]});s.nextUid=3;const b=s.sparkles,r=mergeDust(s,1,2,d.goldAt);eq(r.bonus,3);eq(r.goldSparkles,10);eq(r.totalSparkles,13);eq(s.sparkles-b,13);});
test("stacked gold fairy and restore",()=>{const s=createState(now),d=s.dusts[0];s.ownedFurniture=["musicbox","candle"];s.decorations=[...s.ownedFurniture];s.furnitureLevels={musicbox:10,candle:10};s.fairyOwned=true;s.dusts.push({...d,uid:2,readStories:[]});s.nextUid=3;const t=d.goldAt;eq(delta(s,"sparkles",20,()=>collectAllGold(s,t)).sparkles,20);const restored=restore(JSON.stringify(s),t);eq(delta(restored,"sparkles",20,()=>collectAllGold(restored,t+600000)).sparkles,20);});
test('first expedition preview is read only, false after first claim while stored, resets on Korean midnight',()=>{
 const s=createState(now);install(s,'terrarium',5,true);eq(firstExpeditionBonus(s,now),5);eq(firstExpeditionBonus(s,now),5);s.decorations=[];const t=trip(s);collectTrip(s,t.end,()=>0);s.decorations=['terrarium'];eq(firstExpeditionBonus(s,t.end),0);eq(firstExpeditionBonus(s,Date.parse('2026-12-11T15:00:00Z')),5);
});
test('reward UI uses actual totals, upgrade prediction, preview, crafted and homecoming guide; English strings',()=>{
 const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 for(const snippet of ['r.goldSparkles','r.totalSparkles','cushionUpgradePreview(id,level)','expeditionBonusPreview({postcard:!d&&!observing,includeBase:true,essenceId:material?.rewardEssence})','rows.push(...destinations.map','귀가의 별모빌 · 배치 중 첫 귀환 엽서 1회','현재 레벨 × 20'])assert.ok(ui.includes(snippet),snippet);
 for(const str of ['합치기 반짝이 +4','골드 수령 보너스 · 반짝이 +16','총 반짝이 +20','골드 생산량 +115% · 환산 전'])assert.doesNotMatch(english(str),/[가-힣]/);
});
test('gold first claim fails without consuming day and midnight resets',()=>{
 const s=createState(Date.parse('2026-12-11T14:59:00Z')),d=s.dusts[0];install(s,'candle',5,true);
 eq(collectGold(s,1,Date.parse('2026-12-11T14:59:00Z')).ok,false);eq(s.furnitureDaily.candleDay,-1);
 eq(collectGold(s,1,d.goldAt).sparkles,10);eq(collectGold(s,1,Date.parse('2026-12-11T15:00:00Z')).sparkles,10);
});
