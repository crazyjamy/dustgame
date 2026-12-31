import {clockAnchor} from './gold-clock.mjs?v=galaxy-stories-100-20261213';
import {tempo} from './star-tempo.mjs?v=galaxy-stories-100-20261213';
import {setPropZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {syncReceiver,checkReceiver} from './receiver.mjs?v=galaxy-stories-100-20261213';
import {hasFurnitureSpace} from './furniture-space.mjs?v=galaxy-stories-100-20261213';
import{NEW_FURNITURE}from'./furniture-twenty.mjs?v=galaxy-stories-100-20261213';
import{initDailySparkles,startDailySparkle}from'./daily-sparkles.mjs?v=galaxy-stories-100-20261213';
import{initDesk}from'./desk-exploration.mjs?v=galaxy-stories-100-20261213';
import{initCollection}from'./collection-book.mjs?v=galaxy-stories-100-20261213';
import{initNicknames}from'./dust-character.mjs?v=galaxy-stories-100-20261213';
import{initRoomMemory}from'./room-memory.mjs?v=galaxy-stories-100-20261213';
import{goldInterval}from'./gold-rates.mjs?v=galaxy-stories-100-20261213';
export{goldInterval,baseGoldInterval}from'./gold-rates.mjs?v=galaxy-stories-100-20261213';
import{GOLD_CAP_MS,goldClock,pauseGoldClock,rescaleGoldClock}from'./gold-clock.mjs?v=galaxy-stories-100-20261213';
export{GOLD_CAP_MS}from'./gold-clock.mjs?v=galaxy-stories-100-20261213';
import{MORE_FURNITURE}from'./furniture-extra.mjs?v=galaxy-stories-100-20261213';
import{ROOMS,LEGACY_ROOMS,currentRoom,initRoomGrowth}from'./rooms.mjs?v=galaxy-stories-100-20261213';
export{ROOMS}from'./rooms.mjs?v=galaxy-stories-100-20261213';
import{initFurniture,canUpgrade,clockBonus,activeLevel,furnitureLevel,upgradeCost,lampFactor,cushionBonus,jarInterval}from'./furniture.mjs?v=galaxy-stories-100-20261213';
import{isAway}from'./adventures.mjs?v=galaxy-stories-100-20261213';
import{initRoomLayout}from'./room-layout.mjs?v=galaxy-stories-100-20261213';
import {DUSTS,GROUPS,RARITIES,ESSENCES} from './dust-data.mjs?v=galaxy-stories-100-20261213';

export const FURNITURE=[
 {id:'rug',name:'행성 고리',price:60,description:'별을 합쳐 레벨업하면 반짝이를 1개 받아요.',effect:'합치기 반짝이 +1',color:'#dfb0aa'},
 {id:'plant',name:'미세중력 온실',price:80,description:'별마다 하루 첫 교감 반짝이 +1',effect:'별마다 하루 첫 교감 반짝이 +1',color:'#aabd91'},
 {id:'lamp',name:'항법 비콘',price:100,description:'골드 시간 −2%',effect:'골드 시간 −2%',color:'#ead591'},
 {id:'cushion',name:'달 착륙 포드',price:120,description:'골드 생산량 +3%',effect:'골드 생산량 +3%',color:'#bfcfe0'}
];
FURNITURE.push(...MORE_FURNITURE,...NEW_FURNITURE);
const lists={group:GROUPS,rarity:RARITIES,essence:ESSENCES};
export const materialPrice=(key,id,s=null)=>{const base=key==='group'?8:key==='essence'?3:({common:10,rare:18,legend:30}[id]||0);return base&&key==='rarity'?Math.ceil(base*(100-(s?2*activeLevel(s,'workbench'):0))/100):base;};
export const installed=(s,id)=>s.decorations.includes(id);
export const FAIRY_PRICE=80;
export const GOLD_PRODUCTION_DIVISOR=6;
// Base production remains integer gold. Bonus hundredths carry across claims.
function goldUnits(s,d){
 const rarity=DUSTS.find(x=>x.id===d.id).rarity;
 const base={common:6,rare:10,legend:16}[rarity]+Math.floor(d.xp/2);
 const normal=Math.ceil(Math.floor(base*(1+currentRoom(s).bonus/100))/GOLD_PRODUCTION_DIVISOR);
 if(s.tempo){
  const rate=tempo[d.id];
  return Math.round(normal*rate.gold/rate.previous*(100+Math.round(100*cushionBonus(s))+clockBonus(activeLevel(s,'hourglass'))));
 }
 return normal*(100+Math.round(100*cushionBonus(s))+clockBonus(activeLevel(s,'hourglass')));
}
export const goldAmount=(s,d)=>goldUnits(s,d)/100;
function pendingUnits(s,d,cycles){
 return (d.pricedUnits||0)+(cycles-(d.pricedCycles||0))*goldUnits(s,d);
}
// Expedition rewards and the travel slot remain locked until the player claims them.
function productionPaused(s,d,now){
 const t=s.starTrips?.trip;
 const resume=t?.arrival??t?.end;
 if(d.stored||!t||t.uid!==d.uid||!Number.isFinite(resume)||now<resume)return d.stored||isAway(s,d.uid);
 if(!t.productionResumed){
  if(!t.goldPaused&&Number.isFinite(t.duration)&&t.duration>0){
   const start=t.end-Math.round(t.duration*1000);
   if(start>=0)pauseGoldClock(d,goldInterval(s,d),start);
  }
  d.goldAt=clockAnchor(d,resume)+d.goldRemaining;
  t.productionResumed=true;
 }
 return false;
}
export function lockProduction(s,d,now){
 const paused=productionPaused(s,d,now);
 if(!paused)pauseGoldClock(d,goldInterval(s,d),now);
 if(s.tempo&&d.goldBanked>d.pricedCycles){
  d.lots.push({count:d.goldBanked-d.pricedCycles,xp:d.xp,room:s.roomLevel,
   cushion:activeLevel(s,'cushion'),hourglass:activeLevel(s,'hourglass')});
 }
 d.pricedUnits=pendingUnits(s,d,d.goldBanked);
 d.pricedCycles=d.goldBanked;
}
function beforeChange(s,id,now){
 if(id==='musicbox')syncReceiver(s,now);
 if(id==='hourglass'||id==='cushion')for(const d of s.dusts)lockProduction(s,d,now);
}
export function startClock(s,d,now=Date.now()){if(d.sparkleDropDay===undefined)startDailySparkle(d,now);d.goldAt=now+goldInterval(s,d);d.goldRemaining=goldInterval(s,d);d.goldBanked=0;d.pricedCycles=0;d.pricedUnits=0;if(s.tempo){delete d.previousGold;d.lots=[];d.carry=0;}}
// Only already locked cycles have lots. Reconstruct each price at its historical levels.
function validateLots(s,d){
 const bounded=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
 const fastest=Math.round(tempo[d.id].cycle*(1-.02*furnitureLevel(s,'lamp')));
 const cap=Math.max(1,Math.floor(GOLD_CAP_MS/fastest));
 // The previous format allowed 10,000 banked cycles at up to 12 gold per cycle.
 if(d.previousGold!==undefined&&(s.tempo.fromDev!==true||!bounded(d.previousGold,10000*12)))throw Error('invalid prior production');
 if((s.roomGrowth.legacyBonus&&(s.tempo.fromDev!==true||s.roomGrowth.legacyBonus!==LEGACY_ROOMS[s.roomGrowth.legacyTheme]?.bonus))||!bounded(d.goldAt,Number.MAX_SAFE_INTEGER)||!bounded(d.goldRemaining,goldInterval(s,d))||
    !bounded(d.goldBanked,cap)||!bounded(d.carry,99)||!Array.isArray(d.lots)||d.lots.length>cap)
  throw Error('invalid E clock');
 let units=d.carry,cycles=0;
 for(const lot of d.lots){
  const {count,xp,room,cushion,hourglass}=lot;
  if(!bounded(count,cap)||!count||!bounded(xp,d.xp)||!bounded(room,s.roomLevel)||!room||
     !bounded(cushion,furnitureLevel(s,'cushion'))||!bounded(hourglass,furnitureLevel(s,'hourglass')))
   throw Error('invalid E lot');
  const decorations=['cushion','hourglass'].filter(id=>lot[id]);
  units+=count*goldUnits({...s,roomLevel:room,decorations,furnitureLevels:{cushion,hourglass}},{id:d.id,xp});
  cycles+=count;
 }
 if(units!==d.pricedUnits||cycles!==d.pricedCycles)throw Error('invalid E price');
}
export function initEconomy(s,now=Date.now()){
 const ledger=s.moaGold;
 if(ledger!==undefined&&(!ledger||!Number.isSafeInteger(ledger.day)||!Number.isInteger(ledger.remainder)||ledger.remainder<0||ledger.remainder>3||!ledger.pending||typeof ledger.pending!=='object'||Array.isArray(ledger.pending)||Object.entries(ledger.pending).some(([key,n])=>!/^\d+$/.test(key)||!Number.isSafeInteger(n)||n<1)))throw Error('invalid first gold');
 if(s.moaDiscountDay!==undefined&&!Number.isSafeInteger(s.moaDiscountDay))throw Error('invalid discount day');
 if(s.gold===undefined)s.gold=180;
 initRoomGrowth(s);
 if(s.ownedFurniture===undefined)s.ownedFurniture=[];
 if(s.decorations===undefined)s.decorations=[];
 if(s.feedCount===undefined)s.feedCount=0;
 if(s.fairyOwned===undefined)s.fairyOwned=false;
 if(typeof s.fairyOwned!=='boolean')throw Error('invalid fairy');
 if(!Number.isSafeInteger(s.gold)||s.gold<0||!Number.isInteger(s.roomLevel)||s.roomLevel<1||s.roomLevel>ROOMS.length||!Number.isSafeInteger(s.feedCount)||s.feedCount<0)throw Error('invalid economy');
 for(const key of ['ownedFurniture','decorations'])if(!Array.isArray(s[key])||new Set(s[key]).size!==s[key].length||!s[key].every(id=>FURNITURE.some(f=>f.id===id)))throw Error('invalid furniture');
 if(!s.decorations.every(id=>s.ownedFurniture.includes(id)))throw Error('unowned decoration');
 initFurniture(s);checkReceiver(s);if(!s.receiver&&activeLevel(s,"musicbox"))syncReceiver(s,now);
 if(s.tempo?s.goldClockVersion!==3:s.goldClockVersion!==undefined&&s.goldClockVersion!==2)throw Error('invalid clock version');
 const migrating=s.goldClockVersion===undefined;
 for(const d of s.dusts){
  if(s.tempo)validateLots(s,d);
  const fresh=d.goldAt===undefined,i=DUSTS.findIndex(x=>x.id===d.id),oldInterval=Math.round((20+i*3)*1000*lampFactor(s));if(fresh)startClock(s,d,now);
  if(!Number.isFinite(d.goldAt)||d.goldAt<0||!Number.isFinite(d.goldRemaining)||d.goldRemaining<0)throw Error('invalid clock');
  if(d.goldBanked===undefined){d.goldBanked=(productionPaused(s,d,now))&&d.goldRemaining===0?1:0;if(d.goldRemaining===0)d.goldRemaining=migrating&&!fresh?oldInterval:goldInterval(s,d);}
  if(!Number.isSafeInteger(d.goldBanked)||d.goldBanked<0||d.goldBanked>10000)throw Error('invalid gold bank');
  const {pricedCycles=0,pricedUnits=0,petDay=-1,careBonus=0}=d;
  if(!Number.isSafeInteger(pricedCycles)||pricedCycles<0||pricedCycles>d.goldBanked||!Number.isSafeInteger(pricedUnits)||pricedUnits<100*pricedCycles||!s.tempo&&pricedUnits>1200*pricedCycles+99||!Number.isSafeInteger(petDay)||petDay< -1||!Number.isInteger(careBonus)||careBonus<0||careBonus>=100)throw Error('invalid earned production');
  if(d.goldRemaining<=0)throw Error('invalid remaining clock');
  if(migrating&&!fresh)rescaleGoldClock(d,oldInterval,goldInterval(s,d),now,productionPaused(s,d,now));
 }
 s.goldClockVersion=s.tempo?3:2;
 initDesk(s);initNicknames(s);initRoomMemory(s);initCollection(s);initDailySparkles(s,now);return initRoomLayout(s);
}
export function goldProduction(s,d,now=Date.now()){const paused=productionPaused(s,d,now),clock=goldClock(d,goldInterval(s,d),now,paused);return {...clock,paused,amount:(s.tempo?d.previousGold||0:0)+Math.floor(pendingUnits(s,d,clock.cycles)/100)};}
export function goldReady(s,d,now=Date.now()){const p=goldProduction(s,d,now);return !p.paused&&p.amount>0;}
export function pauseGold(s,d,now=Date.now()){pauseGoldClock(d,goldInterval(s,d),now);}
const koreaDay=now=>Math.floor((now+9*3600000)/86400000);
function firstGold(s,d,amount,now){
 if(!s.fairyOwned||s.roomLevel>=100||amount<=0)return 0;
 const day=koreaDay(now);
 if(!s.moaGold||s.moaGold.day<day){
  const pending={};
  for(const star of s.dusts){
   if(!star.stored&&!isAway(s,star.uid)){
    const n=goldProduction(s,star,now).amount;
    if(n>0)pending[star.uid]=n;
   }
  }
  s.moaGold={day,pending,remainder:0};
 }
 const ledger=s.moaGold;
 if(ledger.day!==day||!Object.hasOwn(ledger.pending,d.uid))return 0;
 const units=Math.min(amount,ledger.pending[d.uid])+ledger.remainder;
 delete ledger.pending[d.uid];
 ledger.remainder=units%4;
 return Math.floor(units/4);
}
export function collectGold(s,uid,now=Date.now()){
 const d=s.dusts.find(x=>x.uid===uid);if(!d||isAway(s,uid)||!goldReady(s,d,now))return {ok:false,message:'골드가 모일 때까지 조금 기다려 주세요.'};
 const clock=goldProduction(s,d,now),bonus=firstGold(s,d,clock.amount,now),amount=clock.amount+bonus;s.gold+=amount;d.pricedUnits=pendingUnits(s,d,clock.cycles)%100;if(s.tempo){delete d.previousGold;d.lots=[];d.carry=d.pricedUnits;}d.pricedCycles=0;d.goldBanked=0;d.goldAt=clockAnchor(d,now)+clock.remaining;d.goldRemaining=clock.remaining;const day=Math.floor((now+9*3600000)/86400000),candle=activeLevel(s,'candle'),first=candle&&s.furnitureDaily.candleDay<day?candle*2:0;if(s.furnitureDaily.candleDay<day)s.furnitureDaily.candleDay=day;const sparkles=syncReceiver(s,now,true)+first;s.sparkles+=sparkles;return {ok:true,amount,sparkles,...(bonus?{bonus}:{})};
}
export function collectAllGold(s,now=Date.now()){if(!s.fairyOwned)return {ok:false,amount:0,message:'골드 모으는 요정을 먼저 데려와 주세요.'};const contributors=[];let amount=0,sparkles=0,bonus=0;for(const d of s.dusts){const r=collectGold(s,d.uid,now);if(r.ok){contributors.push(d.uid);amount+=r.amount;sparkles+=r.sparkles;bonus+=r.bonus||0;}}return {ok:amount>0,amount,sparkles,contributors,...(bonus?{bonus}:{})};}
export function buyFairy(s){if(s.fairyOwned)return {ok:false,message:'이미 요정과 함께하고 있어요.'};if(s.sparkles<FAIRY_PRICE)return {ok:false,message:'반짝이가 조금 더 필요해요.'};s.sparkles-=FAIRY_PRICE;s.fairyOwned=true;return {ok:true};}
export function buyMaterial(s,key,id,quantity=1){
 if(!lists[key]?.some(x=>x.id===id)||!Number.isInteger(quantity)||quantity<1||quantity>99)return {ok:false,message:'구매할 재료를 확인해 주세요.'};
 const price=materialPrice(key,id,s)*quantity;if(s.sparkles<price)return {ok:false,message:'반짝이가 조금 더 필요해요. 별을 쓰다듬어 모아 주세요.'};
 s.sparkles-=price;s.materials[key][id]+=quantity;return {ok:true,price};
}
export function upgradeRoom(s, currency = 'sparkles', targetLevel = s.roomLevel + 1, now=Date.now()) {
 const next = ROOMS[s.roomLevel];
 if (!next) return {ok:false, message:'가장 포근한 은하계예요.'};
 const cost = currency === 'sparkles' ? next.cost : currency === 'gold' ? next.goldCost : undefined;
 if (targetLevel !== next.level || cost === undefined) return {ok:false, message:'확장 비용을 다시 확인해 주세요.'};
 if (s[currency] < cost) return {ok:false, message:currency === 'gold' ? '골드가 조금 더 필요해요.' : '반짝이가 조금 더 필요해요.'};
 for(const d of s.dusts)lockProduction(s,d,now);
 s[currency] -= cost;
 s.roomLevel = next.level;
 return {ok:true};
}
export function toggleFurniture(s,id,now=Date.now()){
 const f=FURNITURE.find(x=>x.id===id);if(!f)return {ok:false,message:'설치물을 확인해 주세요.'};
 if(!s.ownedFurniture.includes(id))return {ok:false,message:'별빛 임무에서 설치물을 먼저 받아요.'};
 if(!installed(s,id)&&!hasFurnitureSpace(s))return {ok:false,reason:'full',message:'설치물 자리가 가득 찼어요. 다른 설치물을 회수해 주세요.'};
 beforeChange(s,id,now);
 const old=s.dusts.map(d=>goldInterval(s,d)),on=installed(s,id);if(on)s.decorations=s.decorations.filter(x=>x!==id);else {s.decorations.push(id);setPropZone(s,id);}
 if(id==='musicbox')syncReceiver(s,now);
 if(id==='glassjar')s.furnitureDaily.jarAt=on?0:now+jarInterval(s);
 if(id==='lamp')s.dusts.forEach((d,i)=>{rescaleGoldClock(d,old[i],goldInterval(s,d),now,productionPaused(s,d,now));});
 return {ok:true,placed:!on};
}

export function upgradeFurniture(s,id,now=Date.now()){
 const price=upgradeCost(s,id);if(price===null)return {ok:false,message:furnitureLevel(s,id)===10?'가장 포근한 설치물이에요.':'설치물을 먼저 데려와 주세요.'};if(!canUpgrade(s,furnitureLevel(s,id)))return {ok:false,message:'은하계를 먼저 넓혀 주세요.'};if(s.gold<price)return {ok:false,message:'골드가 조금 더 필요해요.'};
 beforeChange(s,id,now);
 const old=s.dusts.map(d=>goldInterval(s,d));s.gold-=price;s.furnitureLevels[id]=furnitureLevel(s,id)+1;
 if(id==='glassjar'&&installed(s,id))s.furnitureDaily.jarAt=Math.min(s.furnitureDaily.jarAt||Infinity,now+jarInterval(s));
 if(id==='lamp'&&installed(s,id))s.dusts.forEach((d,i)=>{rescaleGoldClock(d,old[i],goldInterval(s,d),now,productionPaused(s,d,now));});
 return {ok:true,level:s.furnitureLevels[id],price};
}
